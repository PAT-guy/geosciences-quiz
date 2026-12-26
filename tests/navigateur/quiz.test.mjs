// Tests du comportement dans un vrai navigateur. Ils utilisent Playwright, qui
// n'est pas une dépendance du site : voir README.md pour l'installer.
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

let browser, server, site;
// Simule une mise en ligne : même site, autre numéro de version.
let published = '';
before(async () => {
  server = createServer(async (request, response) => {
    const name = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    const file = path.join(root, name === '/' ? 'index.html' : name);
    try {
      if (!file.startsWith(root + path.sep)) throw new Error('hors du site');
      let body = await readFile(file);
      if (published && name === '/assets.js') body = String(body).replace(/version = "/, `$&${published}`);
      if (published && name === '/index.html') body = String(body).replace('<title>', `$&${published} `);
      response.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  site = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

// Ouvre une page isolée, avec une sauvegarde éventuelle, et échoue si la page
// lève une erreur JavaScript pendant le test.
async function open(t, { saved, raw, lang, url = site, init, clock } = {}) {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  context.setDefaultTimeout(10000);
  const page = await context.newPage();
  const crashes = [];
  page.on('pageerror', (error) => crashes.push(error.message));
  const dialogs = [];
  page.on('dialog', (dialog) => {
    dialogs.push(dialog.message());
    dialog.accept();
  });
  if (clock) await page.clock.install();
  const storage = raw ?? (saved && JSON.stringify(saved));
  await page.addInitScript(({ storage, lang }) => {
    // Une seule fois : un rechargement doit relire ce que le site a enregistré.
    if (sessionStorage.getItem('prêt')) return;
    sessionStorage.setItem('prêt', '1');
    if (storage) localStorage.setItem('geo_state', storage);
    if (lang) localStorage.setItem('lang', lang);
  }, { storage, lang });
  if (init) await page.addInitScript(init);
  await page.goto(url);
  t.after(async () => {
    await context.close();
    assert.deepEqual(crashes, [], 'erreur JavaScript dans la page');
  });
  return { page, context, dialogs };
}
const stored = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('geo_state')));
// Clique sur la bonne réponse ou sur un distracteur de la question affichée.
async function reply(page, right = true) {
  const kind = await page.evaluate(() => state.cur.qs[state.cur.idx].type);
  if (kind) return replyExercise(page, kind, right);
  const index = await page.evaluate((right) => {
    const { qs, idx } = state.cur;
    return right ? qs[idx].c : (qs[idx].c + 1) % 4;
  }, right);
  await page.locator('#opts .obt').nth(index).click();
}
async function replyExercise(page, kind, right) {
  const exam = await page.evaluate(() => state.cur.mode === 'exam');
  if (kind === 'num') {
    const sol = await page.evaluate(() => state.cur.qs[state.cur.idx].sol);
    await page.locator('#format-number').fill(String(right ? sol : sol * 3).replace('.', ','));
  } else if (kind === 'ordre') {
    const rows = page.locator('.fmt-order li');
    const items = await page.evaluate(() => state.cur.qs[state.cur.idx].items);
    // Tri par déplacements successifs, avec les boutons que voit l'utilisateur.
    if (right)
      for (let target = 0; target < items.length; target++) {
        const texts = await rows.locator('span').allTextContents();
        for (let at = texts.indexOf(items[target]); at > target; at--) await rows.nth(at).locator('button').first().click();
      }
    else if (exam) { await rows.nth(0).locator('button').nth(1).click(); await rows.nth(1).locator('button').first().click(); }
  } else {
    const count = await page.locator('.fmt-pair').count();
    for (let i = 0; i < count; i++) await page.locator('.fmt-pair select').nth(i).selectOption(String(right ? i : (i + 1) % count));
  }
  if (!exam) await page.locator('#format-submit').click();
}
const refuseStorage = () => {
  const write = Storage.prototype.setItem;
  window.refuser = true;
  Storage.prototype.setItem = function (key, value) {
    if (window.refuser && key === 'geo_state') throw new DOMException('plein', 'QuotaExceededError');
    return write.call(this, key, value);
  };
};

describe('quiz', { concurrency: 4 }, () => {
  for (const [name, options] of [
    ['site en français', {}],
    ['site en anglais', { lang: 'en' }],
    ['version autonome', { url: pathToFileURL(path.join(root, 'dist/geosciences-quiz.html')).href }],
  ])
    test(`${name} : un niveau réussi est validé et survit au rechargement`, async (t) => {
      const { page } = await open(t, options);
      if (options.lang) await page.waitForFunction(() => state.lang === 'en');
      await page.evaluate(() => go('themes'));
      await page.locator('#themes-grid2 .tc').first().click();
      for (let i = 0; i < 10; i++) {
        await reply(page);
        await page.locator('#next-btn').click();
      }
      assert.equal(await page.locator('#r-score').textContent(), '10/10');
      await page.reload();
      assert.equal(await page.locator('#gs-score').textContent(), '10');
      assert.equal(await page.locator('#gs-levels').textContent(), '1');
      const data = await stored(page);
      assert.equal(data.progress['0_0'].done, true);
      assert.equal(Object.keys(data.sm2).length, 10);
      assert.equal(data.errors.length, 0);
    });

  test('le corrigé affiché désigne la bonne réponse et bloque un second clic', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startQuizWith(questionList(QDB).filter((q) => !q.type).slice(0, 5), 'express', 'Test'));
    await reply(page, false);
    const right = await page.evaluate(() => state.cur.qs[0].opts[state.cur.qs[0].c]);
    assert.ok((await page.locator('.obt.correct').textContent()).includes(right));
    assert.equal(await page.locator('.obt.wrong').count(), 1);
    assert.equal(await page.locator('.obt:enabled').count(), 0);
    assert.ok(await page.locator('#expl').isVisible());
    assert.equal((await stored(page)).stats.total, 1);
  });

  test('une révision espacée due propose trois notes qui changent l’échéance', async (t) => {
    const { page } = await open(t, { saved: { sm2: { 'fr-00-002': { ef: 2, interval: 6, reps: 2, due: 1 } } } });
    await page.evaluate(() => { go('sm2'); startSM2Quiz(); });
    await reply(page);
    const good = (await stored(page)).sm2['fr-00-002'];
    await page.locator('.sm2-rating button').first().click();
    const hard = (await stored(page)).sm2['fr-00-002'];
    assert.ok(hard.interval < good.interval);
  });
});

describe('exercices', { concurrency: 4 }, () => {
  for (const lang of ['fr', 'en'])
    test(`tous les exercices s’affichent et se corrigent (${lang})`, async (t) => {
      const { page } = await open(t, { lang });
      await page.waitForFunction((lang) => state.lang === lang, lang);
      const total = await page.evaluate(() => {
        startQuizWith(exercisePool(''), 'exercices', 'Test');
        return state.cur.qs.length;
      });
      assert.ok(total >= 80, `${total} exercices`);
      for (let i = 0; i < total; i++) {
        const uid = await page.evaluate(() => state.cur.qs[state.cur.idx].uid);
        assert.doesNotMatch(await page.locator('#q-area').textContent(), /undefined|NaN|\{\w+\}/, uid);
        await reply(page, i % 2 === 0);
        assert.ok(await page.evaluate((right) => document.getElementById('expl').classList.contains(right ? 'success' : 'review'), i % 2 === 0), uid);
        assert.doesNotMatch(await page.locator('#expl').textContent(), /undefined|NaN|\{\w+\}/, uid);
        await page.locator('#next-btn').click();
      }
      assert.equal(await page.locator('#r-score').textContent(), `${Math.ceil(total / 2)}/${total}`);
      // Les erreurs gardent leur énoncé, valeurs du calcul comprises, après rechargement.
      const before = await page.evaluate(() => state.errors.map((e) => [e.uid, e.q, e.wrongText, correctText(e)]));
      await page.reload();
      assert.deepEqual(await page.evaluate(() => state.errors.map((e) => [e.uid, e.q, e.wrongText, correctText(e)])), before);
      await page.evaluate(() => { go('errors'); buildErrors(1000); });
      assert.equal(await page.locator('.err-item').count(), before.length);
      assert.doesNotMatch(await page.locator('#err-list').textContent(), /undefined|NaN/);
      await page.evaluate(() => { go('flash'); generateFlashErrors(); });
      assert.doesNotMatch(await page.locator('#fc-area').textContent(), /undefined|NaN/);
    });

  test('la page Exercices lance une série du format choisi', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => go('exercices'));
    await page.locator('.exercise-kind[data-kind="num"]').click();
    assert.deepEqual(await page.evaluate(() => [...new Set(state.cur.qs.map((q) => q.type))]), ['num']);
    assert.ok(await page.locator('#format-submit').isDisabled());
    await page.locator('#format-number').fill('abc');
    assert.ok(await page.locator('#format-submit').isDisabled());
  });

  test('un examen accepte les exercices et retrouve une réponse déjà donnée', async (t) => {
    const { page, dialogs } = await open(t);
    await page.evaluate(() => {
      go('exam');
      startExam();
      const pick = (type) => questionList(QDB).find((q) => q.type === type);
      state.cur.qs = [pick('num'), pick('ordre'), pick('assoc')].map(shuffleOptions);
      renderQ();
    });
    for (let i = 0; i < 3; i++) {
      await reply(page);
      if (i < 2) await page.getByRole('button', { name: 'Suivante', exact: true }).click();
    }
    await page.getByLabel('Question', { exact: true }).selectOption('0');
    assert.notEqual(await page.locator('#format-number').inputValue(), '');
    await page.getByLabel('Question', { exact: true }).selectOption('2');
    await page.getByRole('button', { name: 'Terminer', exact: true }).click();
    assert.match(dialogs.at(-1), /sans réponse : 0/);
    assert.equal(await page.locator('#r-score').textContent(), '3/3');
  });

  test('une réponse fausse ouvre le cours sans interrompre le quiz', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startQuizWith([{ ...questionList(QDB).find((q) => q.uid === 'fr-05-801') }], 'express', 'Test'));
    await reply(page, false);
    await page.getByRole('button', { name: 'Revoir le cours' }).click();
    await page.locator('#course-body', { hasText: 'Darcy' }).waitFor();
    await page.getByRole('button', { name: 'Voir toute la fiche' }).click();
    assert.ok(await page.locator('#course-body h4').count() > 1);
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('#next-btn').isVisible());
    await page.evaluate(() => startQuizWith([{ ...QDB[0][0][0], tid: 0, lvl: 0 }], 'express', 'Test'));
    await reply(page);
    assert.equal(await page.locator('.course-btn').count(), 0);
  });
  test('le corrigé propose sa source, un signalement et la section reliée à la main', async (t) => {
    for (const [lang, bank, report] of [['fr', 'QDB', 'Signaler une erreur'], ['en', 'QDB_EN', 'Report an error']]) {
      const { page } = await open(t, { lang });
      await page.waitForFunction((bank) => questionList(eval(bank)).length > 1000, bank);
      const uid = await page.evaluate((bank) => {
        const q = questionList(eval(bank)).find((q) => !q.type && /Source\s?: https/.test(q.e));
        startQuizWith([{ ...q }], 'express', 'Test');
        return q.uid;
      }, bank);
      await reply(page);
      assert.match(await page.locator('.expl-source').getAttribute('href'), /^https:/);
      await page.getByText(report, { exact: true }).click();
      const mail = await page.locator('.report a[href^="mailto:"]').getAttribute('href');
      assert.match(mail, /^mailto:[^?]+@[^?]+\?subject=R%C3%A9visTerre%20\w\w-\d\d-\d{3}&body=\S+$/);
      const link = new URL(await page.locator('.report a').first().getAttribute('href'));
      assert.equal(link.pathname, '/pat-guy/geosciences-quiz/issues/new');
      assert.ok(link.searchParams.get('body').includes(uid));
      await page.evaluate(() => loadPack(langPack('fiches')));
      const [found, expected, none] = await page.evaluate((bank) => {
        const links = ficheData().links;
        const [title, [uid]] = Object.entries(links[1]).find(([title]) => title);
        const all = questionList(eval(bank));
        const wrong = Object.values(links).flatMap((s) => s[''] || [])[0];
        return [findCourseSection(all.find((q) => q.uid === uid)).title, title, findCourseSection(all.find((q) => q.uid === wrong))];
      }, bank);
      assert.equal(found, expected);
      assert.equal(none, null);
    }
  });
});

describe('chargement à la demande', { concurrency: 4 }, () => {
  const requested = (page) => page.evaluate(() => performance.getEntriesByType('resource').map((e) => new URL(e.name).pathname));

  test('en français, ni l’anglais ni les cours ne sont téléchargés au démarrage', async (t) => {
    const { page } = await open(t);
    const early = await requested(page);
    assert.deepEqual(early.filter((f) => /langues\/en|courses|fiches_v2|carte\.js/.test(f)), []);
    await page.evaluate(() => go('courses'));
    await page.getByRole('button', { name: /^Ouvrir le cours/ }).first().click();
    assert.ok(await page.locator('#courses-module').isVisible());
    await page.evaluate(() => go('geomap'));
    await page.locator('#geomap-content svg').first().waitFor();
    await page.evaluate(() => go('fiches'));
    await page.locator('#fiches-list .fiche-card').waitFor();
    const later = await requested(page);
    assert.deepEqual(later.filter((f) => f.includes('langues/en')), []);
    assert.equal(new Set(later).size, later.length, 'fichier téléchargé deux fois');
  });

  test('le passage en anglais puis le retour affichent la bonne langue partout', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => go('courses'));
    const card = page.getByRole('button', { name: /^Ouvrir le cours/ }).first();
    const french = await card.textContent();
    await page.locator('#lang-toggle-btn').click();
    await page.waitForFunction(() => state.lang === 'en');
    assert.equal(await page.title(), 'RévisTerre · The geosciences quiz');
    assert.equal(await page.evaluate(() => questionList(QDB).every((q) => q.uid.startsWith('en-'))), true);
    await page.waitForFunction((french) => document.querySelector('#courses-home [role=button]')?.textContent !== french, french);
    await page.evaluate(() => go('fiches'));
    await page.locator('#fiches-list .fiche-card').waitFor();
    const english = await page.locator('#fiches-list .fiche-body').first().textContent();
    await page.locator('#lang-toggle-btn').click();
    await page.waitForFunction((english) => { const b = document.querySelector('#fiches-list .fiche-body'); return b && b.textContent !== english; }, english);
    await page.evaluate(() => go('courses'));
    await card.waitFor();
    assert.equal(await card.textContent(), french);
    assert.equal(await page.title(), 'RévisTerre · Le quiz des géosciences');
  });

  test('un téléchargement impossible est signalé et peut être relancé', async (t) => {
    const { page, context, dialogs } = await open(t);
    await context.route(/courses\.js|langues\/en/, (route) => route.abort());
    await page.evaluate(() => go('courses'));
    const retry = page.getByRole('button', { name: 'Réessayer' });
    await retry.waitFor();
    await page.locator('#lang-toggle-btn').click();
    await page.waitForFunction(() => !document.getElementById('lang-toggle-btn').disabled);
    assert.match(dialogs.at(-1), /anglaise n'a pas pu/);
    assert.equal(await page.evaluate(() => state.lang), 'fr');
    await context.unroute(/courses\.js|langues\/en/);
    await retry.click();
    await page.getByRole('button', { name: /^Ouvrir le cours/ }).first().waitFor();
    await page.locator('#lang-toggle-btn').click();
    await page.waitForFunction(() => state.lang === 'en');
  });

  test('les erreurs faites en anglais survivent quand la banque anglaise manque', async (t) => {
    const errors = [{ uid: 'fr-00-001', wrongText: 'x', tid: 0, lvl: 0, ts: 3, n: 1 }, { uid: 'en-00-001', wrongText: 'y', tid: 0, lvl: 0, ts: 5, n: 2 }];
    const { page, context } = await open(t, { saved: { errors } });
    await page.waitForFunction(() => state.errors.length === 2);
    assert.deepEqual(await page.evaluate(() => state.errors.map((e) => [e.uid, e.n, !!e.q])), [['en-00-001', 2, true], ['fr-00-001', 1, true]]);
    await context.route(/langues\/en/, (route) => route.abort());
    await page.reload();
    await page.evaluate(() => { save(); go('errors'); });
    assert.equal(await page.locator('.err-item').count(), 1);
    assert.deepEqual((await stored(page)).errors.map((e) => e.uid).sort(), ['en-00-001', 'fr-00-001']);
    await context.unroute(/langues\/en/);
    await page.reload();
    await page.waitForFunction(() => state.errors.length === 2);
  });

  test('le site reste complet hors ligne après la première visite', async (t) => {
    const context = await browser.newContext();
    t.after(() => context.close());
    const page = await context.newPage();
    await page.goto(site);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.reload();
    await page.evaluate(() => { go('courses'); setLanguage('en'); });
    await page.waitForFunction(() => state.lang === 'en' && document.querySelector('#courses-home [role=button]'), null, { timeout: 10000 });
  });
});

describe('mise à jour', { concurrency: 1 }, () => {
  test('une nouvelle version est proposée puis affichée, même avec un autre onglet ouvert', async (t) => {
    const context = await browser.newContext();
    t.after(async () => { published = ''; await context.close(); });
    const other = await context.newPage();
    await other.goto(site);
    await other.evaluate(() => navigator.serviceWorker.ready);
    const page = await context.newPage();
    await page.goto(site);
    published = 'suite';
    await page.reload();
    await page.locator('#maj button').click({ timeout: 10000 });
    await page.waitForFunction(() => document.title.startsWith('suite'), null, { timeout: 10000 });
    assert.equal(await page.locator('#maj').count(), 0);
  });
});

describe('clavier', { concurrency: 4 }, () => {
  test('un quiz se joue avec les lettres et Entrée', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startQuizWith(questionList(QDB).filter((q) => !q.type).slice(0, 4), 'express', 'Test'));
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => state.cur.idx), 0, 'Entrée ne saute pas une question sans réponse');
    for (let i = 0; i < 4; i++) {
      const c = await page.evaluate(() => state.cur.qs[state.cur.idx].c);
      await page.keyboard.press('Control+a');
      await page.keyboard.press(i % 2 ? '1234'[c] : 'abcd'[c]);
      await page.keyboard.press('a');
      await page.keyboard.press('Enter');
    }
    assert.equal(await page.locator('#r-score').textContent(), '4/4');
    assert.equal((await stored(page)).stats.total, 4);
  });

  test('un calcul se valide puis se passe avec Entrée, sans sauter le corrigé', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startQuizWith(questionList(QDB).filter((q) => q.type === 'num').slice(0, 2), 'express', 'Test'));
    assert.ok(await page.locator('#key-hint').isHidden());
    await page.locator('#format-number').fill('1');
    await page.keyboard.press('Enter');
    assert.ok(await page.locator('#expl').isVisible());
    assert.equal(await page.evaluate(() => state.cur.idx), 0);
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => state.cur.idx), 1);
  });

  test('en examen, Entrée avance sans jamais rendre la copie', async (t) => {
    const { page, dialogs } = await open(t);
    await page.evaluate(() => {
      go('exam');
      startExam();
      state.cur.qs = questionList(QDB).filter((q) => !q.type).slice(0, 2);
      renderQ();
    });
    await page.keyboard.press('b');
    await page.keyboard.press('c');
    await page.keyboard.press('Enter');
    await page.keyboard.press('d');
    await page.keyboard.press('Enter');
    assert.deepEqual(await page.evaluate(() => [state.cur.idx, state.cur.done, ...state.cur.answers.slice(0, 2)]), [1, false, 2, 3]);
    assert.equal(dialogs.length, 0);
  });
});

test('chaque page garde les marges communes et un titre', async (t) => {
  const { page } = await open(t);
  const wrong = await page.evaluate(() =>
    [...document.querySelectorAll('.sidebar [onclick*="go("]')]
      .map((b) => b.getAttribute('onclick').match(/go\('([^']+)'/)?.[1])
      .filter((id) => {
        const section = document.getElementById('s-' + id);
        return id && !section?.closest('main');
      }),
  );
  assert.deepEqual(wrong, []);
  await page.evaluate(() => toggleIntent('fiches'));
  await page.locator('#ia-fiches').getByRole('button', { name: 'Glossaire' }).click();
  assert.equal(await page.locator('#s-glossary h2').isVisible(), true);
});

test('chaque icône existe et le menu change de langue sans la perdre', async (t) => {
  const { page } = await open(t);
  const missing = () => page.evaluate(() => [...document.querySelectorAll('use')].map((u) => u.getAttribute('href')).filter((id) => !document.querySelector(id)));
  const known = await page.evaluate(() => [...THEMES, ...CAREERS, ...EXERCISE_KINDS.map((k) => ({ icon: k[1] }))].filter((x) => !ICONS[x.icon]));
  assert.deepEqual(known, []);
  for (const lang of ['fr', 'en', 'fr']) {
    await page.evaluate((l) => setLanguage(l), lang);
    await page.waitForFunction((l) => state.lang === l, lang);
    for (const section of ['home', 'themes', 'courses', 'exercices', 'dashboard', 'strat', 'exam', 'careers', 'links', 'assoc', 'terrain']) {
      await page.evaluate((s) => go(s), section);
      if (section === 'courses') await page.locator('#courses-home [role=button]').first().waitFor();
      assert.deepEqual(await missing(), [], `${lang} ${section}`);
    }
    assert.match(await page.locator('#s-exam h2').textContent(), lang === 'en' ? /Mock Exam/ : /Examen Blanc/);
    assert.match(await page.locator('#s-exam .btn-p').first().textContent(), lang === 'en' ? /Begin/ : /Commencer/);
    assert.equal(await page.locator('.nb .ico').count(), 32);
  }
});

describe('bilan de fin de quiz', { concurrency: 4 }, () => {
  test('un niveau validé ajoute sa couche et propose la suite', async (t) => {
    for (const [lang, next, text] of [['fr', '→ Niveau suivant', /1 niveau validé sur 5/], ['en', '→ Next level', /1 of 5 levels passed/]]) {
      const { page } = await open(t, { lang });
      await page.waitForFunction((en) => (state.lang === 'en') === en && QDB[0]?.[0]?.length, lang === 'en');
      await page.evaluate(() => { startTheme(0); startLevel(0, 0); });
      const total = await page.evaluate(() => state.cur.qs.length);
      for (let i = 0; i < total; i++) {
        await reply(page);
        await page.locator('#next-btn').click();
      }
      assert.match(await page.locator('#r-strata p').textContent(), text);
      assert.equal(await page.locator('.strata .on').count(), 1);
      assert.equal(await page.locator('.strata .new').count(), 1);
      assert.equal(await page.locator('#r-missed li').count(), 0);
      assert.equal(await page.locator('#r-btns .btn-p').textContent(), next);
      await page.locator('#r-btns .btn-p').click();
      assert.equal(await page.evaluate(() => state.cur.lvl), 1);
    }
  });

  test('les questions ratées sont listées et se reprennent', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startMicroQuiz());
    const missed = await page.evaluate(() => state.cur.qs[1].q);
    for (const right of [true, false, true]) {
      await reply(page, right);
      await page.locator('#next-btn').click();
    }
    assert.equal(await page.locator('#r-missed li').count(), 1);
    assert.equal(await page.locator('#r-missed li p').first().textContent(), missed);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'r-title');
    await page.getByRole('button', { name: 'Reprendre mon erreur' }).click();
    assert.equal(await page.evaluate(() => state.cur.qs.length), 1);
    await reply(page);
    await page.locator('#next-btn').click();
    assert.equal(await page.locator('#r-score').textContent(), '1/1');
    assert.equal((await stored(page)).errors.length, 0);
  });
});

describe('reprise sur l’accueil', { concurrency: 4 }, () => {
  test('la séance du jour mêle échéances, erreurs et nouveautés', async (t) => {
    const past = Date.now() - 1000;
    const due = [1, 2, 3, 4, 5, 6, 7].map((n) => [`fr-01-00${n}`, { ef: 2.5, interval: 1, reps: 1, due: past }]);
    const { page } = await open(t, {
      saved: {
        sm2: Object.fromEntries(due),
        errors: ['fr-02-001', 'fr-02-002', 'fr-02-003'].map((uid) => ({ uid, wrongText: 'choix', tid: 1, lvl: 0, ts: 1, n: 1 })),
        last: { tid: 4, lvl: 1 },
      },
    });
    assert.equal(await page.locator('#session-desc').textContent(), 'Questions : 5 à revoir, 2 erreurs à reprendre, 3 nouvelles');
    await page.locator('#session-btn').click();
    const qs = await page.evaluate(() => state.cur.qs.map((q) => ({ uid: q.uid, tid: q.tid, lvl: q.lvl })));
    assert.equal(new Set(qs.map((q) => q.uid)).size, 10);
    assert.ok(qs.slice(7).every((q) => q.tid === 4 && q.lvl === 1));
    for (let i = 0; i < 10; i++) {
      await reply(page);
      await page.locator('#next-btn').click();
    }
    const after = await stored(page);
    assert.equal(after.errors.length, 1);
    assert.match(after.session, /^\d{4}-\d\d-\d\d$/);
    await page.getByRole('button', { name: 'Accueil', exact: true }).last().click();
    assert.equal(await page.locator('#session-name').textContent(), 'Séance du jour faite ✓');
  });

  test('un nouveau visiteur reçoit dix questions du premier niveau', async (t) => {
    const { page } = await open(t);
    assert.ok(await page.locator('#resume-btn').isHidden());
    await page.locator('#session-btn').click();
    assert.deepEqual(await page.evaluate(() => [state.cur.qs.length, state.cur.qs.every((q) => q.lvl === 0)]), [10, true]);
  });

  test('« Continuer » rouvre le niveau à faire ou l’étape du cours', async (t) => {
    const { page } = await open(t, { saved: { last: { tid: 1, lvl: 0 }, progress: { '1_0': { tid: 1, lvl: 0, score: 9, total: 10, done: true } } } });
    await page.locator('#resume-btn').click();
    assert.deepEqual(await page.evaluate(() => [state.cur.tid, state.cur.lvl]), [1, 1]);
    await page.evaluate(() => go('courses'));
    await page.waitForFunction(() => document.querySelector('#courses-home').textContent.length > 200);
    const step = await page.evaluate(() => {
      openCourse('terre-couches');
      _activeLevel = 1;
      renderCourseModule();
      return document.getElementById('courses-module').textContent;
    });
    // Un rechargement garde la section ouverte ; l'adresse nue ramène à l'accueil.
    await page.reload();
    await page.waitForFunction(() => document.querySelector('#s-courses').style.display === 'block');
    await page.goto(site);
    await page.locator('#resume-btn').click();
    await page.waitForFunction(() => document.getElementById('courses-module').textContent.length > 200);
    assert.equal(await page.locator('#courses-module').textContent(), step);
  });

  test('une position abîmée est ignorée', async (t) => {
    const { page } = await open(t, { saved: { last: { course: 'toString', tid: 'constructor', lvl: 99 } } });
    assert.ok(await page.locator('#resume-btn').isHidden());
  });
});

describe('examen', { concurrency: 4 }, () => {
  test('la copie rendue est notée, avec les questions sans réponse', async (t) => {
    const { page, dialogs } = await open(t);
    await page.evaluate(() => go('exam'));
    await page.selectOption('#exam-n', '10');
    await page.getByRole('button', { name: 'Commencer' }).click();
    for (let i = 0; i < 6; i++) {
      await reply(page, i < 4);
      assert.equal(await page.locator('.obt.correct').count(), 0, 'corrigé visible pendant l’examen');
      await page.getByRole('button', { name: 'Suivante', exact: true }).click();
    }
    // Rien n'est compté avant la remise de la copie.
    assert.equal(await page.evaluate(() => state.stats.total), 0);
    await page.getByRole('button', { name: 'Terminer', exact: true }).click();
    assert.match(dialogs.at(-1), /sans réponse : 4/);
    assert.equal(await page.locator('#r-score').textContent(), '4/10');
    assert.match(await page.locator('#exam-review h3').textContent(), /8\.0\/20/);
    assert.equal(await page.locator('#exam-review details:not(.report)').count(), 10);
    const data = await stored(page);
    assert.equal(data.stats.total, 6);
    assert.equal(data.errors.length, 2);
  });

  test('la fin du temps rend la copie', async (t) => {
    const { page } = await open(t, { clock: true });
    await page.evaluate(() => go('exam'));
    await page.selectOption('#exam-t', '20');
    await page.getByRole('button', { name: 'Commencer' }).click();
    assert.equal(await page.locator('#exam-timer').textContent(), '20:00');
    await reply(page);
    await page.clock.fastForward('19:00');
    assert.ok(await page.locator('#q-area').isVisible());
    await page.clock.fastForward('01:01');
    assert.equal(await page.locator('#r-score').textContent(), '1/20');
    assert.ok(await page.locator('#res-box').isVisible());
  });
});

describe('historique des erreurs', { concurrency: 4 }, () => {
  test('plus de 30 erreurs sont conservées et s’affichent par tranches', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => {
      const all = questionList(QDB).filter((q) => !q.type).slice(0, 120);
      all.forEach((q) => recordAnswer(q, (q.c + 1) % 4, false));
      save();
    });
    await page.reload();
    await page.evaluate(() => go('errors'));
    assert.equal(await page.evaluate(() => state.errors.length), 120);
    assert.equal(await page.locator('.err-item').count(), 50);
    await page.locator('#err-more').click();
    await page.locator('#err-more').click();
    assert.equal(await page.locator('.err-item').count(), 120);
    assert.equal(await page.locator('#err-more').count(), 0);
    assert.ok(!(await page.locator('#err-list').textContent()).includes('undefined'));
  });

  test('toute la banque ratée tient dans le stockage du navigateur', async (t) => {
    const { page } = await open(t);
    const [saved, size] = await page.evaluate(() => {
      for (const bank of [QDB, QDB_EN])
        questionList(bank).forEach((q) => {
          const wrong = q.type === 'num' ? '1' : q.type ? (q.items || q.pairs).map(() => 0) : (q.c + 1) % 4;
          recordAnswer(q, wrong, false);
        });
      return [save(), localStorage.getItem('geo_state').length];
    });
    assert.equal(saved, true);
    assert.ok(size < 2_500_000, `${size} caractères`);
  });

  test('une question ratée deux fois compte une fois et sort après une révision juste', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startQuizWith([{ ...QDB[0][0][0], tid: 0, lvl: 0 }], 'express', 'Test'));
    await reply(page, false);
    await page.reload();
    await page.evaluate(() => { go('errors'); startErrorQuiz(); });
    await reply(page, false);
    await page.reload();
    await page.evaluate(() => go('errors'));
    assert.equal(await page.locator('.err-item').count(), 1);
    assert.equal(await page.locator('.ei-count').textContent(), 'ratée 2 fois');
    await page.getByRole('button', { name: 'Réviser mes erreurs →' }).click();
    await reply(page);
    await page.reload();
    await page.evaluate(() => go('errors'));
    assert.ok(await page.locator('#err-empty').isVisible());
    assert.equal(Object.keys((await stored(page)).sm2).length, 1);
  });

  test('un ancien historique avec doublons est repris', async (t) => {
    const old = (wrong) => ({ uid: 'fr-01-040', q: 'x', opts: ['Ancien', 'b', 'c', 'd'], c: 1, wrong, tid: 1, lvl: 2, ts: 1 });
    const { page } = await open(t, { saved: { errors: [old(0), old(0)] } });
    await page.evaluate(() => go('errors'));
    assert.equal(await page.locator('.err-item').count(), 1);
    assert.match(await page.locator('.err-item').textContent(), /Ta réponse : Ancien/);
  });
});

describe('sauvegarde', { concurrency: 4 }, () => {
  test('un refus d’enregistrement est signalé, puis l’alerte disparaît', async (t) => {
    const { page } = await open(t, { init: refuseStorage });
    const notice = page.locator('#save-notice');
    assert.ok(await notice.isHidden());
    await page.evaluate(() => startTheme(0));
    await reply(page);
    assert.match(await notice.textContent(), /refuse d'enregistrer/);
    // L'alerte doit rester visible quelle que soit la position dans la page.
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    const box = await notice.boundingBox();
    assert.ok(box.y > 0 && box.y + box.height <= page.viewportSize().height);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Exporter ma progression' }).click(),
    ]);
    const exported = JSON.parse(await readFile(await download.path(), 'utf8'));
    assert.equal(exported.stats.total, 1);
    await page.evaluate(() => { window.refuser = false; });
    await page.locator('#next-btn').click();
    await reply(page);
    assert.ok(await notice.isHidden());
    assert.equal((await stored(page)).stats.total, 2);
  });

  test('une alerte fermée ne revient pas à chaque réponse', async (t) => {
    const { page } = await open(t, { init: refuseStorage });
    await page.evaluate(() => startTheme(0));
    await reply(page);
    await page.getByRole('button', { name: 'Fermer', exact: true }).click();
    await page.locator('#next-btn').click();
    await reply(page);
    assert.ok(await page.locator('#save-notice').isHidden());
  });

  test('des données illisibles sont mises de côté au lieu d’être écrasées', async (t) => {
    const { page } = await open(t, { raw: '{"stats":{"total":42' });
    assert.match(await page.locator('#save-notice').textContent(), /n'a pas pu être lue/);
    await page.evaluate(() => startTheme(0));
    await reply(page);
    assert.equal(await page.evaluate(() => localStorage.getItem('geo_state_illisible')), '{"stats":{"total":42');
  });

  test('un champ abîmé n’efface pas les autres', async (t) => {
    const { page } = await open(t, {
      saved: { errors: { mauvais: 1 }, progress: { '0_0': null, '0_1': { tid: 0, lvl: 1, score: 8, total: 10, done: true } }, stats: { total: 42, correct: 30 }, goal: 'Licence' },
    });
    await page.evaluate(() => startTheme(0));
    await reply(page);
    const data = await stored(page);
    assert.equal(data.stats.total, 43);
    assert.equal(data.progress['0_1'].done, true);
    assert.equal(data.goal, 'Licence');
  });

  test('l’export puis l’import restituent la progression', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => { startTheme(0); state.goal = 'Réussir'; });
    await reply(page, false);
    const before = await stored(page);
    const [download] = await Promise.all([page.waitForEvent('download'), page.evaluate(() => exportData())]);
    const other = await open(t);
    await other.page.evaluate(() => go('dashboard'));
    await other.page.setInputFiles('#import-file-input', await download.path());
    await other.page.waitForFunction(() => localStorage.getItem('geo_state'));
    assert.deepEqual(await stored(other.page), before);
    assert.match(other.dialogs.at(-1), /importée avec succès/);
  });

  test('deux onglets ne s’effacent pas l’un l’autre', async (t) => {
    const { page, context } = await open(t);
    const second = await context.newPage();
    await second.goto(site);
    await page.evaluate(() => startTheme(0));
    await reply(page);
    await second.waitForFunction(() => state.stats.total === 1);
    await second.evaluate(() => startTheme(1));
    await reply(second);
    assert.equal((await stored(page)).stats.total, 2);
  });
});

test('les schémas des cours et du terrain sont complets et lisibles', async (t) => {
  for (const lang of ['fr', 'en']) {
    const { page } = await open(t, { lang });
    await page.evaluate(() => go('courses'));
    await page.waitForFunction(() => courseList()?.length);
    const problems = await page.evaluate(() => {
      const found = [];
      const sections = courseList().flatMap((c) => c.modules.flatMap((m, i) => m.sections.map((s, j) => `${c.id} ${i}.${j}`)));
      const keys = [...COURSE_DRAWINGS.keys, ...(state.lang === 'en' ? COURSE_DRAWINGS.english : [])];
      const drawings = [
        ...keys.map((key) => [key, COURSE_DRAWINGS.course(key, key)]),
        ...TERRAIN.map((x, i) => [`terrain ${i}`, COURSE_DRAWINGS.field(i, x.titre) || 'absent']),
      ];
      for (const key of keys) if (!sections.includes(key)) found.push(`${key}: section absente`);
      const box = document.createElement('div');
      box.style.cssText = 'position:fixed;top:0;left:0;width:800px';
      document.body.append(box);
      for (const [key, html] of drawings.filter(([, html]) => html)) {
        box.innerHTML = html;
        const svg = box.querySelector('svg');
        if (!svg) { found.push(`${key}: aucun dessin`); continue; }
        if (/NaN|undefined/.test(html)) found.push(`${key}: coordonnée invalide`);
        const frame = svg.getBoundingClientRect();
        const texts = [...svg.querySelectorAll('text')].filter((x) => x.textContent.trim()).map((x) => {
          const r = x.getBoundingClientRect();
          return { text: x.textContent, l: r.left, r: r.right, t: r.top + r.height * 0.2, b: r.bottom - r.height * 0.2 };
        });
        texts.forEach((a, i) => {
          if (a.l < frame.left || a.r > frame.right || a.t < frame.top || a.b > frame.bottom) found.push(`${key}: « ${a.text} » sort du cadre`);
          for (const b of texts.slice(i + 1)) {
            if (a.l < b.r - 2 && b.l < a.r - 2 && a.t < b.b && b.t < a.b) found.push(`${key}: « ${a.text} » recouvre « ${b.text} »`);
          }
        });
      }
      box.remove();
      const rocks = ROCKS.map((_, i) => rockSVG(i));
      if (rocks.includes('') || new Set(rocks).size !== ROCKS.length) found.push('une roche sans dessin propre');
      return found;
    });
    assert.deepEqual(problems, [], lang);
  }
});

test('analyse sismique : chaque section se résout au toucher et au clavier', async (t) => {
  for (const [lang, right, wrong] of [['fr', /^Exact/, /pas ça/], ['en', /^Correct/, /Not there/]]) {
    const { page } = await open(t, { lang });
    await page.waitForFunction((en) => (state.lang === 'en') === en, lang === 'en');
    await page.evaluate(() => go('seismic'));
    const canvas = page.locator('#sis-canvas');
    const touch = async (x, time) => {
      await canvas.scrollIntoViewIfNeeded();
      const box = await canvas.boundingBox();
      await canvas.click({ position: { x: 40 + x * (box.width - 48), y: 26 + (time / 2) * (box.height - 34) } });
    };
    const points = [[0.5, 0.37], [0.58, 1], [0.52, 0.88], [0.5, 1.3], [0.2, 0.89], [0.5, 0.98], [0.85, 0.92]];
    assert.equal(points.length, await page.evaluate(() => SEISMIC.cases.length));
    for (const [i, [x, time]] of points.entries()) {
      await touch(0.05, 1.9);
      assert.match(await page.locator('#sis-msg').textContent(), wrong, `${lang} ${i}`);
      await touch(x, time);
      assert.match(await page.locator('#sis-msg').textContent(), right, `${lang} ${i}`);
      await page.evaluate(() => SEISMIC.next());
    }
    assert.match(await page.locator('#sis-count').textContent(), /^7 \/ 7/);
    // Au clavier : du point de départ au fond marin, puis Entrée.
    await canvas.focus();
    for (let i = 0; i < 12; i++) await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    assert.match(await page.locator('#sis-msg').textContent(), right);
    await page.evaluate(() => SEISMIC.course());
    assert.equal(await page.locator('#courses-module h2, #courses-module .back-btn').first().isVisible(), true);
  }
});

test('métiers : fiches uniques, complètes et identiques dans les deux langues', async (t) => {
  const { page } = await open(t, { lang: 'en' });
  await page.waitForFunction(() => state.lang === 'en');
  const found = await page.evaluate(() => {
    const words = ['title', 'domain', 'location', 'formation', 'role', 'contraintes', 'entreprises', 'competences'];
    const problems = [];
    for (const [lang, list] of [['fr', CAREERS_FR], ['en', CAREERS_EN]]) {
      if (new Set(list.map((c) => c.id)).size !== list.length) problems.push(`${lang} : identifiant en double`);
      for (const c of list) {
        if (words.some((k) => !c[k]) || Object.keys(c.profile).length !== 8) problems.push(`${lang} ${c.id} : champ vide`);
        if (![c.type, c.mode, c.env].every((k) => CAREER_TAGS[k])) problems.push(`${lang} ${c.id} : étiquette inconnue`);
      }
    }
    for (const fr of CAREERS_FR) {
      const en = CAREERS_EN.find((c) => c.id === fr.id);
      if (!en) problems.push(`${fr.id} : sans traduction`);
      else if (en.role === fr.role || JSON.stringify(en.profile) !== JSON.stringify(fr.profile)) problems.push(`${fr.id} : texte ou profil incohérent`);
    }
    for (const q of CAREER_QUIZ_V2.questions) if (CAREER_QUIZ_EN[q.id]?.length !== 5) problems.push(`${q.id} : question sans traduction`);
    return problems;
  });
  assert.deepEqual(found, []);
  await page.evaluate(() => { go('careers'); showCareer(CAREERS.find((c) => c.type === 'mixte').id); });
  const sheet = await page.locator('#career-modal-box').textContent();
  assert.match(sheet, /Salary[\s\S]*Typical employers[\s\S]*Mixed/);
  assert.doesNotMatch(sheet, /Salaire|Employeurs/);
});

test("orientation : les réponses proches d'un métier le font ressortir, sans pourcentage", async (t) => {
  const { page } = await open(t);
  const { hits, total } = await page.evaluate(() => {
    let hits = 0;
    for (const c of CAREERS) {
      const picks = CAREER_QUIZ_V2.questions.map((q) => {
        const far = q.opts.map((o) => q.dims.reduce((s, d, j) => s + (o.scores[j] - c.profile[d]) ** 2, 0));
        return far.indexOf(Math.min(...far));
      });
      if (CAREER_MATCH.top(CAREER_MATCH.profile(picks)).some((m) => careerGroup(c.id).includes(m.career.id))) hits++;
    }
    return { hits, total: CAREERS.length };
  });
  assert.ok(hits / total > 0.75, `${hits} métiers retrouvés sur ${total}`);
  await page.evaluate(() => go('career-quiz'));
  const area = page.locator('#career-quiz-area');
  const count = await page.evaluate(() => CAREER_QUIZ_V2.questions.length);
  for (let i = 0; i < count; i++) await area.locator('button').first().click();
  assert.equal(await area.locator('.orient-jobs button').count(), 6);
  const levels = await area.locator('.orient-level').evaluateAll((all) => all.map((e) => +e.dataset.level));
  assert.deepEqual(levels, levels.toSorted(), 'les plus proches d’abord');
  assert.doesNotMatch(await area.textContent(), /%|match|undefined|NaN/);
  assert.match(await area.textContent(), /critères sur 8 concordent/);
  await area.locator('.orient-jobs button').first().click();
  assert.equal(await page.locator('#career-modal').isVisible(), true);
});

test('métiers : chaque fiche mène à des thèmes, et chaque thème à des métiers', async (t) => {
  const { page } = await open(t, { saved: { progress: { '5_0': { tid: 5, lvl: 0, score: 9, total: 10, done: true } } } });
  const problems = await page.evaluate(() => {
    const ids = CAREERS.map((c) => c.id);
    const linked = Object.keys(CAREER_THEMES);
    const grouped = CAREER_GROUPS.flat();
    return [
      ...ids.filter((id) => !CAREER_THEMES[id]?.length || CAREER_THEMES[id].some((tid) => !THEMES[tid])),
      ...[...linked, ...grouped, ...Object.values(CAREER_STUDY).flat()].filter((id) => !ids.includes(id)),
      ...grouped.filter((id, i) => grouped.indexOf(id) !== i),
      ...THEMES.filter((th) => careersForTheme(th.id).length < 2).map((th) => th.name),
      ...COURSES_IDS().filter((id) => !(id in COURSE_THEME_MAP)),
    ];
    function COURSES_IDS() { return ['sedimentologie', 'geologie-structurale']; }
  });
  assert.deepEqual(problems, []);
  await page.evaluate(() => { go('careers'); showCareer('hydrogeologue'); });
  const box = page.locator('#career-modal-box');
  assert.match(await box.textContent(), /1 niveau sur 5 validé/);
  await box.locator('.career-block .chip').first().click();
  assert.doesNotMatch(await box.locator('div').first().textContent(), /undefined/);
  await page.evaluate(() => showCareer('hydrogeologue'));
  await box.getByRole('button', { name: 'Quiz Hydrogéologie' }).click();
  assert.deepEqual(await page.evaluate(() => [state.cur.tid, state.cur.lvl]), [5, 1]);
  assert.equal(await page.locator('#career-modal').isVisible(), false);
  await page.evaluate(() => { showCareer('hydrogeologue'); careerThemeSheet(5); });
  await page.locator('#fiches-list').getByRole('button', { name: /Métiers liés/ }).click();
  assert.equal(await page.locator('#career-theme').inputValue(), '5');
});

test('métiers : les filtres se combinent, se vident et suivent la langue', async (t) => {
  const { page } = await open(t, { lang: 'en' });
  await page.waitForFunction(() => state.lang === 'en');
  await page.evaluate(() => go('careers'));
  await page.locator('#career-study').selectOption('court');
  await page.locator('#career-type').selectOption('labo');
  assert.equal(await page.locator('#career-count').textContent(), '1 career');
  await page.locator('#career-type').selectOption('');
  assert.equal(await page.locator('#career-count').textContent(), '13 careers');
  // Foreur d'eau et technicien de forage d'eau : une carte, deux fiches ouvrables.
  await page.locator('#career-search').fill('water');
  const card = page.locator('.career-card', { hasText: 'Water Well Driller' });
  assert.equal(await card.locator('.career-near button').textContent(), 'Water Drilling Technician');
  await page.evaluate(() => setLanguage('fr'));
  assert.equal(await page.locator('#career-study').inputValue(), 'court');
  await page.locator('#career-search').fill('zzz');
  assert.match(await page.locator('#career-grid').textContent(), /Aucun métier/);
  await page.locator('#career-reset').click();
  assert.equal(await page.locator('#career-count').textContent(), '149 métiers');
});

test('économie : les simulateurs réagissent et les sources sont liées', async (t) => {
  const { page } = await open(t);
  await page.evaluate(() => go('economy'));
  const out = page.locator('#eco-npv-out');
  assert.match(await out.innerText(), /crée de la valeur/);
  await page.locator('#eco-npv-delay').fill('10');
  assert.match(await out.innerText(), /perd de la valeur/);
  await page.locator('#eco-mines summary').click();
  assert.ok(await page.locator('#eco-mines .eco-figures a').first().isVisible());
});

test('jeux : trois liens vers les jeux, dans un nouvel onglet', async (t) => {
  const { page } = await open(t);
  await page.evaluate(() => go('games'));
  const links = page.locator('#games-content a.btn-p');
  assert.equal(await links.count(), 3);
  for (const link of await links.all()) {
    assert.match(await link.getAttribute('href'), /^https:\/\/pat-guy\.github\.io\/[\w-]+\/$/);
    assert.equal(await link.getAttribute('target'), '_blank');
  }
});

test('le défi du jour change à minuit heure locale, et la série suit', async (t) => {
  const context = await browser.newContext({ serviceWorkers: 'block', timezoneId: 'Europe/Paris' });
  t.after(() => context.close());
  const page = await context.newPage();
  // 0 h 30 le 10 juillet à Paris : encore le 9 juillet en temps universel.
  await page.clock.install({ time: new Date('2026-07-09T22:30:00Z') });
  await page.goto(site);
  const seen = await page.evaluate(() => {
    state.daily = { streak: 4, lastDate: '2026-07-09', date: '2026-07-09', done: true };
    const before = getDailyStreakStatus();
    go('daily');
    const open = document.getElementById('d-btn').style.display !== 'none';
    document.getElementById('d-btn').onclick();
    return { days: [dayKey(), dayKey(-1)], risk: before.atRisk, open, daily: state.daily };
  });
  assert.deepEqual(seen.days, ['2026-07-10', '2026-07-09']);
  assert.ok(seen.risk && seen.open);
  assert.equal(seen.daily.streak, 5);
  assert.equal(seen.daily.lastDate, '2026-07-10');
});

test('la page À propos compte les vraies données, dans les deux langues', async (t) => {
  for (const lang of ['fr', 'en']) {
    const { page } = await open(t, { lang });
    await page.waitForFunction((l) => state.lang === l, lang);
    const { rows, questions, text } = await page.evaluate(() => {
      go('about');
      return {
        rows: Object.fromEntries([...document.querySelectorAll('#s-about [data-count]')].map((e) => [e.dataset.count, Number(e.textContent.replace(/\D/g, ''))])),
        questions: Object.values(QDB).flatMap((x) => Object.values(x)).flat().length,
        text: document.getElementById('s-about').textContent,
      };
    });
    assert.equal(Object.keys(rows).length, 10);
    assert.ok(Object.values(rows).every((n) => n > 0));
    assert.equal(rows.questions, questions);
    assert.equal(rows.glossary, 1018);
    if (lang === 'en') assert.doesNotMatch(text, /À propos|Contenu|Thèmes|Conçu|Disponibilité|Tu as/);
  }
});

test('en anglais, chaque notion du glossaire est unique et les messages sont traduits', async (t) => {
  const { page, dialogs } = await open(t, { lang: 'en' });
  await page.waitForFunction(() => state.lang === 'en');
  const seen = await page.evaluate(() => ({ en: GLOSSARY.length, fr: GLOSSARY_FR.length, terms: GLOSSARY.map((g) => g.t) }));
  assert.equal(seen.en, seen.fr);
  assert.ok(seen.terms.includes('Aquifer') && !seen.terms.includes('Aquifère'));
  await page.evaluate(() => { state.errors = []; startErrorQuiz(); });
  assert.equal(dialogs.at(-1), 'No mistakes recorded!');
  const left = await page.evaluate(() => ['strat', 'dashboard', 'errors', 'daily'].map((s) => { go(s); return document.getElementById('s-' + s).textContent; }).join(' '));
  assert.doesNotMatch(left, /Hadéen|Clique |Pas encore|Aucune erreur|Défi du jour/);
});

test("L'examen se limite à la matière choisie et annonce le nombre de questions", async (t) => {
  const { page } = await open(t);
  await page.evaluate(() => go('exam'));
  await page.selectOption('#exam-m', '5');
  await page.selectOption('#exam-l', '3');
  await page.selectOption('#exam-n', '30');
  const expected = await page.evaluate(() => Math.min(30, QDB[5][3].length));
  assert.match(await page.textContent('#exam-count'), new RegExp(String(expected)));
  await page.click('#s-exam .btn-p');
  const cur = await page.evaluate(() => state.cur.qs.map((q) => [q.tid, q.lvl]));
  assert.equal(cur.length, expected);
  assert.ok(cur.every(([tid, lvl]) => tid === 5 && lvl === 3));
});

test("Le niveau d'études choisi ouvre les quiz, est enregistré et préremplit les listes", async (t) => {
  const { page } = await open(t);
  await page.evaluate(() => go('themes'));
  await page.selectOption('#study-level', '3');
  await page.reload();
  await page.evaluate(() => startTheme(4));
  assert.equal(await page.evaluate(() => state.cur.lvl), 3);
  await page.evaluate(() => go('exam'));
  assert.equal(await page.inputValue('#exam-l'), '3');
});

test('Le tableau de bord regroupe les erreurs par notion et propose un quiz ciblé', async (t) => {
  const { page } = await open(t);
  await page.evaluate(() => {
    const q = questionList(QDB).find((x) => x.uid === 'fr-01-088');
    addError(q, (q.c + 1) % 4, q.tid, q.lvl);
    go('dashboard');
  });
  await page.waitForSelector('#dash-notions .notion');
  assert.match(await page.textContent('#dash-notions .notion strong'), /Classification chimique/);
  await page.click('#dash-notions .notion .btn-s');
  assert.equal(await page.evaluate(() => state.cur.qs[0].uid), 'fr-01-088');
  assert.ok(await page.evaluate(() => state.cur.qs.length > 1));
});

describe('chargement en deux temps', () => {
  // L'accueil sans le lot « suite » : les fichiers de questions restent en attente.
  async function slowHome(t, saved) {
    const context = await browser.newContext({ serviceWorkers: 'block' });
    context.setDefaultTimeout(10000);
    t.after(() => context.close());
    const page = await context.newPage();
    const crashes = [];
    page.on('pageerror', (error) => crashes.push(error.message));
    const held = [];
    let answer = null;
    await page.route('**/data/questions/*.js', (route) => (answer ? answer(route) : held.push(route)));
    if (saved) await page.addInitScript((data) => localStorage.setItem('geo_state', data), JSON.stringify(saved));
    await page.goto(site, { waitUntil: 'domcontentloaded' });
    await page.getByText('10 questions', { exact: true }).waitFor();
    const release = (action) => {
      answer = action;
      return Promise.all(held.splice(0).map(action));
    };
    return { page, crashes, release };
  }

  test('un clic avant l\'arrivée des questions est exécuté ensuite', async (t) => {
    const { page, crashes, release } = await slowHome(t);
    assert.equal((await page.locator('#hero-n-q').textContent()).replace(/\s/g, ''), '1810');
    await page.locator('.hero-cta-micro').click();
    await page.locator('#suite-wait').waitFor();
    await release((route) => route.continue());
    await page.locator('#opts').waitFor();
    assert.equal(await page.locator('#suite-wait').isVisible(), false);
    assert.deepEqual(crashes, []);
  });

  test('revenir à l\'accueil annule le clic en attente', async (t) => {
    const { page, crashes, release } = await slowHome(t);
    await page.evaluate(() => { startTheme(3); go('home'); });
    await release((route) => route.continue());
    await page.waitForFunction(() => suiteOpen);
    await page.locator('#suite-wait').waitFor({ state: 'hidden' });
    assert.equal(await page.locator('#s-home').isVisible(), true);
    assert.deepEqual(crashes, []);
  });

  test('une coupure propose de réessayer', async (t) => {
    const { page, crashes, release } = await slowHome(t);
    await page.locator('.hero-cta-micro').click();
    await release((route) => route.abort());
    const retry = page.locator('#suite-wait button');
    await retry.waitFor();
    await release((route) => route.continue());
    await retry.click();
    await page.locator('#opts').waitFor();
    assert.deepEqual(crashes, []);
  });

  test('l\'historique enregistré avant l\'arrivée des questions est conservé', async (t) => {
    const error = (uid) => ({ uid, wrongText: 'réponse choisie', tid: 0, lvl: 0, ts: 1, n: 2 });
    const { page, crashes, release } = await slowHome(t, { errors: [error('fr-00-001'), error('en-00-001')] });
    const uids = () => page.evaluate(() => {
      save();
      return JSON.parse(localStorage.getItem('geo_state')).errors.map((e) => `${e.uid} ${e.n} ${e.wrongText}`).sort();
    });
    const expected = ['en-00-001 2 réponse choisie', 'fr-00-001 2 réponse choisie'];
    assert.deepEqual(await uids(), expected);
    await release((route) => route.continue());
    await page.waitForFunction(() => suiteOpen);
    assert.deepEqual(await uids(), expected);
    assert.equal(await page.evaluate(() => state.errors.find((e) => e.uid === 'fr-00-001').opts.length), 4);
    assert.deepEqual(crashes, []);
  });
});

describe('reprise d\'un quiz et adresses', { concurrency: 4 }, () => {
  const visible = (page) => page.evaluate(() => [...document.querySelectorAll('main > [id^="s-"]')].filter((el) => el.style.display !== 'none').map((el) => el.id));

  test('aucune définition n\'est proposée avant la réponse', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => {
      const q = questionList(QDB).find((x) => !x.type && x.q.includes('biotite'));
      startQuizWith([q], 'express', 'Essai', 'Essai');
    });
    assert.equal(await page.locator('#q-area .gls-link').count(), 0);
    await page.locator('#opts .obt').first().click();
    assert.ok(await page.locator('#q-txt .gls-link').count() > 0);
    await page.evaluate(() => go('flash'));
    await page.evaluate(() => {
      state.fc = { cards: [{ front: 'La biotite', back: 'La biotite' }], idx: 0, flipped: false };
      renderFC();
    });
    assert.deepEqual(await page.evaluate(() => ['.fc-front', '.fc-back'].map((s) => document.querySelectorAll(`${s} .gls-link`).length)), [0, 1]);
  });

  test('un quiz rechargé reprend à la question suivante avec le même tirage', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => startQuizWith([...questionList(QDB).filter((q) => q.type).filter((q, i, all) => all.findIndex((x) => x.type === q.type) === i), ...QDB[1][0].slice(0, 3)], 'express', 'Essai', 'Essai'));
    const draw = () => page.evaluate(() => state.cur.qs.map((q) => [q.uid, q.c, q.q, q.opts, q.start, q.sol]));
    const before = await draw();
    await page.evaluate(() => { answer(state.cur.qs[0].type === 'ordre' ? state.cur.qs[0].items.map((_, i) => i) : state.cur.qs[0].type === 'assoc' ? state.cur.qs[0].pairs.map((_, i) => i) : String(state.cur.qs[0].sol)); });
    await page.reload();
    await page.locator('#opts').waitFor();
    assert.deepEqual(await draw(), before);
    assert.deepEqual(await page.evaluate(() => [state.cur.idx, state.cur.score, state.stats.total]), [1, 1, 1]);
    await page.goto(site);
    await page.locator('#pending-btn').click();
    assert.match(await page.textContent('#q-ctr'), /Question 2/);
  });

  test('un niveau repris jusqu\'au bout est validé et ne se propose plus', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => {
      startTheme(1, 0);
      state.cur.qs = QDB[1][0].filter((q) => !q.type).slice(0, 4);
      renderQ();
      for (let i = 0; i < 2; i++) { answer(state.cur.qs[i].c); nextQ(); }
    });
    await page.goto(site);
    await page.locator('#pending-btn').click();
    await page.evaluate(() => { for (let i = 2; i < 4; i++) { answer(state.cur.qs[i].c); nextQ(); } });
    assert.equal(await page.evaluate(() => state.progress['1_0'].done), true);
    await page.goto(site);
    await page.waitForFunction(() => suiteOpen);
    assert.equal(await page.locator('#pending-btn').isVisible(), false);
  });

  test('un examen rechargé garde ses réponses et son échéance', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => { go('exam'); document.getElementById('exam-t').value = '20'; startExam(); });
    const kept = () => page.evaluate(() => [state.cur.deadline, state.cur.answers, [...state.cur.flags], state.cur.qs.map((q) => q.uid)]);
    await page.evaluate(() => { state.cur.qs[0] = QDB[1][0].find((q) => !q.type); renderQ(); answer(2); state.cur.flags.add(0); renderExamControls(); });
    const before = await kept();
    await page.reload();
    await page.locator('#exam-timer').waitFor();
    assert.deepEqual(await kept(), before);
    // Le temps passé hors du site compte : une échéance dépassée rend la copie.
    await page.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem('geo_quiz'));
      saved.deadline = Date.now() - 1000;
      localStorage.setItem('geo_quiz', JSON.stringify(saved));
    });
    await page.goto(site);
    await page.locator('#pending-btn').click();
    await page.locator('#exam-review h3').waitFor();
  });

  test('le défi du jour repris compte comme fait', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => { startDaily(); state.cur.qs = QDB[1][0].filter((q) => !q.type).slice(0, 2); renderQ(); answer(0); });
    await page.reload();
    await page.locator('#opts').waitFor();
    await page.evaluate(() => { answer(0); nextQ(); });
    assert.equal(await page.evaluate(() => state.daily.done), true);
  });

  test('Retour revient à la section précédente et un lien ouvre une section', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => go('glossary'));
    await page.evaluate(() => go('careers'));
    await page.goBack();
    assert.deepEqual(await visible(page), ['s-glossary']);
    await page.goBack();
    assert.deepEqual(await visible(page), ['s-home']);
    await page.goForward();
    assert.deepEqual(await visible(page), ['s-glossary']);
    // Un quiz terminé ne doit pas piéger le bouton Retour.
    await page.evaluate(() => { startQuizWith([QDB[1][0][0]], 'express', 'Essai', 'Essai'); state.cur.idx = 1; renderQ(); go('glossary'); });
    await page.goBack();
    assert.deepEqual(await visible(page), ['s-home']);
    await page.goBack();
    assert.deepEqual(await visible(page), ['s-glossary']);
    await page.goto(`${site}?a#minerals`);
    await page.waitForFunction(() => suiteOpen && document.getElementById('s-minerals').style.display === 'block');
    await page.goto(`${site}?b#inconnue`);
    assert.deepEqual(await visible(page), ['s-home']);
  });

  test('l\'export est proposé après quinze quiz, et chaque curseur a un nom', async (t) => {
    const { page } = await open(t, { init: () => localStorage.setItem('geo_sans_export', '14') });
    await page.evaluate(() => { startQuizWith([QDB[1][0][0]], 'express', 'Essai', 'Essai'); state.cur.idx = 1; renderQ(); });
    assert.equal(await page.locator('#r-export button').isVisible(), true);
    await page.evaluate(() => go('economy'));
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('#s-economy input[type=range]')].every((el) => el.labels[0]?.textContent.trim())));
  });

  test('l\'impression masque le menu et ouvre les blocs repliés', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => go('economy'));
    await page.emulateMedia({ media: 'print' });
    assert.deepEqual(await page.evaluate(() => {
      dispatchEvent(new Event('beforeprint'));
      const open = document.querySelectorAll('#s-economy details:not([open])').length;
      dispatchEvent(new Event('afterprint'));
      return [open, document.querySelectorAll('#s-economy details[open]').length, ...['header', '#sidebar'].map((s) => getComputedStyle(document.querySelector(s)).display)];
    }), [0, 0, 'none', 'none']);
  });
});

describe('recherche et séries partagées', { concurrency: 4 }, () => {
  const titles = (page) => page.locator('#site-results h3').allTextContents();

  test('la recherche couvre tout le site et ouvre le bon contenu', async (t) => {
    const { page } = await open(t);
    await page.locator('.home-search input').fill('Quartz');
    await page.locator('.home-search button').click();
    await page.waitForFunction(() => !document.getElementById('site-count').textContent.includes('pas encore'));
    const groups = (await titles(page)).join();
    for (const name of ['Minéraux', 'Glossaire', 'Cours pas à pas', 'Fiches de cours', 'Roches']) assert.match(groups, new RegExp(name));
    await page.locator('#site-results section', { hasText: 'Minéraux' }).locator('li button').first().click();
    assert.match(await page.textContent('#s-minerals article strong'), /Quartz/);
    await page.goBack();
    assert.equal(await page.inputValue('#site-q'), 'Quartz');
    // Accents, indices et plusieurs mots.
    for (const [text, group] of [['aquifere', 'Glossaire'], ['sio2', 'Minéraux'], ['ghawar', 'Gisements'], ['hydrogeologue', 'Métiers']]) {
      await page.fill('#site-q', text);
      assert.match((await titles(page)).join(), new RegExp(group), text);
    }
    await page.fill('#site-q', 'zzzz');
    assert.match(await page.textContent('#site-count'), /Aucun résultat/);
    await page.fill('#site-q', 'ghawar');
    await page.locator('.site-hits button').first().click();
    assert.equal(await page.evaluate(() => _geoSelected), 'g01');
  });

  test('chaque résultat ouvre une section sans erreur, dans les deux langues', async (t) => {
    for (const lang of ['fr', 'en']) {
      const { page } = await open(t, { lang });
      await page.waitForFunction((l) => suiteOpen && state.lang === l, lang);
      await page.evaluate(() => go('search'));
      await page.waitForFunction(() => searchPacks().every(packReady));
      const opened = await page.evaluate(() => buildSearchIndex().map((g) => {
        go('search');
        for (const item of [g.items[0], g.items.at(-1)]) item.open();
        const at = location.hash;
        closeCareerModal();
        return [g.items.length > 0, at];
      }));
      assert.equal(opened.length, 9);
      assert.ok(opened.every(([filled]) => filled));
      assert.deepEqual(opened.map(([, at]) => at), ['#quiz', '#courses', '#fiches', '#glossary', '#minerals', '#rocks', '#fossils', '#search', '#geomap']);
    }
  });

  test('une série créée s\'ouvre par son lien, dans la langue du lecteur', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => go('share'));
    await page.selectOption('#share-tid', '5');
    await page.locator('#share-list input').first().check();
    await page.click('#share-random');
    assert.match(await page.textContent('#share-count'), /^6 questions choisies/);
    const link = await page.evaluate(() => seriesLink([...chosenCodes]));
    const codes = link.split('#serie=')[1].split('.');
    for (const lang of ['fr', 'en']) {
      const other = await open(t, { lang, url: `${site}?x#serie=${codes.join('.')}` });
      await other.page.locator('#opts').waitFor();
      await other.page.waitForFunction(() => state.cur?.mode === 'serie');
      assert.deepEqual(await other.page.evaluate(() => state.cur.qs.map((q) => q.uid)), codes.map((c) => `${lang}-${c}`));
      assert.equal(await other.page.evaluate(() => location.hash), '#quiz');
    }
  });

  test('un lien abîmé est signalé, une série se limite à soixante questions', async (t) => {
    const { page, dialogs } = await open(t, { url: `${site}#serie=99-999.<img>` });
    await page.waitForFunction(() => suiteOpen && location.hash === '');
    assert.match(dialogs.at(-1), /aucune question connue/);
    assert.equal(await page.evaluate(() => { go('share'); for (let i = 0; i < 20; i++) { document.getElementById('share-tid').value = i; shareRandom(); } return chosenCodes.size; }), 60);
    assert.equal(await page.locator('#share-list input:enabled:not(:checked)').count(), 0);
  });

  test('le lien d\'un quiz terminé est copié', async (t) => {
    const { page, context } = await open(t);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.evaluate(() => { startQuizWith([QDB[1][0][0]], 'express', 'Essai', 'Essai'); state.cur.idx = 1; renderQ(); });
    await page.getByRole('button', { name: 'Partager cette série' }).click();
    await page.waitForFunction(() => document.getElementById('r-share').textContent.includes('copié'));
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /#serie=01-\d{3}$/);
  });

  test('une adresse de section est respectée quand le site s\'ouvre en anglais', async (t) => {
    const { page } = await open(t, { lang: 'en', url: `${site}#minerals` });
    await page.waitForFunction(() => suiteOpen && state.lang === 'en' && document.getElementById('s-minerals').style.display === 'block');
    assert.match(await page.textContent('#s-minerals h2'), /Geological atlas/);
  });

  test('les textes sont justifiés, sans césure ni débordement', async (t) => {
    const { page } = await open(t);
    await page.setViewportSize({ width: 320, height: 700 });
    for (const section of ['about', 'games', 'economy', 'careers']) {
      await page.evaluate((name) => go(name), section);
      const style = await page.locator(`#s-${section} p, #s-${section} div`).first().evaluate((node) => {
        const { textAlign, hyphens, overflowWrap } = getComputedStyle(node);
        return { textAlign, hyphens, overflowWrap, over: document.documentElement.scrollWidth - innerWidth };
      });
      assert.equal(style.textAlign, 'justify', section);
      assert.equal(style.hyphens, 'none', section);
      assert.notEqual(style.overflowWrap, 'anywhere', section);
      assert.ok(style.over <= 0, section);
    }
  });

  test('les longues listes s\'affichent par tranches', async (t) => {
    const { page } = await open(t);
    await page.evaluate(() => go('glossary'));
    assert.equal(await page.locator('.gloss-entry').count(), 40);
    await page.click('#gloss-more');
    assert.equal(await page.locator('.gloss-entry').count(), 80);
    await page.fill('#gloss-q', 'aquifère captif');
    assert.equal(await page.locator('#gloss-more').isVisible(), false);
    await page.evaluate(() => go('careers'));
    const before = await page.locator('.career-card').count();
    await page.click('#career-more');
    assert.ok(await page.locator('.career-card').count() > before);
    await page.evaluate(() => go('biblio'));
    assert.equal(await page.locator('.biblio-cat[open]').count(), 0);
    await page.locator('.biblio-cat summary').first().click();
    assert.ok(await page.locator('.biblio-link').first().isVisible());
  });
});
