let examTimerInterval = null;
// Matière : tout le programme, une famille de thèmes (« cat:… ») ou un seul thème.
function buildExamSubjects() {
  const en = state.lang === "en";
  const select = document.getElementById("exam-m");
  const kept = THEMES.findIndex((t) => String(t.id) === select.value) >= 0 ? select.value : "";
  const group = (label, options) => {
    const el = document.createElement("optgroup");
    el.label = label;
    el.append(...options);
    return el;
  };
  select.replaceChildren(
    new Option(en ? "All subjects" : "Toutes les matières", ""),
    group(en ? "Families" : "Familles", [...new Set(THEMES.map((t) => t.cat))].map((cat) => new Option(cat, `cat:${cat}`))),
    group(en ? "Topics" : "Thèmes", THEMES.map((t) => new Option(t.name, t.id))),
  );
  select.value = kept;
  updateExamCount();
}
function examPool() {
  const subject = document.getElementById("exam-m").value;
  const lvl = +document.getElementById("exam-l").value;
  const wanted = THEMES.filter((t) => !subject || subject === `cat:${t.cat}` || subject === String(t.id));
  return questionList(Object.fromEntries(wanted.map((t) => [t.id, QDB[t.id] || {}])))
    .filter((q) => lvl === -1 || q.lvl === lvl);
}
// Un thème à un seul niveau compte parfois moins de questions que demandé : le dire avant.
function updateExamCount() {
  const en = state.lang === "en";
  const total = examPool().length;
  const asked = +document.getElementById("exam-n").value;
  document.getElementById("exam-count").textContent =
    total < asked
      ? en
        ? `Only ${total} questions match this choice: the exam will have ${total}.`
        : `Seulement ${total} questions correspondent à ce choix : l'examen en comptera ${total}.`
      : en
        ? `${asked} questions drawn from ${total}.`
        : `${asked} questions tirées parmi ${total}.`;
}
function startExam() {
  const n = +document.getElementById("exam-n").value;
  const tMin = +document.getElementById("exam-t").value;
  const en = state.lang === "en";
  const subject = document.getElementById("exam-m");
  const subjectName = subject.value ? subject.selectedOptions[0].textContent : "";
  const pool = examPool();
  const qs = shuf(pool).slice(0, n);
  const cur = {
    tid: -1,
    lvl: -1,
    idx: 0,
    qs: qs.map(shuffleOptions),
    score: 0,
    mode: "exam",
    answers: [],
    flags: new Set(),
    deadline: tMin ? Date.now() + tMin * 60000 : null,
    done: false,
  };
  openExam(cur, subjectName);
}
function openExam(cur, subjectName) {
  const en = state.lang === "en";
  state.cur = cur;
  pendingLabel = { title: subjectName, badge: "" };
  go("quiz");
  setLabel(document.getElementById("q-title"), "exam", `${en ? "Mock exam" : "Examen blanc"}${subjectName ? ` · ${subjectName}` : ""}`);
  document.getElementById("qlvl-area").style.display = "none";
  document.getElementById("q-badge").textContent = "";
  document.getElementById("qmode-badge").innerHTML =
    `<div class="mode-badge">${en ? "Mock exam" : "Examen blanc"}</div>`;
  document.getElementById("quiz-back-btn").onclick = () => {
    if (!state.cur.done) {
      if (!confirm("Abandonner l'examen ?")) return;
      state.cur.done = true;
      clearPendingQuiz();
    }
    go("exam");
  };
  document.getElementById("q-area").style.display = "block";
  document.getElementById("res-box").style.display = "none";
  if (cur.deadline && !examExpired()) {
    const top = document.getElementById("exam-top");
    top.style.display = "flex";
    state.exam.timeLeft = Math.ceil((cur.deadline - Date.now()) / 1000);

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
      state.exam.timeLeft = Math.max(
        0,
        Math.ceil((state.cur.deadline - Date.now()) / 1000),
      );
      tickExamTimer();
      if (state.exam.timeLeft <= 0) {
        showResults();
      }
    }, 1000);
  } else {
    document.getElementById("exam-top").style.display = "none";
  }
  if (examExpired()) return showResults();
  renderQ();
}

function stopExamTimer() {
  clearInterval(examTimerInterval);
  examTimerInterval = null;
  document.getElementById("exam-top").style.display = "none";
}
function examExpired() {
  return state.cur.deadline !== null && Date.now() >= state.cur.deadline;
}
function renderExamControls() {
  const { idx, qs, answers, flags } = state.cur;
  const en = state.lang === "en";
  savePendingQuiz();
  document.getElementById("exam-prog").textContent =
    "Q " + (idx + 1) + "/" + qs.length;
  document.querySelectorAll(".obt").forEach((button, i) => {
    button.setAttribute("aria-pressed", String(answers[idx] === i));
    button.style.outline = answers[idx] === i ? "2px solid var(--rust)" : "";
  });
  const controls = document.getElementById("exam-controls");
  controls.replaceChildren();
  function button(label, action) {
    const el = document.createElement("button");
    el.className = "btn-s";
    el.textContent = label;
    el.onclick = () => {
      if (examExpired()) showResults();
      else action();
    };
    controls.append(el);
    return el;
  }
  const picker = document.createElement("select");
  picker.setAttribute("aria-label", "Question");
  qs.forEach((q, i) =>
    picker.add(
      new Option(
        "Q " +
          (i + 1) +
          (answers[i] != null ? " ✓" : "") +
          (flags.has(i) ? " ⚑" : ""),
        i,
      ),
    ),
  );
  picker.value = idx;
  picker.onchange = () => {
    state.cur.idx = Number(picker.value);
    renderQ();
  };
  controls.append(picker);
  button(en ? "Previous" : "Précédente", () => {
    state.cur.idx--;
    renderQ();
  }).disabled = idx === 0;
  button(
    flags.has(idx)
      ? en
        ? "Unflag"
        : "Retirer le repère"
      : en
        ? "Flag"
        : "À revoir",
    () => {
      if (flags.has(idx)) flags.delete(idx);
      else flags.add(idx);
      renderExamControls();
    },
  );
  const next = button(en ? "Next" : "Suivante", nextQ);
  next.id = "exam-next";
  next.disabled = idx === qs.length - 1;
  button(en ? "Submit" : "Terminer", () => {
    const left = qs.length - answers.filter((x) => x != null).length;
    if (
      confirm(
        en
          ? "Submit exam? Unanswered: " + left
          : "Rendre la copie ? Questions sans réponse : " + left,
      )
    )
      showResults();
  }).className = "btn-p";
}

function gradeExam() {
  const { qs, answers } = state.cur;
  const en = state.lang === "en";
  const review = document.getElementById("exam-review");
  const grade = document.createElement("h3");
  review.replaceChildren(grade);
  qs.forEach((q, i) => {
    const chosen = answers[i];
    if (chosen != null) recordAnswer(q, chosen, isCorrect(q, chosen));
    const row = document.createElement("details");
    const title = document.createElement("summary");
    title.textContent = (isCorrect(q, chosen) ? "✓ " : "✗ ") + (i + 1) + ". " + q.q;
    row.append(title);
    row.insertAdjacentHTML("beforeend", figureHTML(q));
    for (const [label, value] of [
      [en ? "Your answer" : "Ta réponse", answerText(q, chosen) || (en ? "Unanswered" : "Sans réponse")],
      [en ? "Correct answer" : "Bonne réponse", correctText(q)],
      [en ? "Explanation" : "Explication", q.e],
    ]) {
      const line = document.createElement("p");
      const heading = document.createElement("strong");
      heading.textContent = label;
      line.append(heading, ...(value === q.e ? explanationNodes(value) : [value || ""]));
      row.append(line);
    }
    if (!isCorrect(q, chosen)) row.append(courseButton(q));
    if (q.uid) row.append(reportBlock(q));
    review.append(row);
  });
  grade.textContent =
    (en ? "Review" : "Corrigé") +
    " · " +
    ((20 * state.cur.score) / qs.length).toFixed(1) +
    "/20";
  save();
  updateHdrStats();
}
