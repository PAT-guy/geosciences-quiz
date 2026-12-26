// Séries de questions à partager. Tout tient dans l'adresse : #serie=00-012.05-803
// Un code est l'identifiant de la question sans sa langue ; chacun lit donc la
// série dans la langue de son site.
const SERIES_MAX = 60;
const PUBLIC_URL = "https://pat-guy.github.io/geosciences-quiz/";
const chosenCodes = new Set();
const questionCode = (q) => q.uid.slice(3);

function seriesLink(codes) {
  // Le fichier autonome n'a pas d'adresse publique : renvoyer vers le site.
  const base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : PUBLIC_URL;
  return `${base}#serie=${codes.join(".")}`;
}
async function copySeries(codes, status) {
  const en = state.lang === "en";
  const link = seriesLink(codes);
  try {
    await navigator.clipboard.writeText(link);
    status.textContent = en ? "Link copied. Paste it in a message." : "Lien copié. Colle-le dans un message.";
  } catch (e) {
    prompt(en ? "Copy this link:" : "Copie ce lien :", link);
  }
}
function openSeries() {
  const codes = [...new Set(location.hash.slice("#serie=".length).split("."))].slice(0, SERIES_MAX);
  // Remplacer l'adresse : sinon Retour relancerait la série sans fin.
  try {
    history.replaceState(null, "", location.pathname + location.search);
  } catch (e) {}
  const bank = new Map(questionList(QDB).map((q) => [questionCode(q), q]));
  const qs = codes.map((code) => bank.get(code)).filter(Boolean);
  const en = state.lang === "en";
  if (!qs.length) {
    go("home");
    alert(en ? "This link contains no known question." : "Ce lien ne contient aucune question connue.");
    return;
  }
  const missing = codes.length - qs.length;
  startQuizWith(
    qs,
    "serie",
    svgIcon("link") + (en ? " Shared set" : " Série partagée"),
    !missing
      ? en ? "Shared set" : "Série partagée"
      : en
        ? `Shared set · ${missing} unavailable question${missing > 1 ? "s" : ""}`
        : `Série partagée · ${missing} question${missing > 1 ? "s" : ""} indisponible${missing > 1 ? "s" : ""}`,
  );
}

function renderShare() {
  const theme = document.getElementById("share-tid");
  const level = document.getElementById("share-lvl");
  const [tid, lvl] = [theme.value || "0", level.value || "0"];
  theme.replaceChildren(...THEMES.map((t) => new Option(t.name, t.id)));
  level.replaceChildren(...LEVELS.map((l, i) => new Option(l.name, i)));
  theme.value = tid;
  level.value = lvl;
  theme.onchange = level.onchange = drawShareList;
  drawShareList();
}
function shareList() {
  return QDB[document.getElementById("share-tid").value]?.[document.getElementById("share-lvl").value] || [];
}
function drawShareList() {
  const en = state.lang === "en";
  document.getElementById("share-list").replaceChildren(
    ...shareList().map((q) => {
      const row = document.createElement("li");
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = questionCode(q);
      box.onchange = () => {
        if (box.checked) chosenCodes.add(box.value);
        else chosenCodes.delete(box.value);
        updateShare();
      };
      const text = document.createElement("span");
      text.textContent = q.q;
      label.append(box, text);
      const answer = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = en ? "Answer" : "Réponse";
      const right = document.createElement("p");
      right.innerHTML = correctText(q);
      answer.append(summary, right);
      row.append(label, answer);
      return row;
    }),
  );
  updateShare();
}
function updateShare() {
  const en = state.lang === "en";
  const n = chosenCodes.size;
  const full = n >= SERIES_MAX;
  document.getElementById("share-count").textContent =
    (en ? `${n} question${n === 1 ? "" : "s"} selected` : `${n} question${n > 1 ? "s" : ""} choisie${n > 1 ? "s" : ""}`) +
    (full ? (en ? " (maximum)" : " (maximum atteint)") : "");
  document.querySelectorAll("#share-list input").forEach((box) => {
    box.checked = chosenCodes.has(box.value);
    box.disabled = full && !box.checked;
  });
  for (const id of ["share-copy", "share-try", "share-clear"]) document.getElementById(id).disabled = !n;
  document.getElementById("share-random").disabled = full || shareList().every((q) => chosenCodes.has(questionCode(q)));
  document.getElementById("share-status").textContent = "";
}
function shareRandom() {
  const free = shuf(shareList().map(questionCode).filter((code) => !chosenCodes.has(code)));
  free.slice(0, Math.min(5, SERIES_MAX - chosenCodes.size)).forEach((code) => chosenCodes.add(code));
  updateShare();
}
function shareClear() {
  chosenCodes.clear();
  updateShare();
}
function shareTry() {
  const bank = new Map(questionList(QDB).map((q) => [questionCode(q), q]));
  const qs = [...chosenCodes].map((code) => bank.get(code)).filter(Boolean);
  const name = state.lang === "en" ? "Shared set" : "Série partagée";
  if (qs.length) startQuizWith(qs, "serie", `${svgIcon("link")} ${name}`, name);
}
