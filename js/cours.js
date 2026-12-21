function buildFicheSelects() {
  const sel = document.getElementById("fiche-tid");
  if (!sel.options.length || sel.options[0].value === "") {
    sel.innerHTML =
      '<option value="">-- Choisir --</option>' +
      THEMES.map(
        (t) => `<option value="${t.id}">${t.icon} ${t.name}</option>`,
      ).join("");
  }
}
function showFiche() {
  const tid = document.getElementById("fiche-tid").value;
  const lvl = document.getElementById("fiche-lvl").value;
  if (!tid) {
    alert("Choisissez un thème.");
    return;
  }
  const container = document.getElementById("fiches-list");
  const t = THEMES[+tid];
  const content = getFicheContent(tid, lvl);
  container.innerHTML = `
<div class="fiche-card">
<div class="fiche-hdr" onclick="this.nextElementSibling.classList.toggle('open');this.setAttribute('aria-expanded',this.nextElementSibling.classList.contains('open'))" role="button" tabindex="0" aria-expanded="true" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}">
<span class="fiche-hdr-title">${t.icon} ${t.name} — ${LEVELS[+lvl].name}</span>
<span class="fiche-hdr-badge">▼ HORS LIGNE <span class="fiche-offline-badge">✓ local</span></span>
</div>
<div class="fiche-body open">${content}</div>
</div>`;
  setTimeout(function () {
    linkifyGlossary(container);
  }, 50);
}
function exportAllCours() {
  let txt = "GéoSciences Quiz — Fiches de cours\n" + "=".repeat(40) + "\n\n";
  THEMES.forEach((t) => {
    txt += `\n## ${t.icon} ${t.name}\n${getFicheContent(t.id)
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()}\n`;
  });
  const blob = new Blob([txt], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "fiches_cours_geo.txt";
  a.click();
}
