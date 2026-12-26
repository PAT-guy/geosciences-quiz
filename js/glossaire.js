function normLetter(s) {
  return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();
}
const GLOSS_PAGE = 40;
let glossShown = GLOSS_PAGE;
function renderGlossary(filter = "") {
  const countEl = document.getElementById("glossary-count-page");
  if (countEl) countEl.textContent = GLOSSARY.length;
  const azEl = document.getElementById("gloss-az");
  if (azEl) {
    const present = new Set(GLOSSARY.map((g) => normLetter(g.t)));
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const active = window._glossLetter || "";
    azEl.innerHTML =
      `<button class="chip${active ? "" : " on"}" onclick="setGlossLetter('')">${state.lang === "en" ? "All" : "Tous"}</button>` +
      letters
        .map((l) => {
          const has = present.has(l);
          const isActive = active === l;
          return `<button ${has ? `onclick="setGlossLetter('${l}')"` : "disabled"} class="chip${isActive ? " on" : ""}">${l}</button>`;
        })
        .join("");
  }
  const letterFilter = window._glossLetter || "";
  const list = GLOSSARY.filter(
    (g) =>
      (!filter ||
        g.t.toLowerCase().includes(filter.toLowerCase()) ||
        g.d.toLowerCase().includes(filter.toLowerCase()) ||
        g.c.toLowerCase().includes(filter.toLowerCase())) &&
      (!letterFilter || normLetter(g.t) === letterFilter),
  )
    .slice()
    .sort((a, b) => a.t.localeCompare(b.t, "fr", { sensitivity: "base" }));
  const more = document.getElementById("gloss-more");
  const left = list.length - glossShown;
  more.hidden = left <= 0;
  more.textContent = state.lang === "en" ? `Show more terms (${left} left)` : `Afficher la suite (${left} terme${left > 1 ? "s" : ""})`;
  if (!list.length) {
    document.getElementById("gloss-list").textContent =
      state.lang === "en" ? "No term found." : "Aucun terme trouvé.";
    return;
  }
  document.getElementById("gloss-list").innerHTML = list
    .slice(0, glossShown)
    .map(
      (g) => `
<div class="gloss-entry">
<div class="gloss-term">${g.t}<span class="gloss-tag">${g.c}</span></div>
<div class="gloss-def">${g.d}</div>
</div>`,
    )
    .join("");
}
function setGlossLetter(l) {
  window._glossLetter = l;
  filterGloss();
}
function moreGlossary() {
  glossShown += GLOSS_PAGE;
  renderGlossary(document.getElementById("gloss-q").value);
}
function filterGloss() {
  glossShown = GLOSS_PAGE;
  renderGlossary(document.getElementById("gloss-q").value);
}
