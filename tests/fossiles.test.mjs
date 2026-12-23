import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const load = (file, name) =>
  vm.runInNewContext(readFileSync(new URL('../' + file, import.meta.url), 'utf8') + `\n;${name}`, { window: {} });

test('les fossiles sont uniques, accentués et dans le même ordre dans les deux langues', () => {
  const fr = load('data/fossils.js', 'FOSSILS');
  const en = load('langues/en/fossils.js', 'window.FOSSILS_EN');
  assert.equal(fr.length, en.length);
  for (const list of [fr, en]) assert.equal(new Set(list.map((f) => f.n)).size, list.length, 'fossile en double');
  fr.forEach((f, i) => assert.deepEqual([...f.traits, f.img], [...en[i].traits, en[i].img], `${f.n} / ${en[i].n}`));
  const bare = /\b(Devonien|Cretace|Mesozoique|Paleozoique|Eocene|Trias-Actuel|tres|a coquille|vertebres|mammiferes)\b/;
  for (const f of fr) assert.doesNotMatch(JSON.stringify([f.n, f.peri, f.zone, f.desc]), bare, f.n);
});
