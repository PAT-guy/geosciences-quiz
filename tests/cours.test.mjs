import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

function load(file, name) {
  const context = vm.createContext({});
  context.window = context;
  vm.runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), context);
  return context[name];
}

test('chaque section des cours français a sa traduction anglaise à la même place', () => {
  const english = load('langues/en/courses.js', 'COURSES_EN');
  for (const course of load('data/courses.js', 'COURSES')) {
    const other = english.find((c) => c.id === course.id);
    assert.ok(other, course.id);
    course.modules.forEach((module, i) => module.sections.forEach((section, j) => {
      const place = `${course.id} ${i}.${j}`;
      const translated = other.modules[i]?.sections[j];
      assert.ok(translated, `${place} : section absente`);
      assert.notEqual(translated.content, section.content, `${place} : texte non traduit`);
      assert.equal(translated.quiz.map((q) => q.c).join(), section.quiz.map((q) => q.c).join(), `${place} : bonnes réponses`);
      translated.quiz.forEach((q) => assert.equal(new Set(q.opts).size, 4, `${place} : propositions`));
    }));
  }
});
