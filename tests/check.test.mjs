import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBanks } from '../scripts/check.mjs';

function fixture() {
  return Object.fromEntries(['fr', 'en'].map((lang) => [lang, { 0: { 0: [{
    uid: `${lang}-00-001`, q: 'Une question ?', opts: ['A', 'B', 'C', 'D'], c: 0, e: 'Une explication.',
  }] } }]));
}
const check = (banks) => validateBanks(banks, [0], [0]);

test('accepte une banque valide sans imposer des effectifs bilingues égaux', () => {
  const banks = fixture();
  banks.fr[0][0].push({ ...banks.fr[0][0][0], uid: 'fr-00-002' });
  assert.deepEqual(check(banks), { errors: [], counts: { fr: 2, en: 1 } });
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
