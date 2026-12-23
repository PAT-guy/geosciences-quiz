import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const load = (file, name) => vm.runInNewContext(read(file) + `\n;${name}`, { window: {} });
const FILES = [['data/careers.js', 'CAREERS'], ['langues/en/careers.js', 'window.CAREERS_EN']];

test('chaque salaire affiché renvoie à une fiche publique, et aucun autre ne traîne', () => {
  const { refs, jobs } = load('data/salaires.js', 'CAREER_PAY');
  const ids = load(...FILES[0]).map((c) => c.id);
  for (const [key, [org, sheet, amount, note, url]] of Object.entries(refs)) {
    assert.ok(['Onisep', 'Apec', 'CIDJ'].includes(org), key);
    for (const pair of [sheet, amount, note]) assert.equal(pair.filter(Boolean).length, 2, key);
    assert.match(url, /^https:\/\/www\.(onisep|apec|cidj)\.(fr|com)\//, key);
  }
  for (const [id, keys] of Object.entries(jobs)) {
    assert.ok(ids.includes(id), id);
    assert.ok(keys.length && keys.every((k) => refs[k]), id);
  }
  const used = new Set(Object.values(jobs).flat());
  assert.deepEqual(Object.keys(refs).filter((k) => !used.has(k)), [], 'fiche inutilisée');
  for (const [file] of FILES) assert.doesNotMatch(read(file), /"salary"|k€/, file);
});

test('les fiches ne citent plus d’organismes disparus ou renommés', () => {
  const old = /\bCGG\b|\bPGS\b|\bIRSN\b|\bASN\b|(?<!ex-)\bBASOL|\bBASIAS|Safege|Fonroche|(?<!ex-)GRTgaz|(?<!ex-)Golder|EDF Renouvelables|Cofely|DRASS|ENSTA Bretagne/;
  const allowed = /formerly BASIAS, and former BASOL|former BASOL/g;
  for (const [file, name] of FILES)
    for (const c of load(file, name)) assert.doesNotMatch(JSON.stringify(c).replace(allowed, ''), old, `${file} ${c.id}`);
});
