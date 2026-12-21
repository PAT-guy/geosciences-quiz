let examTimerInterval = null;
function startExam() {
  const n = +document.getElementById("exam-n").value;
  const tMin = +document.getElementById("exam-t").value;
  const lvl = +document.getElementById("exam-l").value;
  let pool = [];
  THEMES.forEach((t) => {
    if (lvl === -1) {
      for (let l = 0; l < 5; l++)
        pool.push(
          ...(QDB[t.id]?.[l] || []).map((q) => ({ ...q, _tid: t.id, _lvl: l })),
        );
    } else
      pool.push(
        ...(QDB[t.id]?.[lvl] || []).map((q) => ({
          ...q,
          _tid: t.id,
          _lvl: lvl,
        })),
      );
  });
  const qs = shuf(pool)
    .slice(0, n)
    .map((q) => ({ ...q, tid: q._tid, lvl: q._lvl }));
  state.cur = {
    tid: -1,
    lvl: -1,
    idx: 0,
    qs,
    score: 0,
    mode: "exam",
    done: false,
  };
  go("quiz");
  document.getElementById("q-title").textContent = "📋 Examen Blanc";
  document.getElementById("qlvl-area").style.display = "none";
  document.getElementById("qmode-badge").innerHTML =
    '<div class="mode-badge">Examen blanc</div>';
  document.getElementById("quiz-back-btn").onclick = () => {
    if (confirm("Abandonner l'examen ?")) go("exam");
  };
  document.getElementById("q-area").style.display = "block";
  document.getElementById("res-box").style.display = "none";
  if (tMin > 0) {
    const top = document.getElementById("exam-top");
    top.style.display = "flex";
    state.exam.timeLeft = tMin * 60;
    if (examTimerInterval) clearInterval(examTimerInterval);
    const tickExamTimer = () => {
      const m = Math.floor(state.exam.timeLeft / 60)
        .toString()
        .padStart(2, "0");
      const s = (state.exam.timeLeft % 60).toString().padStart(2, "0");
      const t = document.getElementById("exam-timer");
      t.textContent = `${m}:${s}`;
      if (state.exam.timeLeft <= 60) t.classList.add("timer-warn");
      else t.classList.remove("timer-warn");
      document.getElementById("exam-prog").textContent =
        `Q ${state.cur.idx + 1}/${state.cur.qs.length}`;
    };
    tickExamTimer(); // affiche la durée choisie tout de suite, sans attendre la première seconde du décompte
    examTimerInterval = setInterval(() => {
      state.exam.timeLeft--;
      tickExamTimer();
      if (state.exam.timeLeft <= 0) {
        clearInterval(examTimerInterval);
        showResults();
      }
    }, 1000);
  } else {
    document.getElementById("exam-top").style.display = "none";
  }
  renderQ();
}
