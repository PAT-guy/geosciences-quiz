function normLetter(s) {
  return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();
}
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
  document.getElementById("gloss-list").innerHTML = list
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
function filterGloss() {
  renderGlossary(document.getElementById("gloss-q").value);
}
