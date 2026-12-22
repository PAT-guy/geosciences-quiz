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
};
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
        icon: "🧭",
        label: "Fondamentaux",
        labelEN: "Fundamentals",
        sub: "Commencez ici — le socle commun avant toute spécialisation",
        subEN: "Start here — the shared foundation before any specialization",
        ids: ["terre-couches", "roches-mineraux", "temps-geologique"],
      },
      {
        icon: "🔬",
        label: "Fondamentaux avancés",
        labelEN: "Advanced fundamentals",
        sub: "Pour prolonger le socle une fois les bases acquises",
        subEN: "To extend the foundation once the basics are solid",
        ids: ["sedimentologie", "geologie-structurale"],
      },
      {
        icon: "⚖️",
        label: "Ressources & Risques",
        labelEN: "Resources & Hazards",
        sub: "Gisements, matières premières et risques naturels",
        subEN: "Deposits, raw materials and natural hazards",
        ids: ["ressources-terre", "risques-amenagement"],
      },
      {
        icon: "🛢️",
        label: "Spécialisation Pétrole & Gaz",
        labelEN: "Oil & Gas specialization",
        sub: "De la roche mère au puits producteur",
        subEN: "From source rock to producing well",
        ids: ["petrole-gisements", "ingenierie-forage"],
      },
      {
        icon: "🏗️",
        label: "Spécialisation Ingénierie & Génie civil",
        labelEN: "Engineering & Civil engineering specialization",
        sub: "Géotechnique et ingénierie minière",
        subEN: "Geotechnics and mining engineering",
        ids: ["geologie-ingenieur", "ingenierie-miniere"],
      },
      {
        icon: "🧰",
        label: "Méthodes & Outils",
        labelEN: "Methods & Tools",
        sub: "Les techniques transversales à toutes les spécialités",
        subEN: "Cross-cutting techniques used across every specialty",
        ids: ["hydrogeologie", "geophysique", "teledetection-sig"],
      },
    ];
    const renderCard = (c) => `
<div style="position:relative;background:var(--card-bg);border:1px solid var(--lt-border);border-top:4px solid ${c.color};padding:18px;cursor:pointer;transition:box-shadow .15s" onclick="openCourse('${c.id}')" role="button" tabindex="0" aria-label="Ouvrir le cours ${c.title}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openCourse('${c.id}')}"
onmouseover="this.style.boxShadow='0 3px 14px rgba(0,0,0,.12)'" onmouseout="this.style.boxShadow='none'">
${c.id === "terre-couches" ? `<div style="position:absolute;top:-9px;right:12px;background:var(--correct);color:#fff;font-size:.6rem;padding:3px 9px;font-family:'JetBrains Mono',monospace;letter-spacing:.05em;text-transform:uppercase;box-shadow:0 1px 4px rgba(0,0,0,.28)">🟢 ${_EN ? "Start here" : "Commencez ici"}</div>` : ""}
<div style="font-size:2rem;margin-bottom:8px">${c.icon}</div>
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:1rem;color:var(--ink);margin-bottom:6px">${c.title}</div>
<div style="font-size:.75rem;color:var(--muted);line-height:1.5">${c.desc}</div>
<div style="display:flex;gap:6px;margin-top:12px;flex-wrap:wrap">
${c.modules.map((m) => `<span style="font-size:.65rem;padding:3px 8px;border:1px solid ${c.color};color:${c.color};font-family:'JetBrains Mono',monospace">${m.icon} ${m.level}</span>`).join("")}
</div>
</div>`;
    home.innerHTML = COURSE_GROUPS.map((g, gi) => {
      const courses = g.ids
        .map((id) => courseList().find((c) => c.id === id))
        .filter(Boolean);
      if (!courses.length) return "";
      return `
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:.92rem;color:var(--ink);margin:${gi === 0 ? "0" : "26px"} 0 3px;display:flex;align-items:center;gap:9px">
<span>${g.icon} ${_EN ? g.labelEN : g.label}</span><span style="flex:1;height:1px;background:var(--border)"></span>
</div>
<div style="font-size:.72rem;color:var(--muted);font-style:italic;margin-bottom:10px">${_EN ? g.subEN : g.sub}</div>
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
  mod.innerHTML = `
<button onclick="renderCourses()" style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:.82rem;margin-bottom:14px;padding:0">← Retour aux modules</button>
<div style="display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap">
${c.modules
  .map(
    (m, i) => `
<button onclick="_activeLevel=${i};_activeSection=0;_quizState={answers:[],done:false};renderCourseModule()"
style="padding:6px 14px;border:1.5px solid ${i === _activeLevel ? c.color : "var(--border)"};background:${i === _activeLevel ? c.color : "white"};color:${i === _activeLevel ? "white" : "var(--muted)"};font-size:.75rem;cursor:pointer;font-family:inherit;transition:all .2s">
${m.icon} ${m.level}
</button>`,
  )
  .join("")}
</div>
<div style="background:var(--card-bg);border:1px solid var(--lt-border);border-left:4px solid ${c.color};padding:18px;margin-bottom:14px">
<div style="font-family:'Playfair Display',serif;font-size:1.05rem;color:var(--ink);margin-bottom:12px;font-weight:700">${c.icon} ${sec.title}</div>
<div style="font-size:.82rem;color:var(--ink);line-height:1.75">${sec.content}</div>
${sec.svg ? sec.svg : ""}
</div>
<div style="background:var(--cream);border:1px solid var(--border);padding:16px;margin-bottom:12px">
<div style="font-family:'Playfair Display',serif;font-size:.95rem;color:var(--ink);margin-bottom:12px;font-weight:700">📝 Vérification des acquis</div>
${renderSectionQuiz(sec.quiz, c.color)}
</div>
${
  lvl.sections.length > 1
    ? `
<div style="display:flex;gap:8px;margin-top:8px">
${_activeSection > 0 ? `<button onclick="_activeSection--;_quizState={answers:[],done:false};renderCourseModule()" style="padding:8px 16px;border:1px solid var(--border);background:var(--card-bg);cursor:pointer;font-size:.8rem;font-family:inherit">← Précédent</button>` : ""}
${_activeSection < lvl.sections.length - 1 ? `<button onclick="_activeSection++;_quizState={answers:[],done:false};renderCourseModule()" style="padding:8px 16px;border:none;background:${c.color};color:white;cursor:pointer;font-size:.8rem;font-family:inherit">Suivant →</button>` : ""}
</div>`
    : ""
}
${
  _activeSection === lvl.sections.length - 1
    ? `
<div style="margin-top:16px;padding:12px 16px;background:var(--cream);border:1px solid var(--border);border-left:3px solid ${c.color};display:flex;align-items:center;gap:12px;flex-wrap:wrap">
<div style="flex:1;font-size:.8rem;color:var(--ink)">Module terminé — teste tes connaissances dans le quiz complet.</div>
<button onclick="startTheme(COURSE_THEME_MAP['${c.id}']||0)" style="padding:8px 16px;border:none;background:${c.color};color:white;cursor:pointer;font-size:.8rem;font-family:inherit;white-space:nowrap">🎯 Lancer le quiz →</button>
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
<div style="font-size:1.8rem;font-family:'JetBrains Mono',monospace;color:${color}">${score}/${questions.length}</div>
<div style="font-size:.78rem;color:var(--muted);margin-top:4px">${score === questions.length ? "Parfait ✓" : score > 0 ? "Bonne progression" : "À revoir"}</div>
</div>
${questions
  .map((q, i) => {
    const ok = _quizState.answers[i] === q.c;
    return `<div style="margin-bottom:14px;padding:10px;background:${ok ? "#f0faf4" : "#fef5f5"};border-left:3px solid ${ok ? "#4a7c59" : "#c0392b"}">
<div style="font-size:.8rem;font-weight:600;color:var(--ink);margin-bottom:4px">${q.q}</div>
<div style="font-size:.75rem;color:${ok ? "#4a7c59" : "#c0392b"}">${ok ? "✓" : "✗"} ${q.opts[q.c]}</div>
<div style="font-size:.73rem;color:var(--muted);margin-top:4px;font-style:italic">${q.e}</div>
</div>`;
  })
  .join("")}
<button onclick="_quizState={answers:[],done:false};renderCourseModule()" style="padding:7px 16px;border:1px solid var(--border);background:var(--card-bg);cursor:pointer;font-size:.78rem;font-family:inherit;margin-top:6px">Recommencer</button>
`;
  }
  return (
    questions
      .map(
        (q, i) => `
<div style="margin-bottom:14px" id="cq-${i}">
<div style="font-size:.8rem;font-weight:600;color:var(--ink);margin-bottom:8px">${i + 1}. ${q.q}</div>
${q.opts
  .map(
    (o, j) => `
<button onclick="answerCourseQ(${i},${j},${q.c})"
style="display:block;width:100%;text-align:left;padding:7px 12px;border:1px solid var(--border);background:var(--card-bg);margin-bottom:5px;cursor:pointer;font-size:.76rem;font-family:inherit;transition:background .15s"
onmouseover="this.style.background='var(--cream)'" onmouseout="this.style.background='white'">
${String.fromCharCode(65 + j)}. ${o}
</button>`,
  )
  .join("")}
</div>`,
      )
      .join("") +
    `
<button onclick="submitCourseQuiz(${questions.length})"
style="padding:8px 18px;border:none;background:${color};color:white;cursor:pointer;font-size:.8rem;font-family:inherit;margin-top:6px">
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
        ? "#f0faf4"
        : j === answer && answer !== correct
          ? "#fef5f5"
          : "white";
    b.style.borderColor =
      j === correct
        ? "#4a7c59"
        : j === answer && answer !== correct
          ? "#c0392b"
          : "var(--border)";
    b.disabled = true;
  });
}
function submitCourseQuiz(n) {
  _quizState.done = true;
  renderCourseModule();
}
