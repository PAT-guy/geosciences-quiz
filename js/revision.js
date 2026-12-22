function addError(q, wrong, tid, lvl) {
  const e = {
    uid: q.uid,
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
<span style="color:var(--wrong);font-size:.72rem">✗ Votre réponse : ${e.opts[e.wrong] || e.wrongText || "?"}</span><br>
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
      uid: e.uid,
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
function questionList(bank) {
  return Object.entries(bank).flatMap(([tid, levels]) =>
    Object.entries(levels).flatMap(([lvl, questions]) =>
      questions.map((q) => ({ ...q, tid: Number(tid), lvl: Number(lvl) })),
    ),
  );
}

// Compare deux propositions sans tenir compte de la ponctuation finale ni des
// précisions entre parenthèses, que les révisions de la banque peuvent retirer.
function sameOption(a, b) {
  const plain = (s) =>
    String(s ?? "").replace(/ \([^()]*\)/g, "").replace(/[\s.]+$/, "").trim();
  return plain(a) === plain(b);
}

function restoreQuestionHistory() {
  const questions = [
    ...questionList(window.QDB_FR || QDB),
    ...questionList(QDB_EN),
  ];
  for (const error of state.errors) {
    if (error.uid) continue;
    const match = questions.find(
      (q) => q.q === error.q && q.opts.every((o, i) => o === error.opts?.[i]),
    );
    if (match)
      Object.assign(error, { uid: match.uid, tid: match.tid, lvl: match.lvl });
  }
  // Actualiser les anciens corrigés sans déduire une réponse depuis un index
  // sauvegardé : les choix peuvent avoir été mélangés ou reformulés.
  const byUid = new Map(questions.map((q) => [q.uid, q]));
  state.errors = state.errors.flatMap((error) => {
    const current = byUid.get(error.uid);
    if (!current) return [error];
    const chosen = error.wrongText ?? error.opts?.[error.wrong];
    if (!chosen) return [];
    const wrong = current.opts.findIndex((o) => sameOption(o, chosen));
    // Une réponse devenue correcte ne doit plus alimenter la révision.
    if (wrong === current.c) return [];
    if (wrong >= 0) return [{ ...error, ...current, wrong, wrongText: chosen }];
    // Distracteur réécrit : garder l'erreur si la bonne réponse n'a pas changé.
    if (!sameOption(current.opts[current.c], error.opts[error.c])) return [];
    return [{ ...error, ...current, wrong: -1, wrongText: chosen }];
  });
  // Les anciennes clés tronquées peuvent désigner plusieurs questions.
  // Garder leur échéance, sans attribuer une réussite à la mauvaise question.
  const groups = new Map();
  for (const q of questions) {
    const legacy = btoa(encodeURIComponent(q.q)).slice(0, 20);
    if (!state.sm2[legacy]) continue;
    if (!groups.has(legacy)) groups.set(legacy, []);
    groups.get(legacy).push(q.uid);
  }
  for (const [key, ids] of groups) {
    const old = state.sm2[key];
    for (const id of ids)
      state.sm2[id] ??=
        ids.length === 1
          ? old
          : { ef: 2.5, interval: 1, reps: 0, due: old.due };
    delete state.sm2[key];
  }
}

function dueQuestions() {
  const now = Date.now();
  return questionList(QDB)
    .filter((q) => state.sm2[q.uid]?.due <= now)
    .sort((a, b) => state.sm2[a.uid].due - state.sm2[b.uid].due);
}
// Notes SM-2 : 1 = erreur, 3 = difficile, 4 = bien, 5 = facile.
function nextSM2(previous, grade, now = Date.now()) {
  const e = { ef: 2.5, interval: 1, reps: 0, ...previous };
  e.ef = Math.max(
    1.3,
    e.ef + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)),
  );
  // Dans SM-2 strict, la note 4 laisse le facteur inchangé : une question ratée
  // resterait pénalisée à vie. « Bien » la ramène donc peu à peu vers 2,5.
  if (grade === 4 && e.ef < 2.5) e.ef = Math.min(2.5, e.ef + 0.05);
  if (grade < 3) {
    e.interval = 1;
    e.reps = 0;
  } else {
    e.reps = (e.reps || 0) + 1;
    e.interval =
      e.reps === 1 ? 1 : e.reps === 2 ? 6 : Math.round(e.interval * e.ef);
  }
  e.due = now + e.interval * 86400000;
  return e;
}
function updateSM2(q, correct) {
  if (q.uid) state.sm2[q.uid] = nextSM2(state.sm2[q.uid], correct ? 4 : 1);
}
// Après une bonne réponse en répétition espacée, l'utilisateur peut préciser
// l'effort fourni. Le calcul repart toujours de l'état précédant la réponse.
function renderSM2Rating(q, previous) {
  const en = state.lang === "en";
  const group = document.createElement("div");
  group.className = "sm2-rating";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", en ? "How hard was it?" : "Quel effort ?");
  const choices = [
    [3, en ? "Hard" : "Difficile"],
    [4, en ? "Good" : "Bien"],
    [5, en ? "Easy" : "Facile"],
  ];
  for (const [grade, label] of choices) {
    const days = nextSM2(previous, grade).interval;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${label} · ${days}\u00a0${en ? "d" : "j"}`;
    button.setAttribute("aria-pressed", String(grade === 4));
    button.onclick = () => {
      state.sm2[q.uid] = nextSM2(previous, grade);
      save();
      for (const b of group.children)
        b.setAttribute("aria-pressed", String(b === button));
    };
    group.append(button);
  }
  document.getElementById("expl").append(group);
}
function buildSM2() {
  const questions = dueQuestions();
  const list = document.getElementById("sm2-list");
  list.replaceChildren();
  document.getElementById("sm2-empty").style.display = questions.length
    ? "none"
    : "block";
  document.getElementById("sm2-btn").style.display = questions.length
    ? "block"
    : "none";
  if (!questions.length) return;
  list.textContent =
    state.lang === "en"
      ? questions.length + " due today"
      : questions.length + " à réviser aujourd’hui";
  for (const q of questions.slice(0, 15)) {
    const item = document.createElement("div");
    item.className = "sm2-item";
    item.textContent = q.q;
    list.append(item);
  }
}
function startSM2Quiz() {
  const qs = dueQuestions().slice(0, 15);
  if (!qs.length) return buildSM2();
  startQuizWith(qs, "sm2", "🔄 Répétition Espacée", "SM-2");
}
