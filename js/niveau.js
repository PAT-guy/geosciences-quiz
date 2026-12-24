// Niveau d'études choisi par la personne : il ouvre les quiz par thème et préremplit
// les listes de niveau. Il n'enferme pas : chaque niveau reste accessible.
function fillLevelSelect(id, none) {
  const select = document.getElementById(id);
  if (!select) return;
  const before = select.options.length ? select.value : null;
  const kept = select.dataset.touched ? before : String(state.study ?? (none ? -1 : 2));
  select.replaceChildren(
    ...(none ? [new Option(none, -1)] : []),
    ...LEVELS.map((level, i) => new Option(level.name, i)),
  );
  select.value = kept;
  select.oninput = () => (select.dataset.touched = "1");
}
function fillLevelSelects() {
  const en = state.lang === "en";
  fillLevelSelect("exam-l", en ? "Mixed" : "Mixte");
  fillLevelSelect("exp-lvl", en ? "Random" : "Aléatoire");
  fillLevelSelect("fc-lvl");
}
function buildStudySelect() {
  const en = state.lang === "en";
  const select = document.getElementById("study-level");
  select.replaceChildren(
    new Option(en ? "Not specified" : "Non précisé", ""),
    ...LEVELS.map((level, i) => new Option(level.name, i)),
  );
  select.value = state.study ?? "";
  select.onchange = () => {
    state.study = select.value === "" ? null : Number(select.value);
    save();
  };
}

// Regroupe les questions ratées par section du cours, thème par thème.
function weakNotions() {
  const groups = new Map();
  let alone = 0;
  for (const error of state.errors) {
    if (!THEMES[error.tid] || error.orphan) continue;
    const section = findCourseSection(error);
    if (!section) {
      alone++;
      continue;
    }
    const key = `${error.tid}|${section.lvl}|${section.title}`;
    if (!groups.has(key)) groups.set(key, { tid: error.tid, title: section.title, errors: [], misses: 0 });
    const group = groups.get(key);
    group.errors.push(error);
    group.misses += error.n || 1;
  }
  return { groups: [...groups.values()].sort((a, b) => b.misses - a.misses || b.errors.length - a.errors.length), alone };
}
function renderWeakNotions() {
  const en = state.lang === "en";
  const box = document.getElementById("dash-notions");
  const mine = state.errors.length;
  if (!mine) {
    box.textContent = en
      ? "No mistakes recorded yet. The concepts to review will appear here."
      : "Aucune erreur enregistrée pour l'instant. Les notions à revoir s'afficheront ici.";
    return;
  }
  withPack(langPack("fiches"), box, () => {
    const { groups, alone } = weakNotions();
    box.replaceChildren();
    for (const group of groups.slice(0, 6)) {
      const row = document.createElement("div");
      row.className = "notion";
      const text = document.createElement("div");
      const name = document.createElement("strong");
      name.innerHTML = group.title;
      const detail = document.createElement("small");
      const count = en
        ? `${group.misses} mistake${group.misses > 1 ? "s" : ""}`
        : `${group.misses} erreur${group.misses > 1 ? "s" : ""}`;
      detail.textContent = `${THEMES[group.tid].name} · ${count}`;
      text.append(name, detail);
      const review = document.createElement("button");
      review.type = "button";
      review.className = "btn-s";
      review.textContent = en ? "Practise" : "S'entraîner";
      review.setAttribute("aria-label", `${review.textContent} : ${name.textContent}`);
      review.onclick = () => startNotionQuiz(group);
      row.append(text, review, courseButton(group.errors[0]));
      box.append(row);
    }
    if (alone) {
      const note = document.createElement("p");
      note.className = "skills-note";
      note.textContent = en
        ? `${alone} missed question${alone > 1 ? "s" : ""} not linked to a course section: see “My mistakes”.`
        : `${alone} question${alone > 1 ? "s ratées ne sont reliées" : " ratée n'est reliée"} à aucune section du cours : voir « Mes erreurs ».`;
      box.append(note);
    }
  });
}
// Les questions ratées d'abord, puis d'autres questions sur la même section du cours.
function startNotionQuiz(group) {
  const missed = new Set(group.errors.map((error) => error.uid));
  const related = questionList({ [group.tid]: QDB[group.tid] }).filter(
    (q) => !missed.has(q.uid) && findCourseSection(q)?.title === group.title,
  );
  const again = group.errors.map(({ wrong, wrongText, ts, n, ...q }) => ({ ...q, fromErrors: true }));
  const en = state.lang === "en";
  startQuizWith(
    [...again, ...shuf(related)].slice(0, 10),
    "weak",
    `${svgIcon("target")} ${group.title}`,
    en ? "Concept to review" : "Notion à revoir",
  );
}
