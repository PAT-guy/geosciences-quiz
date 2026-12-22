import test from 'node:test';
import assert from 'node:assert/strict';
import { answerCues, validateBanks, exerciseErrors } from '../scripts/check.mjs';

function fixture() {
  return Object.fromEntries(['fr', 'en'].map((lang) => [lang, { 0: { 0: [{
    uid: `${lang}-00-001`, q: 'Une question ?', opts: ['A', 'B', 'C', 'D'], c: 0, e: 'Une explication.',
  }] } }]));
}
const check = (banks) => validateBanks(banks, [0], [0]);

test('accepte une banque valide sans imposer des effectifs bilingues égaux', () => {
  const banks = fixture();
  banks.fr[0][0].push({ ...banks.fr[0][0][0], uid: 'fr-00-002', q: 'Une autre question ?' });
  const { errors, counts } = check(banks);
  assert.deepEqual({ errors, counts }, { errors: [], counts: { fr: 2, en: 1 } });
});
test('détecte les identifiants dupliqués et incohérents', () => {
  const banks = fixture();
  banks.en[0][0][0].uid = 'fr-00-001';
  const errors = check(banks).errors.join('\n');
  assert.match(errors, /dupliqué/);
  assert.match(errors, /incohérent/);
});
test('détecte un choix manquant, vide ou dupliqué malgré la casse et les espaces', () => {
  for (const opts of [['A', 'B', 'C'], ['A', 'B', 'C', ' '], [' A ', 'a', 'C', 'D']]) {
    const banks = fixture(); banks.fr[0][0][0].opts = opts;
    assert.ok(check(banks).errors.some((e) => /propositions/.test(e)));
  }
});
test('rejette un indice absent, négatif, hors limites ou de mauvais type', () => {
  for (const c of [undefined, -1, 4, 1.5, '1', true]) {
    const banks = fixture(); banks.fr[0][0][0].c = c;
    assert.ok(check(banks).errors.some((e) => /indice correct/.test(e)));
  }
});
test('détecte les énoncés et explications absents', () => {
  const banks = fixture(); banks.fr[0][0][0].q = ' '; delete banks.en[0][0][0].e;
  assert.equal(check(banks).errors.length, 2);
});
test('détecte une banque, un thème, un niveau absent ou une question invalide', () => {
  for (const mutate of [
    (b) => delete b.en, (b) => delete b.fr[0], (b) => delete b.fr[0][0],
    (b) => { b.fr[0][0] = []; }, (b) => { b.fr[0][0][0] = null; },
    (b) => { b.fr[99] = {}; }, (b) => { b.fr[0][99] = []; },
  ]) {
    const banks = fixture(); mutate(banks); assert.ok(check(banks).errors.length);
  }
});
test('détecte un énoncé répété dans une même langue', () => {
  const banks = fixture();
  banks.fr[0][0].push({ ...banks.fr[0][0][0], uid: 'fr-00-002' });
  assert.match(check(banks).errors.join(), /identique à fr-00-001/);
});
test('détecte une ponctuation ou des mots absolus qui trahissent la réponse', () => {
  for (const opts of [
    ['A.', 'B', 'C', 'D'], ['A', 'B.', 'C.', 'D.'],
    ['A', 'Uniquement B', 'Jamais C', 'Sans aucun D'],
  ]) {
    const banks = fixture(); banks.fr[0][0][0].opts = opts;
    assert.equal(check(banks).errors.length, 1);
  }
});
test('mesure les indices de longueur et de parenthèses', () => {
  const cues = answerCues({ opts: ['Une réponse bien plus longue (détail)', 'B', 'C', 'D'], c: 0 }, 'fr');
  assert.equal(cues.longueur, 1);
  assert.equal(cues.parenthèses, 1);
});

test('un exercice sans formule, sans variable ou avec des doublons est refusé', () => {
  const num = { type: 'num', unit: 'm', jeux: [{ a: 2 }], calc: ({ a }) => a * 3, tpl: ['{a} m ?', '{r}'] };
  assert.deepEqual(exerciseErrors(num), []);
  assert.match(exerciseErrors({ ...num, tpl: ['{b} m ?', '{r}'] })[0], /variable non définie/);
  assert.match(exerciseErrors({ ...num, calc: () => NaN })[0], /résultat inutilisable/);
  assert.match(exerciseErrors({ type: 'ordre', items: ['a', 'b', 'a'] })[0], /distincts/);
  assert.match(exerciseErrors({ type: 'assoc', pairs: [['a', '1'], ['b', '2'], ['c', '1']] })[0], /paires/);
});
