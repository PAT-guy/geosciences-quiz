function getFicheContent(tid, lvl) {
  tid = +tid;
  lvl = lvl === undefined || lvl === null || lvl === "" ? 0 : +lvl;
  if (FICHES_V2[tid] && FICHES_V2[tid][lvl]) return FICHES_V2[tid][lvl];
  if (FICHES_V2[tid]) {
    for (let d = 1; d < 5; d++) {
      if (FICHES_V2[tid][lvl - d]) return FICHES_V2[tid][lvl - d];
      if (FICHES_V2[tid][lvl + d]) return FICHES_V2[tid][lvl + d];
    }
  }
  if (typeof FICHES !== "undefined" && FICHES[String(tid)])
    return FICHES[String(tid)];
  return state.lang === "en"
    ? `<p style="color:var(--muted);font-style:italic">Course sheet coming soon for this theme and level. In the meantime, practice with the quiz!</p>`
    : `<p style="color:var(--muted);font-style:italic">Fiche de cours disponible prochainement pour ce thème et ce niveau. En attendant, pratiquez avec le quiz !</p>`;
}
function makeFlashCards(tid, lvl) {
  const qs = getQ(tid, lvl, 20);
  return qs.map((q) => ({
    front: q.q,
    back: `<strong>Bonne réponse :</strong> ${q.opts[q.c]}<br><br>${q.e || ""}`,
  }));
}
