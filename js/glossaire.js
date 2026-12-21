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
      `<button onclick="setGlossLetter('')" style="padding:4px 9px;border:1px solid var(--lt-border);background:${active === "" ? "var(--surface-dark)" : "var(--card-bg)"};color:${active === "" ? "var(--gold)" : "var(--ink)"};font-size:.7rem;cursor:pointer;font-family:inherit">Tous</button>` +
      letters
        .map((l) => {
          const has = present.has(l);
          const isActive = active === l;
          return `<button ${has ? `onclick="setGlossLetter('${l}')"` : "disabled"} style="min-width:24px;padding:4px 6px;border:1px solid var(--lt-border);background:${isActive ? "var(--surface-dark)" : "var(--card-bg)"};color:${isActive ? "var(--gold)" : has ? "var(--ink)" : "var(--lt-border)"};font-size:.7rem;cursor:${has ? "pointer" : "default"};font-family:inherit;opacity:${has ? 1 : 0.4}">${l}</button>`;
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
