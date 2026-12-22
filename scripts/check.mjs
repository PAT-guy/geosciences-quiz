import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nonempty = (value) => typeof value === 'string' && value.trim().length > 0;

const absolute = {
  fr: /(?<!\p{L})(uniquement|seule?s?|seulement|exclusivement|toujours|jamais|aucune?|totalement|entièrement|directement)(?!\p{L})/iu,
  en: /\b(only|solely|exclusively|always|never|no|none|any|entirely|completely|totally|directly|alone)\b/i,
};
// Indices de forme encore présents dans la banque. Ces plafonds ne doivent que
// baisser : les réduire après chaque lot de réécriture.
export const CUE_LIMITS = {
  fr: { absolus: 1126, parenthèses: 31, longueur: 206 },
  en: { absolus: 1173, parenthèses: 29, longueur: 247 },
};

// Repère ce qui permet de deviner la bonne réponse sans connaître le sujet.
export function answerCues(question, language) {
  const { opts, c } = question;
  const alone = (test) => {
    const flags = opts.map(test);
    return flags.every((flag, i) => i === c || flag !== flags[c]);
  };
  const others = opts.filter((_, i) => i !== c);
  const longest = Math.max(...others.map((o) => o.length));
  return {
    point: alone((o) => /[.;:]\s*$/.test(o)),
    troisAbsolus: !absolute[language].test(opts[c]) && others.every((o) => absolute[language].test(o)),
    absolus: others.filter((o) => absolute[language].test(o)).length,
    parenthèses: alone((o) => o.includes('(')) ? 1 : 0,
    longueur: opts[c].length > longest * 1.15 && opts[c].length - longest > 5 ? 1 : 0,
  };
}

export function validateBanks(banks, themeIds, levelIds) {
  const errors = [];
  const seen = new Set();
  const counts = {};
  const cues = {};
  for (const language of ['fr', 'en']) {
    const bank = banks[language];
    counts[language] = 0;
    cues[language] = { absolus: 0, parenthèses: 0, longueur: 0 };
    const stems = new Map();
    if (!bank || typeof bank !== 'object' || Array.isArray(bank)) {
      errors.push(`${language}: banque absente ou invalide`);
      continue;
    }
    for (const key of Object.keys(bank)) {
      if (!themeIds.includes(Number(key))) errors.push(`${language}: thème inconnu ${key}`);
    }
    for (const tid of themeIds) {
      const levels = bank[tid];
      if (!levels || typeof levels !== 'object' || Array.isArray(levels)) {
        errors.push(`${language}/${tid}: thème absent ou invalide`);
        continue;
      }
      for (const key of Object.keys(levels)) {
        if (!levelIds.includes(Number(key))) errors.push(`${language}/${tid}: niveau inconnu ${key}`);
      }
      for (const lvl of levelIds) {
        const questions = levels[lvl];
        if (!Array.isArray(questions) || !questions.length) {
          errors.push(`${language}/${tid}/${lvl}: liste absente ou vide`);
          continue;
        }
        questions.forEach((q, index) => {
          const location = `${language}/${tid}/${lvl}/${index}`;
          counts[language]++;
          if (!q || typeof q !== 'object' || Array.isArray(q)) {
            errors.push(`${location}: question invalide`);
            return;
          }
          const label = `${location} (${q.uid ?? 'sans uid'})`;
          if (!nonempty(q.uid) || !new RegExp(`^${language}-${String(tid).padStart(2, '0')}-[0-9]{3,}$`).test(q.uid)) {
            errors.push(`${label}: identifiant absent ou incohérent avec la langue/le thème`);
          }
          if (seen.has(q.uid)) errors.push(`${label}: identifiant dupliqué`);
          seen.add(q.uid);
          if (!nonempty(q.q)) errors.push(`${label}: énoncé absent`);
          if (!nonempty(q.e)) errors.push(`${label}: explication absente`);
          if (!Array.isArray(q.opts) || q.opts.length !== 4 || !q.opts.every(nonempty)) {
            errors.push(`${label}: quatre propositions non vides requises`);
          } else {
            const normalized = q.opts.map((s) => s.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLocaleLowerCase('fr'));
            if (new Set(normalized).size !== 4) errors.push(`${label}: propositions dupliquées`);
          }
          if (!Number.isInteger(q.c) || q.c < 0 || q.c > 3) errors.push(`${label}: indice correct invalide (0 à 3)`);
          else if (Array.isArray(q.opts) && q.opts.length === 4 && q.opts.every(nonempty)) {
            const found = answerCues(q, language);
            if (found.point) errors.push(`${label}: la ponctuation finale trahit la bonne réponse`);
            if (found.troisAbsolus) errors.push(`${label}: les trois distracteurs contiennent un mot absolu`);
            for (const cue of Object.keys(cues[language])) cues[language][cue] += found[cue];
          }
          if (nonempty(q.q)) {
            const stem = q.q.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLowerCase();
            if (stems.has(stem)) errors.push(`${label}: énoncé identique à ${stems.get(stem)}`);
            else stems.set(stem, q.uid);
          }
        });
      }
    }
  }
  return { errors, counts, cues };
}

export function checkProject() {
  const read = (file) => readFileSync(path.join(root, file), 'utf8');
  const html = read('index.html');
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/gi)].map((m) => m[1]);
  if (new Set(scripts).size !== scripts.length) throw Error('Script chargé plusieurs fois dans index.html');
  for (const file of [...scripts, 'sw.js', 'assets.js']) new vm.Script(read(file), { filename: file });
  const themes = vm.createContext({});
  vm.runInContext(read('data/themes.js'), themes, { timeout: 1000 });
  const themeIds = Array.from(themes.THEMES, (t) => t.id);
  if (!themeIds.length || new Set(themeIds).size !== themeIds.length) throw Error('Identifiants de thèmes invalides');
  const guideFile = 'data/pratique.js';
  if (!scripts.includes(guideFile)) throw Error('Guide pratique non chargé');
  const guides = vm.runInNewContext(read(guideFile) + '\nPRACTICAL_GUIDES', {}, { timeout: 1000 });
  const equipment = vm.runInNewContext(read(guideFile) + '\nEQUIPMENT_DETAILS', {}, { timeout: 1000 });
  for (const id of themeIds) {
    for (const lang of ['fr', 'en']) {
      const details = equipment[id]?.[lang];
      if (!Array.isArray(details) || details.length !== 4 ||
          !Array.from(details).every(pair => Array.isArray(pair) && pair.length === 2 && Array.from(pair).every(nonempty))) {
        throw Error(`Complément matériel incomplet pour le thème ${id} en ${lang}`);
      }
      const fields = guides[id]?.[lang];
      if (!Array.isArray(fields) || fields.length !== 5 || !Array.from(fields).every(nonempty)) {
        throw Error(`Guide pratique incomplet pour le thème ${id} en ${lang}`);
      }
    }
  }
  const levelIds = Array.from(themes.LEVELS, (_, i) => i);
  const files = readdirSync(path.join(root, 'data/questions')).filter((f) => f.endsWith('.js')).sort();
  if (!files.length) throw Error('Aucun fichier de questions');
  if (scripts.indexOf('data/themes.js') < 0) throw Error('data/themes.js non chargé');
  const banks = { fr: {}, en: {} };
  for (const file of files) {
    const source = `data/questions/${file}`;
    if (!scripts.includes(source)) throw Error(`${source}: non chargé dans index.html`);
    if (scripts.indexOf(source) < scripts.indexOf('data/themes.js')) throw Error(`${source}: chargé avant les thèmes`);
    const context = vm.createContext({ QDB: {}, QDB_EN: {} });
    vm.runInContext(read(source), context, { filename: source, timeout: 1000 });
    for (const [language, bank] of [['fr', context.QDB], ['en', context.QDB_EN]]) {
      for (const [tid, levels] of Object.entries(bank)) {
        if (Object.hasOwn(banks[language], tid)) throw Error(`${source}: thème ${language}/${tid} défini dans plusieurs fichiers`);
        banks[language][tid] = levels;
      }
    }
  }
  const result = validateBanks(banks, themeIds, levelIds);
  for (const [language, limits] of Object.entries(CUE_LIMITS)) {
    for (const [cue, limit] of Object.entries(limits)) {
      const count = result.cues[language][cue];
      if (count > limit) result.errors.push(`${language}: indice de forme « ${cue} » en hausse (${count}, plafond ${limit})`);
    }
  }
  if (result.errors.length) throw Error(result.errors.join('\n'));
  const standalone = read('dist/geosciences-quiz.html');
  if (/<script\b[^>]*\bsrc\s*=/i.test(standalone) || /<link\b[^>]*\brel="stylesheet"/i.test(standalone)) {
    throw Error('La version autonome dépend encore de scripts ou feuilles de style externes');
  }
  for (const [index, match] of [...standalone.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].entries()) {
    new vm.Script(match[1], { filename: `autonome-script-${index}` });
  }
  console.log(`Contrôles réussis : ${result.counts.fr} FR + ${result.counts.en} EN ; syntaxe JavaScript et version autonome valides.`);
  console.log('Indices de forme restants :', JSON.stringify(result.cues));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { checkProject(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
