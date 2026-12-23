function startLevel(tid, lvl) {
  document.querySelectorAll(".lt").forEach((b, i) => {
    b.classList.toggle("active", i === lvl);
  });
  const badge = document.getElementById("q-badge");
  badge.textContent = LEVELS[lvl].name;
  badge.style.background = LEVELS[lvl].color;
  badge.style.color = "white";
  badge.style.padding = "2px 8px";
  state.cur.lvl = lvl;
  state.cur.idx = 0;
  state.cur.score = 0;
  state.cur.done = false;
  state.cur.qs = getQ(tid, lvl, 10).map(shuffleOptions);
  if (!state.cur.qs.length) {
    document.getElementById("q-area").innerHTML =
      '<p style="color:var(--muted);font-style:italic">Pas de questions pour ce niveau. Essayez un autre niveau.</p>';
    return;
  }
  document.getElementById("res-box").style.display = "none";
  document.getElementById("q-area").style.display = "block";
  renderQ();
}
function startQuizWith(qs, mode, title, badge) {
  state.cur = { tid: -1, lvl: -1, idx: 0, qs: qs.map(shuffleOptions), score: 0, mode, done: false };
  go("quiz");
  document.getElementById("q-title").textContent = title || "Quiz";
  document.getElementById("q-badge").textContent = "";
  document.getElementById("qlvl-area").style.display = "none";
  document.getElementById("exam-top").style.display = "none";
  document.getElementById("qmode-badge").innerHTML = badge
    ? `<div class="mode-badge">${badge}</div>`
    : "";
  document.getElementById("quiz-back-btn").onclick = () => go("home");
  document.getElementById("res-box").style.display = "none";
  document.getElementById("q-area").style.display = "block";
  renderQ();
}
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
        ? THEMES[_tid].icon + " " + THEMES[_tid].name
        : "";
    var _lv = _lvl >= 0 ? " · " + (_lN[_lvl] || "N" + _lvl) : "";
    _tb.textContent = _th + _lv;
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
        remaining === 1
          ? "🏁 Dernière question !"
          : `Plus que ${remaining} questions !`;
    } else {
      goalHint.style.display = "none";
    }
  }
  document.getElementById("q-txt").textContent = q.q;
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
  linkifyGlossary(document.getElementById("q-txt"));
  if (!q.type) linkifyGlossary(document.getElementById("opts"));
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
      b.setAttribute("aria-label", b.textContent.trim() + (en ? " — correct answer" : " — bonne réponse"));
    } else if (i === chosen && !isRight) {
      b.classList.add("wrong");
      if (oltr) oltr.innerHTML += ' <span aria-hidden="true">✗</span>';
      b.setAttribute(
        "aria-label",
        b.textContent.trim() + (en ? " — your answer, incorrect" : " — réponse choisie, incorrecte"),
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
  expl.className = "expl show " + (isRight ? "success" : "review");
  if (!isRight) expl.append(courseButton(q));
  if (q.uid) expl.append(reportBlock(q));
  document.getElementById("next-btn").textContent = idx + 1 === qs.length
    ? (en ? "Results →" : "Résultats →")
    : (en ? "Next →" : "Suivante →");
  document.getElementById("next-btn").style.display = "";
  const previousSM2 = q.uid && state.sm2[q.uid];
  recordAnswer(q, chosen, isRight);
  if (isRight && state.cur.mode === "errors") removeError(q);
  if (isRight && previousSM2?.due <= Date.now() && state.cur.mode === "sm2")
    renderSM2Rating(q, previousSM2);
  document.getElementById("live-sc").textContent = state.cur.score;
  document.getElementById("live-tot").textContent = idx + 1;
  document.getElementById("prog-f").style.width = ((idx + 1) / qs.length) * 100 + "%";
  save();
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
  if (state.cur.mode === "exam") gradeExam();
  document.getElementById("q-area").style.display = "none";
  const { score, qs, tid, lvl, mode } = state.cur;
  const total = qs.length;
  const pct = Math.round((score / total) * 100);
  // Comparaison à soi-même : capturer l'ancien record AVANT de l'écraser plus
  // bas. Se comparer à sa propre meilleure tentative motive sans dépendre d'un
  // classement social (impossible ici, l'appli tourne sans backend).
  let prevBest = null,
    isNewRecord = false,
    isTiedRecord = false;
  if (tid >= 0 && lvl >= 0) {
    const key = tid + "_" + lvl;
    prevBest = state.progress[key] ? state.progress[key].score : null;
    if (prevBest != null) {
      if (score > prevBest) isNewRecord = true;
      else if (score === prevBest && score > 0) isTiedRecord = true;
    }
  }
  let newTitleUnlocked = null;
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
    if (!wasDone && pct >= 70 && typeof THEMES !== "undefined" && THEMES[tid]) {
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
  const stars =
    pct >= 90 ? "⭐⭐⭐" : pct >= 70 ? "⭐⭐" : pct >= 40 ? "⭐" : "";
  const titles = [
    "À retravailler !",
    "Pas mal !",
    "Bien !",
    "Excellent !",
    "Parfait !",
  ];
  const ti = pct >= 90 ? 4 : pct >= 70 ? 3 : pct >= 50 ? 2 : pct >= 30 ? 1 : 0;
  document.getElementById("r-stars").textContent = stars;
  document.getElementById("r-title").textContent = titles[ti];
  document.getElementById("r-score").textContent = `${score}/${total}`;
  document.getElementById("r-pct").textContent = `${pct}% de réussite`;
  const recordEl = document.getElementById("r-record");
  if (recordEl) {
    if (isNewRecord)
      recordEl.innerHTML = `<span class="record-badge">🏆 Nouveau record ! (précédent : ${prevBest}/${total})</span>`;
    else if (isTiedRecord)
      recordEl.innerHTML = `<span class="record-badge tied">Ton record sur ce niveau : ${prevBest}/${total}</span>`;
    else if (prevBest != null && prevBest > score)
      recordEl.innerHTML = `<span class="record-badge tied">Ton record sur ce niveau : ${prevBest}/${total}</span>`;
    else recordEl.innerHTML = "";
  }
  // Goal-gradient au moment du bilan : si le niveau n'est pas validé, dire
  // précisément combien de bonnes réponses manquent est plus actionnable et
  // motivant qu'un pourcentage qu'il faut soi-même traduire en effort restant.
  const goalGapEl = document.getElementById("r-goal-gap");
  if (goalGapEl) {
    if (tid >= 0 && lvl >= 0 && pct < 70) {
      const needed = Math.ceil(total * 0.7) - score;
      goalGapEl.innerHTML = `<div class="goal-gap-text">Il te manque ${needed} bonne${needed > 1 ? "s" : ""} réponse${needed > 1 ? "s" : ""} pour valider ce niveau (70% requis).</div>`;
    } else goalGapEl.innerHTML = "";
  }
  // Récompense variable : un bonus surprise imprévisible, pas garanti à chaque
  // quiz, active le circuit de renforcement bien plus qu'une récompense fixe
  // et attendue (c'est le ressort des loot/gacha, utilisé ici de façon anodine).
  const surpriseEl = document.getElementById("r-surprise");
  if (surpriseEl) {
    surpriseEl.innerHTML = "";
    if (newTitleUnlocked) {
      surpriseEl.innerHTML = `<div class="surprise-reward">🎖 <b>Titre débloqué : ${newTitleUnlocked.title} en ${newTitleUnlocked.theme}</b></div>`;
    } else if (score > 0 && Math.random() < 0.25) {
      const bonuses = [
        "🎁 Bonus surprise : cette série compte double dans ta tête (et c'est déjà ça).",
        "✨ Coup de chance : tu fais partie du quart de réviseurs qui voient ce message aujourd'hui.",
        "🍀 Bonus du jour : rejoue ce thème dans 24h, la répétition espacée adore ça.",
        "🎯 Surprise : ta régularité compte plus que ce score précis. Continue.",
      ];
      surpriseEl.innerHTML = `<div class="surprise-reward">${bonuses[Math.floor(Math.random() * bonuses.length)]}</div>`;
    }
  }
  document.getElementById("r-grid").innerHTML = [
    { v: score, l: "Correctes" },
    { v: total - score, l: "Erreurs" },
    { v: pct + "%", l: "Réussite" },
    { v: state.stats.streak, l: "Série" },
  ]
    .map(
      (s) =>
        `<div class="rs"><div class="rs-v">${s.v}</div><div class="rs-l">${s.l}</div></div>`,
    )
    .join("");
  const btns = [];
  if (tid >= 0)
    btns.push(
      `<button class="btn-p" onclick="startLevel(${tid},${lvl})">🔁 Réessayer</button>`,
    );
  if (tid >= 0 && lvl < 4)
    btns.push(
      `<button class="btn-s" onclick="startLevel(${tid},${lvl + 1})">→ Niveau suivant</button>`,
    );
  if (state.errors.length)
    btns.push(
      `<button class="btn-s" onclick="startErrorQuiz()">📜 Réviser mes erreurs</button>`,
    );
  btns.push(`<button class="btn-s" onclick="go('home')">🏠 Accueil</button>`);
  document.getElementById("r-btns").innerHTML = btns.join("");
  document.getElementById("res-box").style.display = "block";
  setTimeout(function () {
    var rb = document.getElementById("res-box");
    if (rb) linkifyGlossary(rb);
  }, 80);
}
function buildExpressSelects() {
  const el = document.getElementById("exp-sel");
  if (!el) return;
  el.innerHTML = THEMES.map(
    (t) => `
<label style="display:flex;align-items:center;gap:5px;font-size:.72rem;cursor:pointer;text-transform:none;letter-spacing:0">
<input type="checkbox" class="exp-cb" value="${t.id}" checked> ${t.icon} ${t.name}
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
    alert("Sélectionnez au moins un thème.");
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
  startQuizWith(qs, "express", "⚡ Révision Express", "Express");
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
  startQuizWith(qs, "micro", "⚡ 3 questions éclair", "Micro-quiz");
}
