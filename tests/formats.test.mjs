import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = vm.createContext({ state: { lang: 'fr' } });
for (const file of ['questions', 'formats'])
  vm.runInContext(readFileSync(new URL(`../js/${file}.js`, import.meta.url), 'utf8'), context);
const { parseNumber, isCorrect, shuffleOptions, instantiate, correctText } = context;

test('les notations usuelles d’un nombre sont acceptées', () => {
  for (const [text, value] of [['1,5', 1.5], ['1.5', 1.5], ['11 460', 11460], ['11\u202f460,5', 11460.5], ['1,2e-5', 1.2e-5],
    ['1,2 × 10^-5', 1.2e-5], ['1.2x10-5', 1.2e-5], ['−3', -3], ['1,234.5', 1234.5], ['11,460', 11.46]])
    assert.equal(parseNumber(text), value, text);
  for (const text of ['', 'abc', '1,2,3', '12 m', '10^'])
    assert.ok(Number.isNaN(parseNumber(text)), text);
});

test('la tolérance d’un calcul est relative et une réponse vide est fausse', () => {
  const q = { type: 'num', sol: 200, tol: 0.02 };
  assert.ok(isCorrect(q, '203'));
  assert.ok(!isCorrect(q, '205'));
  for (const empty of ['', ' ', 'abc', null, undefined]) assert.ok(!isCorrect(q, empty));
});

test('les valeurs d’un calcul passent dans l’énoncé et le corrigé', () => {
  const q = instantiate({ uid: 'fr-05-1', type: 'num', unit: 'm', calc: ({ h }) => 40 * h, tpl: ['h = {h} m', 'z = {r} m'] }, { h: 1.5 });
  assert.equal(q.q, 'h = 1,5 m');
  assert.equal(q.e, 'z = 60 m');
  assert.equal(correctText(q), '60 m');
});

test('une remise en ordre ne commence jamais dans le bon ordre', () => {
  const q = { type: 'ordre', items: ['a', 'b', 'c'] };
  for (let i = 0; i < 200; i++) assert.ok(!isCorrect(q, shuffleOptions(q).start));
  assert.ok(isCorrect(q, [0, 1, 2]));
});

test('les propositions liées aux repères d’une figure gardent leur ordre', () => {
  const q = { fixe: true, opts: ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4'], c: 2 };
  assert.deepEqual(shuffleOptions(q).opts, q.opts);
});
