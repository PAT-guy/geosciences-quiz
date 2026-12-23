const COURSE_THEME_MAP = {
  "terre-couches": 0,
  "roches-mineraux": 1,
  "temps-geologique": 4,
  "ressources-terre": 12,
  "risques-amenagement": 15,
  "petrole-gisements": 2,
  "ingenierie-forage": 3,
  "geologie-ingenieur": 13,
  "ingenierie-miniere": 9,
  hydrogeologie: 5,
  geophysique: 8,
  "teledetection-sig": 17,
  sedimentologie: 11,
  "geologie-structurale": 10,
};
// Couleur de chaque niveau de cours, repérée par la pastille des données.
const LEVEL_COLORS = {
  "🟢": "#4f9a5f",
  "🔵": "#3f7fb5",
  "🟡": "#d9a93a",
  "🟠": "#d07a35",
  "🔴": "#b8483c",
  "🟣": "#8a62a8",
};
function levelDot(mark) {
  return `<span class="lvl-dot" style="background:${LEVEL_COLORS[mark]}"></span>`;
}
let _activeCourse = null;
let _activeLevel = 0;
let _activeSection = 0;
let _quizState = { answers: [], done: false };
// Modules de la langue affichée. Le lot langPack("cours") doit être chargé.
function courseList() {
  return state.lang === "en" ? window.COURSES_EN : window.COURSES;
}
function renderCourses() {
  const el = document.getElementById("s-courses");
  if (!el) return;
  const home = document.getElementById("courses-home");
  const mod = document.getElementById("courses-module");
  if (home) home.style.display = "";
  if (mod) {
    mod.style.display = "none";
    mod.innerHTML = "";
  }
  _activeCourse = null;
  if (home) {
    const _EN = state.lang === "en";
    const COURSE_GROUPS = [
      {
        icon: "compass",
        label: "Fondamentaux",
        labelEN: "Fundamentals",
        sub: "Commencez ici : le socle commun avant toute spécialisation",
        subEN: "Start here: the shared foundation before any specialization",
        ids: ["terre-couches", "roches-mineraux", "temps-geologique"],
      },
      {
        icon: "microscope",
        label: "Fondamentaux avancés",
        labelEN: "Advanced fundamentals",
        sub: "Pour prolonger le socle une fois les bases acquises",
        subEN: "To extend the foundation once the basics are solid",
        ids: ["sedimentologie", "geologie-structurale"],
      },
      {
        icon: "scales",
        label: "Ressources & Risques",
        labelEN: "Resources & Hazards",
        sub: "Gisements, matières premières et risques naturels",
        subEN: "Deposits, raw materials and natural hazards",
        ids: ["ressources-terre", "risques-amenagement"],
      },
      {
        icon: "petroleum",
        label: "Spécialisation Pétrole & Gaz",
        labelEN: "Oil & Gas specialization",
        sub: "De la roche mère au puits producteur",
        subEN: "From source rock to producing well",
        ids: ["petrole-gisements", "ingenierie-forage"],
      },
      {
        icon: "crane",
        label: "Spécialisation Ingénierie & Génie civil",
        labelEN: "Engineering & Civil engineering specialization",
        sub: "Géotechnique et ingénierie minière",
        subEN: "Geotechnics and mining engineering",
        ids: ["geologie-ingenieur", "ingenierie-miniere"],
      },
      {
        icon: "tools",
        label: "Méthodes & Outils",
        labelEN: "Methods & Tools",
        sub: "Les techniques transversales à toutes les spécialités",
        subEN: "Cross-cutting techniques used across every specialty",
        ids: ["hydrogeologie", "geophysique", "teledetection-sig"],
      },
    ];
    const renderCard = (c) => `
<div class="card" onclick="openCourse('${c.id}')" role="button" tabindex="0" aria-label="Ouvrir le cours ${c.title}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openCourse('${c.id}')}">
${c.id === "terre-couches" ? `<div class="tag" style="float:right">${levelDot("🟢")} ${_EN ? "Start here" : "Commencez ici"}</div>` : ""}
<div style="font-size:2rem;margin-bottom:8px">${svgIcon(c.icon)}</div>
<div style="font-family:var(--serif);font-weight:700;font-size:1rem;color:var(--ink);margin-bottom:6px">${c.title}</div>
<div style="font-size:.8rem;color:var(--muted);line-height:1.5">${c.desc}</div>
<div style="display:flex;gap:6px;margin-top:12px;flex-wrap:wrap">
${c.modules.map((m) => `<span class="tag">${levelDot(m.icon)} ${m.level}</span>`).join("")}
</div>
</div>`;
    home.innerHTML = COURSE_GROUPS.map((g, gi) => {
      const courses = g.ids
        .map((id) => courseList().find((c) => c.id === id))
        .filter(Boolean);
      if (!courses.length) return "";
      return `
<div style="font-family:var(--serif);font-weight:700;font-size:1.15rem;color:var(--ink);margin:${gi === 0 ? "0" : "26px"} 0 3px;display:flex;align-items:center;gap:9px">
<span>${svgIcon(g.icon)} ${_EN ? g.labelEN : g.label}</span>
</div>
<div style="font-size:.8rem;color:var(--muted);margin-bottom:10px">${_EN ? g.subEN : g.sub}</div>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px">
${courses.map(renderCard).join("")}
</div>`;
    }).join("");
  }
}
function openCourse(id) {
  _activeCourse = courseList().find((c) => c.id === id);
  if (!_activeCourse) return;
  _activeLevel = 0;
  _activeSection = 0;
  _quizState = { answers: [], done: false };
  document.getElementById("courses-home").style.display = "none";
  renderCourseModule();
}
function renderCourseModule() {
  const c = _activeCourse;
  if (!c) return;
  const mod = document.getElementById("courses-module");
  mod.style.display = "";
  const lvl = c.modules[_activeLevel];
  const sec = lvl.sections[_activeSection];
  state.last = { course: c.id, module: _activeLevel, section: _activeSection };
  save();
  mod.innerHTML = `
<button class="back-btn" onclick="renderCourses()">← Retour aux modules</button>
<div style="display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap">
${c.modules
  .map(
    (m, i) => `
<button class="chip${i === _activeLevel ? " on" : ""}" onclick="_activeLevel=${i};_activeSection=0;_quizState={answers:[],done:false};renderCourseModule()">
${levelDot(m.icon)} ${m.level}
</button>`,
  )
  .join("")}
</div>
<div class="card" style="margin-bottom:14px">
<div style="font-family:var(--serif);font-size:1.05rem;color:var(--ink);margin-bottom:12px;font-weight:700">${svgIcon(c.icon)} ${sec.title}</div>
<div style="font-size:.87rem;color:var(--ink);line-height:1.75">${sec.content}</div>
${COURSE_DRAWINGS.course(`${c.id} ${_activeLevel}.${_activeSection}`, sec.title)}
</div>
<div style="border-radius:10px;background:var(--cream);padding:16px;margin-bottom:12px">
<div style="font-family:var(--serif);font-size:.95rem;color:var(--ink);margin-bottom:12px;font-weight:700">${svgIcon("pencil")} Vérification des acquis</div>
${renderSectionQuiz(sec.quiz, c.color)}
</div>
${
  lvl.sections.length > 1
    ? `
<div style="display:flex;gap:8px;margin-top:8px">
${_activeSection > 0 ? `<button class="btn-s" onclick="_activeSection--;_quizState={answers:[],done:false};renderCourseModule()">← Précédent</button>` : ""}
${_activeSection < lvl.sections.length - 1 ? `<button class="btn-p" onclick="_activeSection++;_quizState={answers:[],done:false};renderCourseModule()">Suivant →</button>` : ""}
</div>`
    : ""
}
${
  _activeSection === lvl.sections.length - 1
    ? `
<div style="margin-top:16px;padding:12px 16px;background:var(--cream);border:1px solid var(--border);border-left:3px solid ${c.color};display:flex;align-items:center;gap:12px;flex-wrap:wrap">
<div style="flex:1;font-size:.87rem;color:var(--ink)">Module terminé : teste tes connaissances dans le quiz complet.</div>
<button class="btn-p" onclick="startTheme(COURSE_THEME_MAP['${c.id}']||0)">${svgIcon("target")} Lancer le quiz →</button>
</div>`
    : ""
}
`;
  linkifyGlossary(mod);
}
function renderSectionQuiz(questions, color) {
  if (_quizState.done) {
    const score = _quizState.answers.filter(
      (a, i) => a === questions[i].c,
    ).length;
    return `
<div style="text-align:center;margin-bottom:14px">
<div style="font-size:1.8rem;font-family:var(--sans);color:${color}">${score}/${questions.length}</div>
<div style="font-size:.87rem;color:var(--muted);margin-top:4px">${score === questions.length ? "Parfait ✓" : score > 0 ? "Bonne progression" : "À revoir"}</div>
</div>
${questions
  .map((q, i) => {
    const ok = _quizState.answers[i] === q.c;
    return `<div style="margin-bottom:14px;padding:12px 14px;border-radius:10px;background:var(--paper)">
<div style="font-size:.87rem;font-weight:600;color:var(--ink);margin-bottom:4px">${q.q}</div>
<div style="font-size:.8rem;color:${ok ? "var(--correct)" : "var(--wrong)"}">${ok ? "✓" : "✗"} ${q.opts[q.c]}</div>
<div style="font-size:.8rem;color:var(--muted);margin-top:4px;font-style:italic">${q.e}</div>
</div>`;
  })
  .join("")}
<button class="btn-s" onclick="_quizState={answers:[],done:false};renderCourseModule()">Recommencer</button>
`;
  }
  return (
    questions
      .map(
        (q, i) => `
<div style="margin-bottom:14px" id="cq-${i}">
<div style="font-size:.87rem;font-weight:600;color:var(--ink);margin-bottom:8px">${i + 1}. ${q.q}</div>
${q.opts
  .map(
    (o, j) => `
<button onclick="answerCourseQ(${i},${j},${q.c})"
class="card" style="width:100%;text-align:left;margin-bottom:6px;cursor:pointer;font:.9rem/1.4 var(--sans)">
${String.fromCharCode(65 + j)}. ${o}
</button>`,
  )
  .join("")}
</div>`,
      )
      .join("") +
    `
<button onclick="submitCourseQuiz(${questions.length})"
class="btn-p">
Valider les réponses
</button>`
  );
}
function answerCourseQ(qi, answer, correct) {
  _quizState.answers[qi] = answer;
  const container = document.getElementById("cq-" + qi);
  if (!container) return;
  const btns = container.querySelectorAll("button");
  btns.forEach((b, j) => {
    b.style.background =
      j === correct
        ? "color-mix(in srgb, var(--correct) 14%, var(--card-bg))"
        : j === answer && answer !== correct
          ? "color-mix(in srgb, var(--wrong) 14%, var(--card-bg))"
          : "var(--card-bg)";
    b.style.borderColor =
      j === correct
        ? "var(--correct)"
        : j === answer && answer !== correct
          ? "var(--wrong)"
          : "var(--border)";
    b.disabled = true;
  });
}
function submitCourseQuiz(n) {
  _quizState.done = true;
  renderCourseModule();
}
