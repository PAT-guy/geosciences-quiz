function shuf(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function shuffleOptions(question) {
  if (question.type) return prepareExercise(question);
  // Les propositions qui renvoient à des repères de la figure restent en ordre.
  if (question.fixe) return question;
  const correct = question.c ?? question.correct;
  const order = shuf(question.opts.map((_, index) => index));
  return {
    ...question,
    opts: order.map(index => question.opts[index]),
    c: order.indexOf(correct),
  };
}

function getQ(tid, lvl, n = 10) {
  const pool = QDB[tid] && QDB[tid][lvl] ? QDB[tid][lvl] : [];
  if (!pool.length) {
    for (let l = 0; l < 5; l++) {
      if (QDB[tid] && QDB[tid][l] && QDB[tid][l].length)
        return shuf(QDB[tid][l]).slice(0, n);
    }
    return [];
  }
  return shuf(pool).slice(0, Math.min(n, pool.length));
}
