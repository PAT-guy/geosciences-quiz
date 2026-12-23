import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/revision.js', import.meta.url), 'utf8');
function load(state = { errors: [], sm2: {} }, question) {
  const bank = { 0: { 0: question ? [question] : [] } };
  const context = vm.createContext({ state, QDB: bank, QDB_EN: {}, window: {}, btoa, packReady: () => true });
  vm.runInContext(source, context);
  return context;
}

test('les notes font varier le facteur et l’intervalle dans le bon sens', () => {
  const { nextSM2 } = load();
  const card = { ef: 2, interval: 6, reps: 2 };
  const [again, hard, good, easy] = [1, 3, 4, 5].map((g) => nextSM2(card, g, 0));
  assert.equal(again.interval, 1);
  assert.equal(again.reps, 0);
  assert.ok(again.ef < hard.ef && hard.ef < card.ef && card.ef < good.ef && good.ef < easy.ef);
  assert.ok(hard.interval < good.interval && good.interval <= easy.interval);
  assert.equal(good.due, good.interval * 86400000);
  assert.deepEqual(card, { ef: 2, interval: 6, reps: 2 });
});
test('une question ratée retrouve son facteur initial, sans le dépasser', () => {
  const { nextSM2 } = load();
  let card = nextSM2(undefined, 1, 0);
  assert.ok(card.ef < 2.5);
  for (let i = 0; i < 20; i++) card = nextSM2(card, 4, 0);
  assert.equal(card.ef, 2.5);
});
test('l’historique des erreurs survit à la réécriture des propositions', () => {
  const question = { uid: 'fr-00-001', q: 'Q ?', opts: ['Bonne', 'Nouveau', 'C', 'D'], c: 0, e: 'E' };
  const error = (opts, wrong) => ({ uid: 'fr-00-001', q: 'Q ?', opts, c: 1, wrong });
  const restore = (saved) => {
    const state = { errors: [saved], sm2: {} };
    load(state, question).restoreQuestionHistory();
    return state.errors;
  };
  const [kept] = restore(error(['Ancien', 'Bonne (détail).', 'C', 'D'], 0));
  assert.equal(kept.wrongText, 'Ancien');
  assert.equal(kept.c, 0);
  assert.equal(restore(error(['D.', 'Bonne.', 'C', 'X'], 0))[0].wrong, 3);
  assert.equal(restore(error(['Bonne.', 'Autre', 'C', 'D'], 0)).length, 0);
  // Bonne réponse et distracteur reformulés : la question reste à revoir.
  const [reworded] = restore(error(['Ancien', 'Bonne, ancienne version', 'C', 'D'], 0));
  assert.equal(reworded.wrong, -1);
  assert.equal(reworded.opts[reworded.c], 'Bonne');
});
test('une réussite avant l’échéance ne change pas le calendrier, une erreur si', () => {
  const card = (due) => ({ ef: 2, interval: 6, reps: 2, due });
  const answer = (due, correct) => {
    const state = { errors: [], sm2: { u: card(due) } };
    load(state).updateSM2({ uid: 'u' }, correct);
    return state.sm2.u;
  };
  const later = Date.now() + 86400000;
  assert.deepEqual(answer(later, true), card(later));
  assert.equal(answer(later, false).interval, 1);
  assert.ok(answer(Date.now() - 1000, true).interval > 6);
});
