function showLevel(lvl) {
  document.querySelectorAll(".lt").forEach((b, i) => {
    b.classList.toggle("active", i === lvl);
  });
  const badge = document.getElementById("q-badge");
  badge.textContent = LEVELS[lvl].name;
  badge.style.background = LEVELS[lvl].color;
  badge.style.color = "white";
  badge.style.padding = "2px 8px";
}
function startLevel(tid, lvl) {
  showLevel(lvl);
  state.cur.lvl = lvl;
  state.cur.idx = 0;
  state.cur.score = 0;
  state.cur.done = false;
  state.cur.missed = [];
  state.cur.qs = getQ(tid, lvl, 10).map(shuffleOptions);
  state.last = { tid, lvl };
  save();
  if (!state.cur.qs.length) {
    document.getElementById("q-area").innerHTML =
      '<p style="color:var(--muted);font-style:italic">Pas de questions pour ce niveau. Essaie un autre niveau.</p>';
    return;
  }
  document.getElementById("res-box").style.display = "none";
  document.getElementById("q-area").style.display = "block";
  renderQ();
}
function startQuizWith(qs, mode, title, badge) {
  openQuiz({ tid: -1, lvl: -1, idx: 0, qs: qs.map(shuffleOptions), score: 0, mode, done: false }, title, badge);
}
function openQuiz(cur, title, badge) {
  state.cur = cur;
  pendingLabel = { title, badge };
  go("quiz");
  document.getElementById("q-title").innerHTML = title || "Quiz";
  document.getElementById("q-badge").textContent = "";
  document.getElementById("qlvl-area").style.display = "none";
  document.getElementById("exam-top").style.display = "none";
  document.getElementById("qmode-badge").innerHTML = badge
    ? `<div class="mode-badge">${badge}</div>`
    : "";
  // go() a déjà traduit la page : traduire aussi le titre et le mode.
  translateNode(document.getElementById("q-title"));
  translateNode(document.getElementById("qmode-badge"));
  document.getElementById("quiz-back-btn").onclick = () => go("home");
  document.getElementById("res-box").style.display = "none";
  document.getElementById("q-area").style.display = "block";
  renderQ();
}
// « 2 800 » ne doit pas être coupé en fin de ligne.
const keepNumbers = (text) => text.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f");

function renderQ() {
  const { qs, idx, score } = state.cur;
  const exam = state.cur.mode === "exam";
  document.getElementById("live-sc").parentElement.style.display = exam
    ? "none"
    : "";
  document.getElementById("exam-controls").hidden = !exam;
  document.getElementById("exam-review").replaceChildren();
  if (idx >= qs.length) {
    showResults();
    return;
  }
  const q = qs[idx];
  document.getElementById("q-ctr").textContent = `Question ${idx + 1} / ${qs.length}`;
  var _tb = document.getElementById("q-theme-badge");
  if (_tb) {
    var _q = qs[idx];
    var _tid = _q.tid !== undefined ? _q.tid : state.cur.tid;
    var _lvl = _q.lvl !== undefined ? _q.lvl : state.cur.lvl;
    var _lN = LEVELS.map(level => level.name);
    var _th =
      _tid >= 0 && THEMES[_tid]
        ? svgIcon(THEMES[_tid].icon) + " " + THEMES[_tid].name
        : "";
    var _lv = _lvl >= 0 ? " · " + (_lN[_lvl] || "N" + _lvl) : "";
    _tb.innerHTML = _th + _lv;
    _tb.style.display = _th && state.cur.tid !== _tid ? "inline-block" : "none";
  }
  document.getElementById("live-sc").textContent = score;
  document.getElementById("live-tot").textContent = idx;
  document.getElementById("prog-f").style.width = (idx / qs.length) * 100 + "%";
  // Goal-gradient effect : la motivation grimpe mécaniquement à l'approche du
  // but perçu — "plus que 2 questions" se ressent bien plus qu'un pourcentage.
  const remaining = qs.length - idx;
  const goalHint = document.getElementById("goal-hint");
  if (goalHint) {
    if (remaining <= 3 && qs.length > 3) {
      goalHint.style.display = "block";
      goalHint.textContent =
        state.lang === "en"
          ? remaining === 1 ? "Last question!" : `Only ${remaining} questions left!`
          : remaining === 1 ? "Dernière question !" : `Plus que ${remaining} questions !`;
    } else {
      goalHint.style.display = "none";
    }
  }
  document.getElementById("q-txt").textContent = keepNumbers(q.q);
  animateIn(document.querySelector("#q-area .qbox"));
  document.getElementById("q-figure").innerHTML = figureHTML(q);
  document.getElementById("key-hint").hidden = !!q.type;
  const letters = ["A", "B", "C", "D"];
  if (q.type) renderFormat(q, exam);
  else document.getElementById("opts").innerHTML = q.opts
    .map(
      (o, i) =>
        `<button class="obt" onclick="answer(${i})" data-i="${i}">
<span class="oltr">${letters[i]}</span><span class="option-text">${o}</span>
</button>`,
    )
    .join("");
  document.getElementById("expl").className = "expl";
  document.getElementById("expl").innerHTML = "";
  document.getElementById("next-btn").style.display = "none";
  if (exam) return renderExamControls();
  savePendingQuiz();
}
// Entrée discrète d'un élément déjà présent dans la page ; les éléments recréés
// à chaque affichage sont animés par la feuille de style.
function animateIn(el) {
  if (!el?.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate(
    [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
    { duration: 240, easing: "ease-out" },
  );
}
function answer(chosen) {
  if (state.cur.done) return;
  if (state.cur.mode === "exam") {
    if (examExpired()) return showResults();
    state.cur.answers[state.cur.idx] = chosen;
    renderExamControls();
    return;
  }
  const { qs, idx } = state.cur;
  const q = qs[idx];
  const correct =
    q.c !== undefined ? q.c : q.correct !== undefined ? q.correct : 0;
  const isRight = isCorrect(q, chosen);
  const en = state.lang === "en";
  if (q.type) markFormat(q, chosen);
  document.querySelectorAll(".obt").forEach((b, i) => {
    b.disabled = true;
    const oltr = b.querySelector(".oltr");
    if (i === correct) {
      b.classList.add("correct");
      if (oltr) oltr.innerHTML += ' <span aria-hidden="true">✓</span>';
      b.setAttribute("aria-label", b.textContent.trim() + (en ? ", correct answer" : ", bonne réponse"));
    } else if (i === chosen && !isRight) {
      b.classList.add("wrong");
      if (oltr) oltr.innerHTML += ' <span aria-hidden="true">✗</span>';
      b.setAttribute(
        "aria-label",
        b.textContent.trim() + (en ? ", your answer, incorrect" : ", réponse choisie, incorrecte"),
      );
    }
  });
  // Renforcement immédiat plus marqué qu'un simple changement de couleur : un
  // léger pop + un "+1" flottant sur la bonne réponse quand on répond juste,
  // pour que la boucle récompense/réponse soit ressentie, pas juste lue.
  if (isRight) {
    const correctBtn = document.querySelector(`.obt[data-i="${correct}"]`);
    if (correctBtn) {
      correctBtn.classList.add("pop-correct");
      const plus = document.createElement("span");
      plus.className = "pop-plus";
      plus.textContent = "+1";
      correctBtn.appendChild(plus);
      setTimeout(() => plus.remove(), 1000);
    }
  }
  const expl = document.getElementById("expl");
  const verdict = document.createElement("strong");
  const letter = i => "ABCD"[i];
  if (q.type)
    verdict.textContent = isRight
      ? en ? "✓ Correct answer" : "✓ Bonne réponse"
      : (en ? "✗ Correct answer: " : "✗ Bonne réponse : ") + correctText(q);
  else verdict.textContent = isRight
    ? (en ? "✓ Correct answer" : "✓ Bonne réponse") + " · " + letter(correct)
    : en
      ? `Your answer ${letter(chosen)} · Correct answer ${letter(correct)}`
      : `Ta réponse ${letter(chosen)} · Bonne réponse ${letter(correct)}`;
  expl.replaceChildren(verdict, ...explanationNodes(q.e || q.expl));
  // Les définitions n'arrivent qu'après la réponse, car elles peuvent la donner.
  linkifyGlossary(document.getElementById("q-txt"));
  linkifyGlossary(expl);
  expl.className = "expl show " + (isRight ? "success" : "review");
  if (!isRight) expl.append(courseButton(q));
  if (q.uid) expl.append(reportBlock(q));
  document.getElementById("next-btn").textContent = idx + 1 === qs.length
    ? (en ? "Results →" : "Résultats →")
    : (en ? "Next →" : "Suivante →");
  document.getElementById("next-btn").style.display = "";
  const previousSM2 = q.uid && state.sm2[q.uid];
  recordAnswer(q, chosen, isRight);
  if (isRight && (state.cur.mode === "errors" || q.fromErrors)) removeError(q);
  if (isRight && previousSM2?.due <= Date.now() && ["sm2", "session"].includes(state.cur.mode))
    renderSM2Rating(q, previousSM2);
  document.getElementById("live-sc").textContent = state.cur.score;
  document.getElementById("live-tot").textContent = idx + 1;
  document.getElementById("prog-f").style.width = ((idx + 1) / qs.length) * 100 + "%";
  save();
  savePendingQuiz(idx + 1);
  updateHdrStats();
}
function recordAnswer(q, chosen, isRight) {
  if (isRight) {
    state.cur.score++;
    state.stats.correct = (state.stats.correct || 0) + 1;
    state.stats.streak = (state.stats.streak || 0) + 1;
    if (state.stats.streak > (state.stats.bestStreak || 0))
      state.stats.bestStreak = state.stats.streak;
  } else {
    state.stats.streak = 0;
    (state.cur.missed ||= []).push(q);
    addError(q, chosen, q.tid ?? state.cur.tid, q.lvl ?? state.cur.lvl);
  }
  state.stats.total = (state.stats.total || 0) + 1;
  updateSM2(q, isRight);
}
function nextQ() {
  state.cur.idx++;
  if (state.cur.idx >= state.cur.qs.length) showResults();
  else renderQ();
}
function showResults() {
  if (state.cur.done) return;
  state.cur.done = true;
  stopExamTimer();
  clearPendingQuiz();
  protectProgress();
  if (state.cur.mode === "exam") gradeExam();
  if (state.cur.mode === "daily") {
    state.daily.done = true;
    save();
  }
  if (state.cur.mode === "session") {
    state.session = dayKey();
    save();
  }
  document.getElementById("q-area").style.display = "none";
  const { score, qs, tid, lvl, mode } = state.cur;
  const total = qs.length;
  const pct = Math.round((score / total) * 100);
  // Comparaison à soi-même : capturer l'ancien record AVANT de l'écraser plus
  // bas. Se comparer à sa propre meilleure tentative motive sans dépendre d'un
  // classement social (impossible ici, l'appli tourne sans backend).
  let prevBest = null,
    isNewRecord = false;
  if (tid >= 0 && lvl >= 0) {
    const key = tid + "_" + lvl;
    prevBest = state.progress[key] ? state.progress[key].score : null;
    if (prevBest != null && score > prevBest) isNewRecord = true;
  }
  let newTitleUnlocked = null,
    newLevel = false;
  if (tid >= 0 && lvl >= 0) {
    const key = tid + "_" + lvl;
    if (!state.progress[key])
      state.progress[key] = { tid, lvl, score: 0, total: 0, done: false };
    const wasDone = !!state.progress[key].done;
    if (score >= (state.progress[key].score || 0))
      state.progress[key].score = score;
    state.progress[key].total = total;
    if (pct >= 70) state.progress[key].done = true;
    const lt = document.getElementById("lt" + lvl);
    if (lt && pct >= 70) lt.classList.add("done");
    // Effet d'identité : si cette réussite fait franchir un palier de titre sur
    // le thème (Apprenti/Confirmé/Maître), on le signale explicitement plutôt
    // que de laisser l'utilisateur le découvrir seul sur la carte du thème.
    newLevel = !wasDone && pct >= 70;
    if (newLevel && typeof THEMES !== "undefined" && THEMES[tid]) {
      const doneCountBefore = Array.from({ length: 5 }, (_, l) =>
        l === lvl ? false : !!state.progress[tid + "_" + l]?.done,
      ).filter(Boolean).length;
      const doneCountAfter = doneCountBefore + 1;
      const titleBefore = themeTitleFor(doneCountBefore),
        titleAfter = themeTitleFor(doneCountAfter);
      if (titleAfter && titleAfter !== titleBefore)
        newTitleUnlocked = { title: titleAfter, theme: THEMES[tid].name };
    }
    save();
  }
  const en = state.lang === "en";
  const title =
    pct === 100
      ? en ? "Perfect!" : "Sans faute !"
      : pct >= 90
        ? "Excellent !"
        : pct >= 70
          ? en ? "Well done!" : "Bien joué !"
          : pct >= 40
            ? en ? "Getting there" : "Ça avance"
            : en ? "Needs more work" : "À retravailler";
  const titleEl = document.getElementById("r-title");
  titleEl.textContent = en ? title.replace(" !", "!") : title;
  document.getElementById("r-score").textContent = `${score}/${total}`;
  document.getElementById("r-pct").textContent = en ? `${pct}% correct` : `${pct} % de réussite`;
  document.getElementById("r-ring").style.setProperty("--pct", pct);
  const recordEl = document.getElementById("r-record");
  if (isNewRecord)
    recordEl.innerHTML = `<span class="record-badge">${svgIcon("trophy")} ${en ? `New best! (previous: ${prevBest}/${total})` : `Nouveau record ! (précédent : ${prevBest}/${total})`}</span>`;
  else if (prevBest)
    recordEl.innerHTML = `<span class="record-badge tied">${en ? "Your best at this level: " : "Ton record sur ce niveau : "}${prevBest}/${total}</span>`;
  else recordEl.innerHTML = "";
  // Dire combien de bonnes réponses manquent est plus utile qu'un pourcentage.
  const needed = Math.ceil(total * 0.7) - score;
  const plural = needed > 1 ? "s" : "";
  document.getElementById("r-goal-gap").innerHTML =
    tid >= 0 && lvl >= 0 && pct < 70
      ? `<div class="goal-gap-text">${en ? `${needed} more correct answer${plural} needed to pass this level (70% required).` : `Il te manque ${needed} bonne${plural} réponse${plural} pour valider ce niveau (70 % requis).`}</div>`
      : "";
  document.getElementById("r-unlock").innerHTML = newTitleUnlocked
    ? `<div class="surprise-reward">${svgIcon("trophy")} <b>${en ? `Title unlocked: ${{ Apprenti: "Apprentice", Confirmé: "Advanced", Maître: "Master" }[newTitleUnlocked.title]} in` : `Titre débloqué : ${newTitleUnlocked.title} en`} ${newTitleUnlocked.theme}</b></div>`
    : "";
  renderThemeStrata(tid, newLevel ? lvl : -1);
  renderMissed();
  renderResultButtons(pct);
  document.getElementById("res-box").style.display = "block";
  // Le bouton « Résultats » vient de disparaître : reprendre la lecture ici.
  titleEl.focus({ preventScroll: true });
  setTimeout(function () {
    var rb = document.getElementById("res-box");
    if (rb) linkifyGlossary(rb);
  }, 80);
}
// Les cinq niveaux du thème, empilés comme des couches : le premier est à la base.
function renderThemeStrata(tid, newLvl) {
  const el = document.getElementById("r-strata");
  el.replaceChildren();
  if (tid < 0 || !THEMES[tid]) return;
  const en = state.lang === "en";
  const done = LEVELS.map((_, l) => !!state.progress[tid + "_" + l]?.done);
  const count = done.filter(Boolean).length;
  const label = document.createElement("p");
  label.textContent = en
    ? `${THEMES[tid].name}: ${count} of ${LEVELS.length} levels passed`
    : `${THEMES[tid].name} : ${count} niveau${count > 1 ? "x" : ""} validé${count > 1 ? "s" : ""} sur ${LEVELS.length}`;
  const column = document.createElement("ol");
  column.className = "strata";
  LEVELS.forEach((level, l) => {
    const layer = document.createElement("li");
    layer.className = (done[l] ? "on" : "") + (l === newLvl ? " new" : "");
    layer.textContent = level.name + (done[l] ? " ✓" : "");
    column.append(layer);
  });
  el.append(label, column);
}
// L'examen affiche déjà sa propre correction, question par question.
function renderMissed() {
  const el = document.getElementById("r-missed");
  el.replaceChildren();
  const { missed = [], mode } = state.cur;
  if (!missed.length || mode === "exam") return;
  const en = state.lang === "en";
  const heading = document.createElement("h3");
  heading.textContent = en ? "To review" : "À revoir";
  const list = document.createElement("ul");
  missed.forEach((q) => {
    const item = document.createElement("li");
    const question = document.createElement("p");
    question.textContent = keepNumbers(q.q);
    const right = document.createElement("p");
    right.className = "missed-answer";
    right.innerHTML = "✓ " + correctText(q);
    item.append(question, right, courseButton(q));
    list.append(item);
  });
  el.append(heading, list);
}
function startMissedQuiz() {
  const { missed, tid, lvl } = state.cur;
  const qs = missed.map((q) => ({ ...q, tid: q.tid ?? tid, lvl: q.lvl ?? lvl }));
  const en = state.lang === "en";
  startQuizWith(qs, "errors", svgIcon("errors") + (en ? " My mistakes" : " Mes erreurs"), en ? "Review" : "Révision");
}
// Le premier bouton est l'étape conseillée.
function renderResultButtons(pct) {
  const { tid, lvl, mode, missed = [] } = state.cur;
  const en = state.lang === "en";
  const steps = [];
  if (missed.length)
    steps.push([
      en
        ? `Retry my ${missed.length > 1 ? missed.length + " mistakes" : "mistake"}`
        : `Reprendre ${missed.length > 1 ? `mes ${missed.length} erreurs` : "mon erreur"}`,
      startMissedQuiz,
      "errors",
    ]);
  if (tid >= 0) {
    const next = [en ? "→ Next level" : "→ Niveau suivant", () => startLevel(tid, lvl + 1)];
    const again = [en ? "Retry the level" : "Refaire le niveau", () => startLevel(tid, lvl), "repeat"];
    if (lvl < 4 && pct >= 70) steps.push(next);
    steps.push(again);
    if (lvl < 4 && pct < 70) steps.push(next);
  }
  if (tid < 0 && mode === "micro") steps.push([en ? "3 more questions" : "3 autres questions", startMicroQuiz, "express"]);
  if (mode === "session") steps.push([en ? "Another session" : "Une autre séance", startSession, "daily"]);
  if (tid < 0 && mode === "express") steps.push([en ? "Another round" : "Une autre série", startExpress, "express"]);
  if (tid >= 0) steps.push([themeCareersLabel(tid), () => goThemeCareers(tid), "career"]);
  const codes = state.cur.qs.filter((q) => q.uid).map(questionCode);
  if (codes.length && codes.length <= SERIES_MAX)
    steps.push([en ? "Share this set" : "Partager cette série", () => copySeries(codes, document.getElementById("r-share")), "link"]);
  document.getElementById("r-share").textContent = "";
  steps.push([en ? "Home" : "Accueil", () => go("home"), "home"]);
  document.getElementById("r-btns").replaceChildren(
    ...steps.map(([label, action, icon], i) => {
      const button = document.createElement("button");
      button.className = i ? "btn-s" : "btn-p";
      if (icon) setLabel(button, icon, label);
      else button.textContent = label;
      button.onclick = action;
      return button;
    }),
  );
}
function buildExpressSelects() {
  const el = document.getElementById("exp-sel");
  if (!el) return;
  el.innerHTML = THEMES.map(
    (t) => `
<label style="display:flex;align-items:center;gap:5px;font-size:.8rem;cursor:pointer;text-transform:none;letter-spacing:0">
<input type="checkbox" class="exp-cb" value="${t.id}" checked> ${svgIcon(t.icon)} ${t.name}
</label>`,
  ).join("");
}
function startExpress() {
  const checked = [...document.querySelectorAll(".exp-cb:checked")].map(
    (c) => +c.value,
  );
  const lvl = +document.getElementById("exp-lvl").value;
  const n = +document.getElementById("exp-count").value;
  if (!checked.length) {
    alert("Sélectionne au moins un thème.");
    return;
  }
  let pool = [];
  checked.forEach((tid) => {
    if (lvl === -1) {
      for (let l = 0; l < 5; l++)
        pool.push(
          ...(QDB[tid]?.[l] || []).map((q) => ({ ...q, _tid: tid, _lvl: l })),
        );
    } else
      pool.push(
        ...(QDB[tid]?.[lvl] || []).map((q) => ({ ...q, _tid: tid, _lvl: lvl })),
      );
  });
  if (!pool.length) {
    alert("Aucune question pour ces critères.");
    return;
  }
  const qs = shuf(pool)
    .slice(0, n)
    .map((q) => ({ ...q, tid: q._tid, lvl: q._lvl }));
  startQuizWith(qs, "express", svgIcon("express") + " Révision Express", "Express");
}
// Pied dans la porte (foot-in-the-door) : un engagement volontairement minuscule
// (3 questions, tous thèmes/niveaux confondus) pour faire démarrer sans réfléchir —
// une fois commencé, on a beaucoup plus de chances d'enchaîner sur autre chose.
function startMicroQuiz() {
  let pool = [];
  THEMES.forEach((t) => {
    for (let l = 0; l < 5; l++)
      pool.push(
        ...(QDB[t.id]?.[l] || []).map((q) => ({ ...q, _tid: t.id, _lvl: l })),
      );
  });
  if (!pool.length) return;
  const qs = shuf(pool)
    .slice(0, 3)
    .map((q) => ({ ...q, tid: q._tid, lvl: q._lvl }));
  startQuizWith(qs, "micro", svgIcon("express") + " 3 questions éclair", "Micro-quiz");
}
