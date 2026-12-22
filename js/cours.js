function buildFicheSelects() {
  const sel = document.getElementById("fiche-tid");
  const levels = document.getElementById("fiche-lvl");
  LEVELS.forEach((level, i) => { levels.options[i].textContent = level.name; });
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
<span class="fiche-hdr-badge" aria-hidden="true">⌄</span>
</div>
<div class="fiche-body open">
<details class="guide" open><summary>${guideTitle()}</summary>${guideBody(tid)}</details>
${content}</div>
</div>`;
  setTimeout(function () {
    linkifyGlossary(container);
  }, 50);
}
function exportAllCours() {
  let txt = "GéoSciences Quiz — Fiches de cours\n" + "=".repeat(40) + "\n\n";
  THEMES.forEach((t) => {
    txt += `\n## ${t.icon} ${t.name}\n${(getFicheContent(t.id) + " " + guideBody(t.id))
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

function guideTitle() {
  return state.lang === "en" ? "Techniques and equipment" : "Techniques et matériel";
}

function guideBody(tid) {
  const en = state.lang === "en";
  const [goal, ...fields] = PRACTICAL_GUIDES[tid][en ? "en" : "fr"];
  const labels = en
    ? ["Equipment", "Method", "Worked example", "What to check"]
    : ["Matériel", "Méthode", "Exemple", "Point de vigilance"];
  return `<h3>${goal}</h3><div class="practice-layout">${practicalFigure(tid)}<dl>${fields.map((field, i) =>
    `<div><dt>${labels[i]}</dt><dd>${field}</dd></div>`
  ).join("")}</dl></div>${EQUIPMENT_DETAILS[tid] ? `<details class="equipment-details"><summary>${en ? "Choose equipment and interpret measurements" : "Choisir le matériel et interpréter les mesures"}</summary><dl>${EQUIPMENT_DETAILS[tid][en ? "en" : "fr"].map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join("")}</dl></details>` : ""}`;
}
