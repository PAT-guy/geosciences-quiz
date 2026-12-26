let state = {
  lang: "fr",
  cur: { tid: 0, lvl: 0, idx: 0, qs: [], score: 0, mode: "theme", done: false },
  exam: { timer: null, timeLeft: 0 },
  fc: { cards: [], idx: 0, flipped: false },
  progress: {},
  errors: [],
  // Erreurs faites en anglais, tant que la banque anglaise n'est pas chargée.
  waitingErrors: [],
  sm2: {},
  stats: { total: 0, correct: 0, streak: 0, bestStreak: 0 },
  daily: { date: "", tid: 0, done: false, streak: 0 },
  goal: "",
  // Niveau d'études choisi (indice de LEVELS), ou null.
  study: null,
  // Dernier niveau ({tid, lvl}) ou dernière étape de cours ({course, module, section}).
  last: null,
  // Jour de la dernière séance terminée.
  session: "",
};
// Renvoie false quand le navigateur refuse l'enregistrement (stockage bloqué ou
// plein) : l'utilisateur est alors prévenu et peut exporter sa progression.
function save() {
  try {
    localStorage.setItem(
      "geo_state",
      JSON.stringify({
        progress: state.progress,
        errors: savedErrors(),
        sm2: state.sm2,
        stats: state.stats,
        daily: state.daily,
        goal: state.goal,
        study: state.study,
        last: state.last,
        session: state.session,
      }),
    );
  } catch (e) {
    showSaveNotice("refus");
    return false;
  }
  hideSaveNotice("refus");
  return true;
}
function load() {
  let raw = null;
  try {
    raw = localStorage.getItem("geo_state");
  } catch (e) {}
  if (!raw) return;
  try {
    applySavedData(JSON.parse(raw));
  } catch (e) {
    // Le prochain enregistrement écraserait ces données : en garder une copie.
    console.error("Sauvegarde illisible :", e);
    try {
      localStorage.setItem("geo_state_illisible", raw);
    } catch (e2) {}
    showSaveNotice("illisible", raw);
  }
}
// Chaque champ est contrôlé séparément, pour qu'un champ abîmé n'entraîne pas la
// perte des autres. Sert au chargement, à l'import et aux onglets multiples.
function applySavedData(data) {
  const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  if (!isRecord(data)) throw new TypeError("sauvegarde sans objet racine");
  for (const key of ["progress", "sm2"])
    if (isRecord(data[key]))
      state[key] = Object.fromEntries(
        Object.entries(data[key]).filter(([, value]) => isRecord(value)),
      );
  for (const key of ["stats", "daily"])
    if (isRecord(data[key])) state[key] = data[key];
  if (Array.isArray(data.errors)) {
    state.errors = data.errors.filter(isRecord);
    state.waitingErrors = [];
  }
  if (typeof data.goal === "string") state.goal = data.goal;
  if (data.study === null || LEVELS[data.study]) state.study = data.study;
  if (typeof data.session === "string") state.session = data.session;
  if (isRecord(data.last)) state.last = data.last;
  restoreQuestionHistory();
}
// Un autre onglet a enregistré : reprendre ses données, sinon le prochain
// enregistrement de cet onglet effacerait la progression faite là-bas.
window.addEventListener("storage", (event) => {
  if (event.key !== "geo_state" || !event.newValue) return;
  try {
    applySavedData(JSON.parse(event.newValue));
    updateHdrStats();
  } catch (e) {
    console.error("Synchronisation entre onglets impossible :", e);
  }
});

let saveNotice = { kind: null, dismissed: false };
function showSaveNotice(kind, raw) {
  if (saveNotice.kind === kind || (kind === "refus" && saveNotice.dismissed))
    return;
  let en = state.lang === "en";
  try {
    // Au chargement, la langue choisie n'est pas encore appliquée.
    en = en || localStorage.getItem("lang") === "en";
  } catch (e) {}
  saveNotice.kind = kind;
  const refused = kind === "refus";
  document.getElementById("save-notice-text").textContent = refused
    ? en
      ? "Your browser is refusing to save your progress. It will be lost when you close this page: export it to keep it."
      : "Ton navigateur refuse d'enregistrer ta progression. Elle sera perdue à la fermeture de la page : exporte-la pour la conserver."
    : en
      ? "Your saved progress could not be read in full. Download the original data before it is replaced, or import a backup from the dashboard."
      : "Ta progression enregistrée n'a pas pu être lue en entier. Télécharge les données d'origine, ou importe une sauvegarde depuis le tableau de bord.";
  const action = document.getElementById("save-notice-action");
  action.textContent = refused
    ? en
      ? "Export my progress"
      : "Exporter ma progression"
    : en
      ? "Download the data"
      : "Télécharger les données";
  action.onclick = refused
    ? exportData
    : () => downloadText(raw, "geosciences_donnees_illisibles.txt");
  const close = document.getElementById("save-notice-close");
  close.textContent = en ? "Close" : "Fermer";
  close.onclick = () => {
    if (refused) saveNotice.dismissed = true;
    hideSaveNotice(kind);
  };
  document.getElementById("save-notice").hidden = false;
}
function hideSaveNotice(kind) {
  if (saveNotice.kind !== kind) return;
  saveNotice.kind = null;
  document.getElementById("save-notice").hidden = true;
}
// Texte cherché dans tout le site, saisi sur l'accueil ou dans la section Recherche.
let siteQuery = "";
function go(sec) {
  stopExamTimer();
  document
    .querySelectorAll('[id^="s-"]')
    .forEach((el) => (el.style.display = "none"));
  document.querySelectorAll(".nb").forEach((b) => b.classList.remove("active"));
  const el = document.getElementById("s-" + sec);
  if (el) el.style.display = "block";
  const nb = document.getElementById("nb-" + sec);
  if (nb) nb.classList.add("active");
  updateHdrStats();
  if (sec === "home") buildHome();
  if (sec === "exercices") buildExercises();
  if (sec === "quiz" || sec === "themes") {
    buildThemeGrid("themes-grid2");
    var _qa = document.getElementById("q-area");
    var _rb = document.getElementById("res-box");
    var _ql = document.getElementById("qlvl-area");
    var _qh = document.getElementById("qhdr");
    if (_qa) _qa.style.display = "none";
    if (_rb) _rb.style.display = "none";
    if (_ql) _ql.style.display = "";
    if (_qh) _qh.style.display = "";
  }
  if (sec === "themes") buildStudySelect();
  if (["exam", "express", "flash"].includes(sec)) fillLevelSelects();
  if (sec === "exam") buildExamSubjects();
  if (sec === "errors") buildErrors();
  if (sec === "sm2") buildSM2();
  if (sec === "fiches") {
    buildFicheSelects();
    var _ftSel = document.getElementById("fiche-tid");
    if (_ftSel && !_ftSel.value) _ftSel.value = "0";
    showFiche();
  }
  if (sec === "flash") {
    buildFlashSelects();
    var _fc = document.getElementById("fc-area");
    if (_fc) _fc.innerHTML = "";
  }
  if (sec === "express") {
    buildExpressSelects();
    var _qa2 = document.getElementById("q-area");
    var _rb2 = document.getElementById("res-box");
    if (_qa2) _qa2.style.display = "none";
    if (_rb2) _rb2.style.display = "none";
  }
  if (sec === "search") renderSearch();
  if (sec === "share") renderShare();
  if (sec === "glossary") filterGloss();
  if (sec === "rocks") renderRocks();
  if (sec === "fossils") renderFossils();
  if (sec === "history") renderHistory();
  if (sec === "biblio") renderBiblio();
  if (sec === "tools") renderTools();
  if (sec === "links") renderLinks();
  if (sec === "assoc") renderAssoc();
  if (sec === "terrain") renderTerrain();
  if (sec === "seismic") SEISMIC.render();
  if (sec === "careers") renderCareers();
  if (sec === "career-quiz") {
    var _qa = document.getElementById("career-quiz-area");
    if (_qa) startCareerQuiz();
  }
  if (sec === "games") renderGames();
  if (sec === "economy") renderEconomy();
  if (sec === "courses") {
    document.getElementById("courses-module").style.display = "none";
    const home = document.getElementById("courses-home");
    home.style.display = "";
    withPack(langPack("cours"), home, renderCourses);
  }
  if (sec === "minerals") renderMinerals();

  if (sec === "dashboard") buildDashboard();
  if (sec === "daily") buildDaily();
  if (sec === "strat") buildStratChart();
  if (sec === "about") renderAbout();
  if (sec === "geomap")
    withPack("carte", document.getElementById("geomap-content"), () => renderGeoMap());
  // L'accueil a son propre titre principal. Ailleurs, le nom du site en tient lieu.
  document.getElementById("site-title").hidden = sec === "home";
  if (el && window._navFocusEnabled) {
    const heading = el.querySelector("h1,h2,.sec-hdr,.qhdr h2");
    if (heading) {
      if (!heading.hasAttribute("tabindex"))
        heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: false });
    }
    document
      .getElementById("content-area-top")
      ?.scrollIntoView({ block: "start" });
  }
}
function updateHdrStats() {
  document.getElementById("gs-score").textContent = state.stats.correct || 0;
  document.getElementById("gs-levels").textContent = Object.keys(
    state.progress,
  ).filter((k) => state.progress[k].done).length;
  document.getElementById("gs-streak").textContent = state.stats.streak || 0;
}
// Les nombres de la page À propos sont comptés dans les données affichées.
function renderAbout() {
  const en = state.lang === "en";
  const sum = (list) => list.reduce((n, x) => n + x.length, 0);
  const biblio = (en && window.BIBLIO_STRUCT_EN) || BIBLIO_FR;
  const counts = {
    themes: THEMES.length,
    questions: sum(Object.values(QDB).flatMap(Object.values)),
    levels: LEVELS.length,
    glossary: GLOSSARY.length,
    minerals: MINERALS.length,
    rocks: ROCKS.length,
    fossils: FOSSILS.length,
    careers: CAREERS.length,
    periods: STRAT.filter((x) => x.rank === "period").length,
    refs: sum(biblio.map((c) => c.refs)),
  };
  for (const el of document.querySelectorAll("#s-about [data-count]"))
    el.textContent = counts[el.dataset.count].toLocaleString(en ? "en-US" : "fr-FR");
  document.getElementById("about-themes").textContent = THEMES.map((t) => t.name).join(" · ");
}
// Nombres affichés sur l'accueil. Avant le chargement du lot « suite », la page
// garde ceux de index.html, que scripts/check.mjs compare aux données.
function updateContentCounts() {
  if (!packReady("suite")) return;
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  set("hero-n-q", questionList(QDB).length.toLocaleString(state.lang === "en" ? "en-US" : "fr-FR"));
  for (const id of ["hero-n-m", "home-careers-count", "careers-count", "ia-metiers-count"]) set(id, CAREERS.length);
  for (const id of ["ia-orientation-count", "orientation-count"]) set(id, CAREER_QUIZ_V2.questions.length);
  set("glossary-count-home", GLOSSARY.length);
}
function buildHome() {
  updateContentCounts();
  buildThemeGrid("themes-grid");
  renderStreakRiskBanner();
  renderGoalWidget();
  renderResume();
  renderPending();
}
// Titre d'identité selon le nombre de niveaux validés sur un thème (effet
// d'identité : "je SUIS Confirmé en X" motive plus qu'un pourcentage brut).
// Rien avant le 1er niveau validé, pour ne pas noyer un nouvel utilisateur
// sous des badges "Débutant" partout.
function themeTitleFor(doneCount) {
  if (doneCount >= 5) return "Maître";
  if (doneCount >= 3) return "Confirmé";
  if (doneCount >= 1) return "Apprenti";
  return null;
}
function buildThemeGrid(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = THEMES.map((t) => {
    const dones = Array.from(
      { length: 5 },
      (_, l) => state.progress[t.id + "_" + l]?.done,
    );
    // Zeigarnik : un niveau tenté mais pas encore réussi (score enregistré, done:false)
    // reste visuellement "ouvert" — boucle inachevée que l'œil repère tout de suite.
    const inProgress = Array.from({ length: 5 }, (_, l) => {
      const p = state.progress[t.id + "_" + l];
      return p && !p.done && (p.total || 0) > 0;
    });
    const pts = Object.values(state.progress)
      .filter((p) => p.tid === t.id)
      .reduce((s, p) => s + (p.score || 0), 0);
    const hasCourse = Object.values(COURSE_THEME_MAP).includes(t.id);
    const doneCount = dones.filter(Boolean).length;
    const title = themeTitleFor(doneCount);
    return `<div class="tc" onclick="startTheme(${t.id})" role="button" tabindex="0" aria-label="Quiz du thème ${t.name}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();startTheme(${t.id})}">
<div class="tc-top"><span class="tc-icon">${svgIcon(t.icon)}</span><span class="tc-cat">${t.cat}</span></div>
${title ? `<div class="theme-title-badge">${title} en ${t.name}</div>` : ""}
<div class="tc-name">${t.name}</div>
<div class="tc-desc">${t.desc}</div>
${hasCourse ? `<div class="tc-course">${svgIcon("themes")} ${state.lang === "en" ? "Course available" : "Cours disponible"}</div>` : ""}
<div class="tc-dots">${dones.map((d, l) => `<div class="dot${d ? " done" : inProgress[l] ? " inprogress" : l === 0 || dones.slice(0, l).every(Boolean) ? " avail" : ""}" title="${d ? "Validé" : inProgress[l] ? "À reprendre" : ""}"></div>`).join("")}
<span class="dot-pts">${pts} pts</span></div>
</div>`;
  }).join("");
}
function startTheme(tid, level = state.study ?? 0) {
  openThemeQuiz(tid);
  startLevel(tid, level);
}
function openThemeQuiz(tid) {
  state.cur = {
    tid,
    lvl: 0,
    idx: 0,
    qs: [],
    score: 0,
    mode: "theme",
    done: false,
  };
  go("quiz");
  setLabel(
    document.getElementById("q-title"),
    THEMES[tid].icon,
    THEMES[tid].name,
  );
  document.getElementById("qlvl-area").style.display = "";
  document.getElementById("exam-top").style.display = "none";
  document.getElementById("qmode-badge").innerHTML =
    '<div class="mode-badge">Quiz thématique</div>';
  translateNode(document.getElementById("qmode-badge"));
  document.getElementById("quiz-back-btn").onclick = () => go("themes");
  buildLvlTabs(tid);
}
function buildLvlTabs(tid) {
  const el = document.getElementById("lvl-tabs");
  el.innerHTML = LEVELS.map((l, i) => {
    const done = state.progress[tid + "_" + i]?.done;
    return `<button class="lt${i === 0 ? " active" : ""}${done ? " done" : ""}" id="lt${i}" onclick="startLevel(${tid},${i})" title="${l.desc || ""}">${l.badge} ${l.name}</button>`;
  }).join("");
}
