// Quiz en cours : enregistré à chaque étape, pour le reprendre après un
// rechargement ou un départ. Une seule série à la fois, la dernière ouverte.
const PENDING_KEY = "geo_quiz";
const PENDING_DAYS = 7;
let pendingLabel = { title: "", badge: "" };

// Une question est réduite à son identifiant et à son tirage.
function packQuestion(q) {
  const { uid, tid, lvl, fromErrors, vals, start } = q;
  return { uid, tid, lvl, fromErrors, vals, start, opts: q.type ? undefined : q.opts };
}
// Renvoie null si la banque a changé depuis : l'ordre des choix ne correspondrait plus.
function unpackQuestion(saved, bank) {
  const { opts, vals, start, ...extra } = saved;
  const q = bank.get(saved.uid);
  if (!q) return null;
  const place = Object.fromEntries(Object.entries(extra).filter(([, value]) => value !== undefined));
  if (q.type === "num") return vals ? { ...instantiate(q, vals), ...place } : null;
  if (q.type) {
    const size = (q.items || q.pairs).length;
    return start?.length === size ? { ...q, ...place, start } : null;
  }
  const right = q.opts[q.c ?? q.correct];
  if (opts?.length !== q.opts.length || !q.opts.every((o) => opts.includes(o))) return null;
  return { ...q, ...place, opts, c: opts.indexOf(right) };
}
// next : indice de la prochaine question à montrer.
function savePendingQuiz(next = state.cur.idx) {
  const { tid, lvl, qs, score, mode, missed = [], answers, flags, deadline, done } = state.cur;
  if (done || !qs.length || qs.some((q) => !q.uid)) return;
  try {
    localStorage.setItem(
      PENDING_KEY,
      JSON.stringify({
        tid, lvl, idx: next, score, mode, answers, deadline,
        flags: flags && [...flags],
        missed: missed.map((q) => q.uid),
        qs: qs.map(packQuestion),
        lang: state.lang,
        ts: Date.now(),
        ...pendingLabel,
      }),
    );
  } catch (e) {
    // Stockage plein ou refusé : save() prévient déjà.
  }
}
function clearPendingQuiz() {
  try {
    localStorage.removeItem(PENDING_KEY);
  } catch (e) {}
}
function readPendingQuiz() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(PENDING_KEY));
  } catch (e) {}
  if (!saved || !Array.isArray(saved.qs) || !saved.qs.length || saved.lang !== state.lang) return null;
  if (!(Date.now() - saved.ts < PENDING_DAYS * 86400000)) return null;
  // Rien n'a été répondu : reprendre n'apporterait rien.
  if (saved.mode === "exam" ? !saved.deadline && !saved.answers?.some((a) => a != null) : !saved.idx) return null;
  return saved;
}
function pendingQuiz() {
  const saved = readPendingQuiz();
  if (!saved) return null;
  const bank = new Map(questionList(QDB).map((q) => [q.uid, q]));
  const qs = saved.qs.map((q) => unpackQuestion(q, bank));
  if (qs.includes(null)) return null;
  const { tid, lvl, idx, score, mode, answers, deadline } = saved;
  const missed = qs.filter((q) => saved.missed?.includes(q.uid));
  const cur = { tid, lvl, idx, qs, score, mode, missed, done: false };
  if (mode === "exam") Object.assign(cur, { answers, flags: new Set(saved.flags), deadline });
  return { cur, title: saved.title, badge: saved.badge };
}
function resumeQuiz() {
  const saved = pendingQuiz();
  if (!saved) {
    // Remplacer l'adresse : sinon Retour ramènerait ici, puis à l'accueil, sans fin.
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {}
    return go("home");
  }
  const { cur, title, badge } = saved;
  if (cur.mode === "exam") return openExam(cur, title);
  if (cur.tid >= 0) {
    openThemeQuiz(cur.tid);
    showLevel(cur.lvl);
    state.cur = cur;
    document.getElementById("res-box").style.display = "none";
    document.getElementById("q-area").style.display = "block";
    return renderQ();
  }
  openQuiz(cur, title, badge);
}
function renderPending() {
  const button = document.getElementById("pending-btn");
  const saved = packReady("suite") ? pendingQuiz() : null;
  button.hidden = !saved;
  if (!saved) return;
  const en = state.lang === "en";
  const { mode, tid, idx, qs, deadline } = saved.cur;
  const exam = mode === "exam";
  document.getElementById("pending-name").textContent = exam
    ? en ? "Resume the mock exam" : "Reprendre l'examen"
    : en ? "Resume the quiz" : "Reprendre le quiz";
  const at = `Question ${Math.min(idx + 1, qs.length)} ${en ? "of" : "sur"} ${qs.length}`;
  const left = deadline && Math.ceil((deadline - Date.now()) / 60000);
  const detail = !exam
    ? tid >= 0 ? THEMES[tid].name : ""
    : !deadline
      ? ""
      : left > 0
        ? en ? `${left} min left` : `encore ${left} min`
        : en ? "time is up, see the result" : "temps écoulé, voir le résultat";
  document.getElementById("pending-desc").textContent = [at, detail].filter(Boolean).join(" · ");
}

// La progression n'existe que dans ce navigateur : lui demander de la conserver,
// puis proposer un export tous les quinze quiz terminés.
const EXPORT_EVERY = 15;
function protectProgress() {
  navigator.storage?.persist?.().catch(() => {});
  let count = 0;
  try {
    count = (Number(localStorage.getItem("geo_sans_export")) || 0) + 1;
    localStorage.setItem("geo_sans_export", count);
  } catch (e) {}
  const box = document.getElementById("r-export");
  box.hidden = !count || count % EXPORT_EVERY !== 0;
  if (box.hidden) return;
  const en = state.lang === "en";
  const text = document.createElement("p");
  text.textContent = en
    ? "Your progress exists only in this browser. Export it to keep a copy."
    : "Ta progression n'existe que dans ce navigateur. Exporte-la pour en garder une copie.";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn-s";
  button.textContent = en ? "Export my progress" : "Exporter ma progression";
  button.onclick = () => {
    exportData();
    box.hidden = true;
  };
  box.replaceChildren(text, button);
}

// Une adresse par section : #glossary, #careers… Le bouton Retour revient à la
// section précédente au lieu de quitter le site.
let addressReady = false;
function sectionOfAddress() {
  const name = location.hash.slice(1);
  if (!name) return "home";
  return /^[a-z0-9-]+$/.test(name) && (name === "quiz" || document.getElementById("nb-" + name)) && document.getElementById("s-" + name)
    ? name
    : null;
}
function recordAddress(section) {
  if (!addressReady || sectionOfAddress() === section) return;
  try {
    history.pushState(null, "", section === "home" ? location.pathname + location.search : "#" + section);
  } catch (e) {
    // Fichier autonome ouvert dans un navigateur qui refuse : sans conséquence.
  }
}
function openAddress() {
  if (location.hash.startsWith("#serie=")) return whenSuite(() => openSeries());
  const section = sectionOfAddress();
  if (section === "quiz") resumeQuiz();
  else if (section) go(section);
}
function startAddress() {
  addressReady = true;
  if (location.hash) openAddress();
  window.addEventListener("popstate", openAddress);
}

// Imprimer aussi le contenu des blocs repliés de la page affichée.
let printOpened = [];
window.addEventListener("beforeprint", () => {
  printOpened = [...document.querySelectorAll("main details:not([open])")].filter((el) => el.checkVisibility?.() ?? true);
  printOpened.forEach((el) => (el.open = true));
});
window.addEventListener("afterprint", () => {
  printOpened.forEach((el) => (el.open = false));
  printOpened = [];
});
