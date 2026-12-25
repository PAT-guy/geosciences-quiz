// Reprise sur l'accueil : séance du jour et dernier niveau ou cours ouvert.
const SESSION_SIZE = 10;

// Les échéances d'abord, puis des erreurs passées, puis des questions jamais vues.
// Le reste des échéances complète la séance quand les autres sources manquent.
function sessionQuestions() {
  const due = dueQuestions();
  const inLang = (e) => String(e.uid).startsWith(state.lang + "-");
  const errors = shuf(state.errors.filter(inLang)).map(
    ({ wrong, wrongText, ts, n, ...q }) => ({ ...q, fromErrors: true }),
  );
  const { tid, lvl } = lastLevel() || {};
  const unseen = shuf(
    questionList(QDB).filter(
      (q) => !state.sm2[q.uid] && (tid === undefined ? q.lvl === 0 : q.tid === tid && q.lvl === lvl),
    ),
  );
  const picked = new Map();
  const counts = { due: 0, errors: 0, unseen: 0 };
  const take = (kind, list, max) => {
    for (const q of list) {
      if (picked.size >= SESSION_SIZE || counts[kind] >= max) return;
      if (picked.has(q.uid)) continue;
      picked.set(q.uid, q);
      counts[kind]++;
    }
  };
  take("due", due, 5);
  take("errors", errors, 2);
  take("unseen", unseen, SESSION_SIZE);
  take("due", due, SESSION_SIZE);
  take("errors", errors, SESSION_SIZE);
  const wrongUids = new Set(state.errors.map((e) => e.uid));
  // Une question à échéance peut aussi figurer dans les erreurs.
  const questions = [...picked.values()].map((q) =>
    wrongUids.has(q.uid) ? { ...q, fromErrors: true } : q,
  );
  return { questions, counts };
}
function startSession() {
  const { questions } = sessionQuestions();
  if (!questions.length) return go("themes");
  const label = state.lang === "en" ? "Today's session" : "Séance du jour";
  startQuizWith(questions, "session", `${svgIcon("daily")} ${label}`, label);
}

const lastIsCourse = () => Object.hasOwn(COURSE_THEME_MAP, state.last?.course ?? "");
// Niveau à proposer : le dernier ouvert ou, s'il est validé, le premier du même
// thème qui ne l'est pas. Sans trace récente, un niveau commencé et non validé.
function lastLevel() {
  const last = state.last;
  // Une sauvegarde importée peut contenir n'importe quelle valeur.
  const known = (p) =>
    Number.isInteger(p?.tid) && Number.isInteger(p.lvl) && THEMES[p.tid] && LEVELS[p.lvl];
  const tidOfCourse = lastIsCourse() ? COURSE_THEME_MAP[last.course] : undefined;
  const from =
    tidOfCourse !== undefined && THEMES[tidOfCourse]
      ? { tid: tidOfCourse, lvl: 0 }
      : known(last)
        ? last
        : Object.values(state.progress).find((p) => known(p) && !p.done && p.total > 0);
  if (!from) return null;
  const done = (lvl) => state.progress[from.tid + "_" + lvl]?.done;
  if (!done(from.lvl)) return { tid: from.tid, lvl: from.lvl };
  const next = LEVELS.findIndex((_, lvl) => !done(lvl));
  return { tid: from.tid, lvl: next < 0 ? from.lvl : next };
}
function resumeLast() {
  const last = state.last;
  if (lastIsCourse()) return resumeCourse(last);
  const level = lastLevel();
  if (level) startTheme(level.tid, level.lvl);
}
function resumeCourse({ course, module, section }) {
  go("courses");
  withPack(langPack("cours"), document.getElementById("courses-home"), () => {
    renderCourses();
    openCourse(course);
    if (!_activeCourse?.modules[module]?.sections[section]) return;
    _activeLevel = module;
    _activeSection = section;
    renderCourseModule();
  });
}
function renderResume() {
  const en = state.lang === "en";
  const done = state.session === dayKey();
  const { counts } = sessionQuestions();
  const parts = [
    [counts.due, en ? "to review" : "à revoir"],
    [counts.errors, en ? `past mistake${counts.errors > 1 ? "s" : ""}` : `erreur${counts.errors > 1 ? "s" : ""} à reprendre`],
    [counts.unseen, en ? "new" : counts.unseen > 1 ? "nouvelles" : "nouvelle"],
  ].filter(([n]) => n);
  document.getElementById("session-name").textContent = done
    ? en ? "Today's session done ✓" : "Séance du jour faite ✓"
    : en ? "Today's session" : "Séance du jour";
  document.getElementById("session-desc").textContent = done
    ? en ? "Do another one if you like" : "Tu peux en refaire une"
    : !packReady("suite")
      ? `${SESSION_SIZE} questions`
    : (en ? "Questions: " : "Questions : ") + parts.map(([n, label]) => `${n} ${label}`).join(", ");

  const button = document.getElementById("resume-btn");
  const isCourse = lastIsCourse();
  const level = lastLevel();
  button.hidden = !level;
  if (!level) return;
  const theme = THEMES[level.tid].name;
  document.getElementById("resume-name").textContent = en ? "Continue" : "Continuer";
  document.getElementById("resume-desc").textContent = isCourse
    ? `${en ? "Course" : "Cours"} · ${theme}`
    : `${theme} · ${LEVELS[level.lvl].name}`;
  button.querySelector("use").setAttribute("href", isCourse ? "#i-course" : "#i-pencil");
}
