// Chargement à la demande. Les fichiers d'un lot sont déclarés dans index.html par
// les attributs data-pack et data-src. Dans la version autonome, build.py les
// remplace par leur contenu : le lot est alors déjà présent.
const packLoads = {};
const packInit = {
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
        : "Ce contenu n'a pas pu être téléchargé. Vérifiez votre connexion. ";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn-s";
      retry.textContent = en ? "Try again" : "Réessayer";
      retry.onclick = () => withPack(name, box, show);
      wait.append(retry);
    },
  );
}
