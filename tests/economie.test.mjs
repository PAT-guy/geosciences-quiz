import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const load = (files, name) => vm.runInNewContext(files.map(read).join('\n') + `\n;${name}`, { state: { lang: 'fr' } });

test('chaque chiffre économique a ses deux langues et une source connue', () => {
  const eco = load(['data/economy.js'], 'ECONOMY');
  const lists = [eco.figures, eco.pay, ...eco.sectors.map((s) => s.figures)];
  const used = new Set();
  for (const [value, label, source] of lists.flat()) {
    assert.equal(value.length, 2);
    assert.equal(label.length, 2);
    assert.match(eco.sources[source]?.[1] ?? '', /^https:\/\//, `source inconnue : ${source}`);
    used.add(source);
  }
  assert.deepEqual(Object.keys(eco.sources).filter((s) => !used.has(s)), [], 'source inutilisée');
});

test('les simulateurs retrouvent des résultats calculés à la main', () => {
  const calc = load(['js/economie.js'], 'ECO_CALC');
  assert.equal(calc.npv({ invest: 100, flow: 50, years: 3, delay: 0, rate: 0 }), 50);
  assert.ok(Math.abs(calc.npv({ invest: 100, flow: 121, years: 1, delay: 1, rate: 10 })) < 1e-9);
  assert.equal(calc.emv({ chance: 25, gain: 400, well: 60 }), 40);
  assert.equal(calc.cutoff({ cost: 20, price: 5000, recovery: 80 }), 0.5);
});

test('chaque jeu a son image, et les filières citent des jeux existants', () => {
  const games = load(['data/jeux.js'], 'GAMES');
  for (const game of games) assert.ok(existsSync(new URL(`../images/jeu-${game.id}.jpg`, import.meta.url)));
  for (const s of load(['data/economy.js'], 'ECONOMY').sectors)
    if (s.game) assert.ok(games.some((g) => g.id === s.game));
});
