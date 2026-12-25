// Une question figure une seule fois dans l'historique : la rater de nouveau la
// remet en tête et augmente son compteur.
function addError(q, wrong, tid, lvl) {
  const same = (e) => (q.uid ? e.uid === q.uid : e.q === q.q);
  const previous = state.errors.find(same);
  state.errors = state.errors.filter((e) => !same(e));
  state.errors.unshift({
    ...q,
    c: q.c ?? q.correct,
    e: q.e || q.expl || "",
    wrong: q.type ? -1 : wrong,
    wrongText: answerText(q, wrong),
    tid,
    lvl,
    ts: Date.now(),
    n: (previous?.n || (previous ? 1 : 0)) + 1,
  });
}
function removeError(q) {
  state.errors = state.errors.filter((e) =>
    q.uid ? e.uid !== q.uid : e.q !== q.q,
  );
}
// L'énoncé, les propositions et l'explication se retrouvent dans la banque grâce
// à l'uid. Ne pas les enregistrer permet un historique sans limite de nombre.
function compactError(error) {
  if (!error.uid || error.orphan) return error;
  // vals : valeurs tirées pour un calcul, sans lesquelles l'énoncé changerait.
  const { uid, tid, lvl, ts, n, vals } = error;
  const wrongText = error.wrongText ?? error.opts?.[error.wrong];
  return { uid, wrongText, tid, lvl, ts, n, vals };
}
// Un calcul raté contient un texte saisi par l'utilisateur ou lu dans un import.
function escapeText(text) {
  return String(text).replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);
}
function savedErrors() {
  return [...state.errors, ...(state.waitingErrors || [])].map(compactError);
}
const ERRORS_PAGE = 50;
function buildErrors(limit = ERRORS_PAGE) {
  const el = document.getElementById("err-list");
  const em = document.getElementById("err-empty");
  const eb = document.getElementById("err-btns");
  const en = state.lang === "en";
  const waiting = state.waitingErrors?.length;
  if (!state.errors.length && waiting) {
    em.style.display = "none";
    eb.style.display = "none";
    withPack("en", el, () => {
      restoreQuestionHistory();
      buildErrors();
    });
    return;
  }
  if (!state.errors.length) {
    el.innerHTML = "";
    em.style.display = "block";
    eb.style.display = "none";
    return;
  }
  em.style.display = "none";
  eb.style.display = "flex";
  el.innerHTML = state.errors
    .slice(0, limit)
    .map(
      (e) => `
<div class="err-item">
<div class="ei-q">
<strong>${THEMES[e.tid] ? svgIcon(THEMES[e.tid].icon) : ""} ${THEMES[e.tid]?.name || (en ? "Topic " : "Thème ") + e.tid}</strong><br>
${questionHTML(e)}<br>
<span style="color:var(--wrong);font-size:.8rem">✗ ${en ? "Your answer: " : "Votre réponse : "}${escapeText(e.wrongText || e.opts?.[e.wrong] || "?")}</span><br>
<span style="color:var(--correct);font-size:.8rem">✓ ${en ? "Correct answer: " : "Bonne réponse : "}${correctText(e)}</span>
${e.e ? `<br><span style="font-size:.8rem;color:var(--muted);font-style:italic">${e.e}</span>` : ""}
</div>
<div class="ei-meta">${LEVELS[e.lvl]?.name || "?"}<br><span style="font-size:.75rem">${new Date(e.ts).toLocaleDateString(en ? "en-GB" : "fr-FR")}</span>${e.n > 1 ? `<br><span class="ei-count">${en ? `missed ${e.n} times` : `ratée ${e.n} fois`}</span>` : ""}</div>
</div>`,
    )
    .join("");
  const left = state.errors.length - limit;
  if (left > 0) {
    const more = document.createElement("button");
    more.id = "err-more";
    more.className = "btn-s";
    more.textContent = en ? `Show more (${left})` : `Afficher la suite (${left})`;
    more.onclick = () => buildErrors(limit + ERRORS_PAGE);
    el.append(more);
  }
}
function startErrorQuiz() {
  if (!state.errors.length) {
    alert("Aucune erreur enregistrée !");
    return;
  }
  const qs = shuf(state.errors)
    .slice(0, 15)
    .map(({ wrong, wrongText, ts, n, ...q }) => q);
  startQuizWith(qs, "errors", svgIcon("errors") + " Révision des erreurs", "Révision erreurs");
}
function clearErrors() {
  if (confirm("Effacer tout l'historique des erreurs ?")) {
    state.errors = [];
    state.waitingErrors = [];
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

// La banque anglaise n'est chargée que si l'historique y fait référence : question
// anglaise, ou ancienne sauvegarde sans identifiant ni langue.
function historyNeedsEnglish() {
  return (
    state.waitingErrors?.length > 0 ||
    state.errors.some((error) => !error.uid) ||
    Object.keys(state.sm2).some((key) => !/^(fr|en)-\d/.test(key))
  );
}
// Vrai tant que l'historique lu dans la sauvegarde attend la banque de questions.
let historyPending = false;
function restoreQuestionHistory() {
  // Sans la banque, chaque erreur passerait pour une question retirée.
  historyPending = !packReady("suite");
  if (historyPending) return;
  const english = packReady("en");
  if (english && state.waitingErrors?.length)
    state.errors = [...state.errors, ...state.waitingErrors].sort((a, b) => (b.ts || 0) - (a.ts || 0));
  state.waitingErrors = [];
  if (!english) {
    const isEnglish = (error) => String(error.uid).startsWith("en-");
    state.waitingErrors = state.errors.filter(isEnglish);
    state.errors = state.errors.filter((error) => !isEnglish(error));
  }
  matchQuestionHistory();
  if (!english && historyNeedsEnglish())
    loadPack("en").then(
      () => {
        restoreQuestionHistory();
        if (document.getElementById("s-errors").style.display !== "none") buildErrors();
      },
      // Rien n'est perdu : ces erreurs restent dans la sauvegarde.
      (error) => console.warn("Historique anglais non chargé :", error),
    );
}
function matchQuestionHistory() {
  const questions = [
    ...questionList(window.QDB_FR || QDB),
    ...questionList(QDB_EN),
  ];
  for (const error of state.errors) {
    if (error.uid) continue;
    const match = questions.find(
      (q) => q.q === error.q && q.opts?.every((o, i) => o === error.opts?.[i]),
    );
    if (match) delete error.orphan;
    if (match)
      Object.assign(error, { uid: match.uid, tid: match.tid, lvl: match.lvl });
  }
  // Actualiser les anciens corrigés sans déduire une réponse depuis un index
  // sauvegardé : les choix peuvent avoir été mélangés ou reformulés.
  const byUid = new Map(questions.map((q) => [q.uid, q]));
  state.errors = state.errors.flatMap((error) => {
    const current = byUid.get(error.uid);
    // Question retirée de la banque : la garder si son texte a été enregistré.
    if (!current)
      return Array.isArray(error.opts) ? [{ ...error, orphan: true }] : [];
    const chosen = error.wrongText ?? error.opts?.[error.wrong];
    if (!chosen) return [];
    if (current.type) {
      const same = error.vals && current.type === "num" ? instantiate(current, error.vals) : current;
      return [{ ...error, ...same, wrong: -1, wrongText: chosen }];
    }
    const wrong = current.opts.findIndex((o) => sameOption(o, chosen));
    // Une réponse devenue correcte ne doit plus alimenter la révision.
    if (wrong === current.c) return [];
    if (wrong >= 0) return [{ ...error, ...current, wrong, wrongText: chosen }];
    // Choix reformulé depuis : garder la question à revoir et le texte choisi.
    return [{ ...error, ...current, wrong: -1, wrongText: chosen }];
  });
  // Les anciens historiques peuvent contenir plusieurs fois la même question.
  // Le plus récent est en tête : le garder et cumuler les compteurs.
  const kept = new Map();
  state.errors = state.errors.filter((error) => {
    const first = error.uid && kept.get(error.uid);
    if (first) first.n = (first.n || 1) + (error.n || 1);
    else if (error.uid) kept.set(error.uid, error);
    return !first;
  });
  // Attendre les deux langues : une même clé peut désigner une question de chacune.
  if (!packReady("en")) return;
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
  // Réussir avant l'échéance ne prouve pas que la mémoire a tenu l'intervalle :
  // le calendrier reste inchangé. Une erreur, elle, compte à tout moment.
  if (correct && state.sm2[q.uid]?.due > Date.now()) return;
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
  startQuizWith(qs, "sm2", svgIcon("repeat") + " Répétition Espacée", "SM-2");
}
