import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const load = (file, name) =>
  vm.runInNewContext(readFileSync(new URL('../' + file, import.meta.url), 'utf8') + `\n;${name}`, { window: {} });

test('chaque fiche anglaise du glossaire traduit une seule fiche française', () => {
  const fr = new Set(load('data/glossary.js', 'GLOSSARY').map((g) => g.t.toLowerCase()));
  const en = load('langues/en/glossary.js', 'window.GLOSSARY_EN');
  const sources = en.map((g) => (g.fr || g.t).toLowerCase());
  for (const s of sources) assert.ok(fr.has(s), `${s} : absent du glossaire français`);
  assert.equal(new Set(sources).size, en.length);
  assert.equal(new Set(en.map((g) => g.t.toLowerCase())).size, en.length);
});
