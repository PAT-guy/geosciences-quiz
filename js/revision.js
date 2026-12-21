function addError(q, wrong, tid, lvl) {
  const e = {
    q: q.q,
    opts: q.opts,
    c: q.c !== undefined ? q.c : q.correct,
    e: q.e || q.expl || "",
    wrong,
    tid,
    lvl,
    ts: Date.now(),
  };
  state.errors.unshift(e);
  if (state.errors.length > 30) state.errors = state.errors.slice(0, 30);
}
function buildErrors() {
  const el = document.getElementById("err-list");
  const em = document.getElementById("err-empty");
  const eb = document.getElementById("err-btns");
  if (!state.errors.length) {
    el.innerHTML = "";
    em.style.display = "block";
    eb.style.display = "none";
    return;
  }
  em.style.display = "none";
  eb.style.display = "flex";
  el.innerHTML = state.errors
    .map(
      (e, i) => `
<div class="err-item">
<div class="ei-q">
<strong>${THEMES[e.tid]?.icon || ""} ${THEMES[e.tid]?.name || "Thème " + e.tid}</strong><br>
${e.q}<br>
<span style="color:var(--wrong);font-size:.72rem">✗ Votre réponse : ${e.opts[e.wrong] || "?"}</span><br>
<span style="color:var(--correct);font-size:.72rem">✓ Bonne réponse : ${e.opts[e.c] || "?"}</span>
${e.e ? `<br><span style="font-size:.71rem;color:var(--muted);font-style:italic">${e.e}</span>` : ""}
</div>
<div class="ei-meta">${LEVELS[e.lvl]?.name || "?"}<br><span style="font-size:.58rem">${new Date(e.ts).toLocaleDateString("fr-FR")}</span></div>
</div>`,
    )
    .join("");
}
function startErrorQuiz() {
  if (!state.errors.length) {
    alert("Aucune erreur enregistrée !");
    return;
  }
  const qs = shuf(state.errors)
    .slice(0, 15)
    .map((e) => ({
      q: e.q,
      opts: e.opts,
      c: e.c,
      e: e.e,
      tid: e.tid,
      lvl: e.lvl,
    }));
  startQuizWith(qs, "errors", "📜 Révision des erreurs", "Révision erreurs");
}
function clearErrors() {
  if (confirm("Effacer tout l'historique des erreurs ?")) {
    state.errors = [];
    save();
    buildErrors();
  }
}
function qId(q) {
  return btoa(encodeURIComponent(q.q || "")).slice(0, 20);
}
function updateSM2(q, correct) {
  const id = qId(q);
  const e = state.sm2[id] || { ef: 2.5, interval: 1, reps: 0, due: Date.now() };
  const grade = correct ? 4 : 1;
  e.ef = Math.max(
    1.3,
    e.ef + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)),
  );
  if (grade < 3) {
    e.interval = 1;
    e.reps = 0;
  } else {
    e.reps = (e.reps || 0) + 1;
    e.interval =
      e.reps === 1 ? 1 : e.reps === 2 ? 6 : Math.round(e.interval * e.ef);
  }
  e.due = Date.now() + e.interval * 86400000;
  state.sm2[id] = e;
}
function buildSM2() {
  const now = Date.now();
  const duePairs = Object.entries(state.sm2).filter(([, e]) => e.due <= now);
  const sm2El = document.getElementById("sm2-list");
  const emEl = document.getElementById("sm2-empty");
  const btnEl = document.getElementById("sm2-btn");
  if (!duePairs.length) {
    sm2El.innerHTML = "";
    emEl.style.display = "block";
    btnEl.style.display = "none";
    return;
  }
  emEl.style.display = "none";
  btnEl.style.display = "block";
  sm2El.innerHTML =
    `<div style="font-size:.8rem;color:var(--muted);margin-bottom:8px">${duePairs.length} question${duePairs.length > 1 ? "s" : ""} à réviser aujourd'hui :</div>` +
    duePairs
      .slice(0, 10)
      .map(
        ([id, e]) => `
<div class="sm2-item">
<div class="sm2-q">${decodeURIComponent(
          atob(
            id +
              Array(20 - id.length + 1)
                .join("=")
                .slice(0, (4 - (id.length % 4)) % 4),
          ),
        )}</div>
<span class="sm2-badge sm2-due">À réviser</span>
</div>`,
      )
      .join("");
}
function startSM2Quiz() {
  const now = Date.now();
  const dueIds = Object.entries(state.sm2)
    .filter(([, e]) => e.due <= now)
    .map(([id]) => id);
  let qs = [];
  THEMES.forEach((t) => {
    for (let l = 0; l < 5; l++) {
      (QDB[t.id]?.[l] || []).forEach((q) => {
        if (dueIds.includes(qId(q))) qs.push({ ...q, tid: t.id, lvl: l });
      });
    }
  });
  if (!qs.length) qs = getQ(0, 0, 5).map((q) => ({ ...q, tid: 0, lvl: 0 }));
  startQuizWith(shuf(qs).slice(0, 15), "sm2", "🔄 Répétition Espacée", "SM-2");
}
