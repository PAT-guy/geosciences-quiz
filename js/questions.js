function shuf(a) {
  return [...a].sort(() => Math.random() - 0.5);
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
