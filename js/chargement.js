// Chargement à la demande. Les fichiers d'un lot sont déclarés dans index.html par
// les attributs data-pack et data-src. Dans la version autonome, build.py les
// remplace par leur contenu : le lot est alors déjà présent.
const packLoads = {};
const packInit = {
  suite: () => addExercises(EXERCICES, "fr", QDB),
  en: () => addExercises(EXERCICES, "en", QDB_EN),
};
const packStarted = new Set();
function packReady(name) {
  if (packStarted.has(name)) return true;
  if (document.querySelector(`script[data-pack="${name}"][data-src]`)) return false;
  packStarted.add(name);
  packInit[name]?.();
  return true;
}
function loadPack(name) {
  if (packReady(name)) return Promise.resolve();
  const nodes = [...document.querySelectorAll(`script[data-pack="${name}"][data-src]`)];
  packLoads[name] ??= Promise.all(
    nodes.map(
      (node) =>
        new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = node.dataset.src;
          // Exécuter dans l'ordre de index.html, quel que soit l'ordre d'arrivée.
          script.async = false;
          script.onload = () => {
            // Retirée une fois lue : une nouvelle tentative ne reprend que le reste.
            node.remove();
            resolve();
          };
          script.onerror = () => {
            script.remove();
            reject(new Error(`${script.src} : chargement impossible`));
          };
          document.head.append(script);
        }),
    ),
  )
    .then(() => {
      packReady(name);
    })
    .finally(() => delete packLoads[name]);
  return packLoads[name];
}
// Lots dont le contenu existe dans chaque langue.
function langPack(name) {
  return `${name}-${state.lang === "en" ? "en" : "fr"}`;
}
// Exécute show() tout de suite si le lot est là. Sinon, affiche l'attente dans box,
// puis le contenu, ou un bouton pour réessayer.
function withPack(name, box, show) {
  if (packReady(name)) return show();
  const en = state.lang === "en";
  const wait = document.createElement("p");
  wait.className = "pack-wait";
  wait.setAttribute("role", "status");
  wait.textContent = en ? "Loading…" : "Chargement…";
  box.replaceChildren(wait);
  // Une autre demande a pu remplacer le contenu entre-temps.
  const current = () => wait.isConnected;
  loadPack(name).then(
    () => {
      if (!current()) return;
      show();
      // go() a déjà traduit la page : traduire aussi ce qui arrive ensuite.
      translateNode(box);
    },
    () => {
      if (!current()) return;
      wait.textContent = en
        ? "This content could not be downloaded. Check your connection. "
        : "Ce contenu n'a pas pu être téléchargé. Vérifie ta connexion. ";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn-s";
      retry.textContent = en ? "Try again" : "Réessayer";
      retry.onclick = () => withPack(name, box, show);
      wait.append(retry);
    },
  );
}

// Lot « suite » : les questions, les données et les sections autres que l'accueil.
// L'accueil s'affiche sans l'attendre ; il est demandé aussitôt après. Une action
// lancée avant son arrivée est exécutée dès qu'il est prêt.
let suiteOpen = false;
let suiteLoad = null;
let suiteAction = null;
function savedEnglish() {
  try {
    return localStorage.getItem("lang") === "en";
  } catch (e) {
    return false;
  }
}
function openSuite() {
  suiteLoad ??= loadPack("suite")
    // Un échec est signalé plus bas par setLanguage(), qui réessaie.
    .then(() => savedEnglish() && loadPack("en").catch(() => {}))
    .then(() => {
      suiteOpen = true;
      if (historyPending) restoreQuestionHistory();
      updateContentCounts();
      // La langue d'abord : les actions en attente s'exécutent ensuite dedans.
      if (savedEnglish()) {
        addressReady = false;
        setLanguage("en");
        addressReady = true;
      }
      renderResume();
      renderPending();
    })
    .catch((error) => {
      suiteLoad = null;
      throw error;
    });
  return suiteLoad;
}
function whenSuite(action) {
  suiteAction = action;
  const bar = document.getElementById("suite-wait");
  const text = bar.firstElementChild;
  const retry = bar.lastElementChild;
  // La langue enregistrée n'est appliquée qu'une fois le lot anglais chargé.
  const en = state.lang === "en" || savedEnglish();
  retry.hidden = true;
  text.textContent = en ? "Loading questions…" : "Chargement des questions…";
  bar.hidden = false;
  openSuite().then(
    () => {
      bar.hidden = true;
      const run = suiteAction;
      suiteAction = null;
      run?.();
    },
    () => {
      text.textContent = en
        ? "The questions could not be downloaded. Check your connection."
        : "Les questions n'ont pas pu être téléchargées. Vérifie ta connexion.";
      retry.textContent = en ? "Try again" : "Réessayer";
      retry.onclick = () => whenSuite(suiteAction);
      retry.hidden = false;
    },
  );
}
// Points d'entrée accessibles depuis l'accueil, le menu ou l'en-tête.
function gateSuite() {
  for (const name of ["go", "startTheme", "startSession", "resumeLast", "startSurprise", "startMicroQuiz", "resumeQuiz", "setLanguage", "toggleLanguage"]) {
    const original = window[name];
    window[name] = (...args) => {
      // Revenir à l'accueil annule l'action en attente.
      if (!suiteOpen && name === "go" && args[0] === "home") {
        suiteAction = null;
        return original(...args);
      }
      return suiteOpen ? original(...args) : whenSuite(() => original(...args));
    };
  }
}
