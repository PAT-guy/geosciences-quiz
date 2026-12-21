function renderMinerals() {
  const GROUP_COLORS = {
    Tectosilicate: "#2c6e8a",
    Phyllosilicate: "#4a7c59",
    Inosilicate: "#5c7a2c",
    Sorosilicate: "#7a5c9e",
    Cyclosilicate: "#b87020",
    Nésosilicate: "#8b1a1a",
    Nesosilicate: "#8b1a1a",
    Carbonate: "#5c3d1e",
    Sulfate: "#8a6e2c",
    Sulfure: "#4a4a4a",
    Sulfide: "#4a4a4a",
    Oxyde: "#7a2c2c",
    Oxide: "#7a2c2c",
    "Oxyde/hydroxyde": "#8a4a2c",
    "Oxide/hydroxide": "#8a4a2c",
    Halogénure: "#2c5c7a",
    Halide: "#2c5c7a",
    "Élément natif": "#b8933a",
    "Native element": "#b8933a",
    Phosphate: "#6a4a9e",
    Borate: "#2c8a6e",
  };
  const groups = {};
  MINERALS.forEach((m) => {
    const g = m.g || "Autre";
    if (!groups[g]) groups[g] = [];
    groups[g].push(m);
  });
  const wrap = document.getElementById("min-grid");
  const container = wrap.parentElement;
  const _EN_min = state.lang === "en";
  if (!document.getElementById("min-search-bar")) {
    const filterDiv = document.createElement("div");
    filterDiv.id = "min-search-bar";
    filterDiv.style.cssText =
      "display:flex;gap:9px;margin-bottom:14px;flex-wrap:wrap;align-items:flex-end";
    filterDiv.innerHTML = `
<div style="flex:1;min-width:180px">
<label>${_EN_min ? "Search" : "Rechercher"}</label>
<input type="text" id="min-search" placeholder="${_EN_min ? "Name, formula, color, system…" : "Nom, formule, couleur, système…"}" style="width:100%;padding:7px 10px;border:1.5px solid var(--border);font-size:.82rem" oninput="filterMinerals()">
</div>
<div><label>${_EN_min ? "Group" : "Groupe"}</label>
<select id="min-group" onchange="filterMinerals()" style="min-width:150px">
<option value="">${_EN_min ? "All groups" : "Tous les groupes"}</option>
${[...new Set(MINERALS.map((m) => m.g).filter(Boolean))]
  .sort()
  .map((g) => `<option value="${g}">${g}s</option>`)
  .join("")}
</select>
</div>
<div style="font-family:'JetBrains Mono',monospace;font-size:.66rem;color:var(--muted);padding-bottom:8px" id="min-count"></div>`;
    container.insertBefore(filterDiv, wrap);
  }
  const _msBar = document.getElementById("min-search-bar");
  if (_msBar) {
    const _lbl = _msBar.querySelectorAll("label");
    if (_lbl[0]) _lbl[0].textContent = _EN_min ? "Search" : "Rechercher";
    if (_lbl[1]) _lbl[1].textContent = _EN_min ? "Group" : "Groupe";
    const _srch = document.getElementById("min-search");
    if (_srch)
      _srch.placeholder = _EN_min
        ? "Name, formula, color, system…"
        : "Nom, formule, couleur, système…";
    const _grpSel = document.getElementById("min-group");
    if (_grpSel) {
      const _curVal = _grpSel.value;
      _grpSel.innerHTML = `<option value="">${_EN_min ? "All groups" : "Tous les groupes"}</option>
${[...new Set(MINERALS.map((m) => m.g).filter(Boolean))]
  .sort()
  .map((g) => `<option value="${g}">${g}s</option>`)
  .join("")}`;
      if ([...new Set(MINERALS.map((m) => m.g))].includes(_curVal))
        _grpSel.value = _curVal;
    }
  }
  renderMinGrid(MINERALS);
}
function filterMinerals() {
  const q = (document.getElementById("min-search")?.value || "").toLowerCase();
  const g = document.getElementById("min-group")?.value || "";
  const filtered = MINERALS.filter((m) => {
    const matchG = !g || m.g === g;
    const matchQ =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.f.toLowerCase().includes(q) ||
      (m.col || "").toLowerCase().includes(q) ||
      (m.sys || "").toLowerCase().includes(q) ||
      (m.g || "").toLowerCase().includes(q) ||
      (m.m || "").toLowerCase().includes(q) ||
      (m.use || "").toLowerCase().includes(q);
    return matchG && matchQ;
  });
  renderMinGrid(filtered);
}
function renderMinGrid(list) {
  const GROUP_COLORS = {
    Tectosilicate: "#2c6e8a",
    Phyllosilicate: "#4a7c59",
    Inosilicate: "#5c7a2c",
    Sorosilicate: "#7a5c9e",
    Cyclosilicate: "#b87020",
    Nésosilicate: "#8b1a1a",
    Nesosilicate: "#8b1a1a",
    Carbonate: "#5c3d1e",
    Sulfate: "#8a6e2c",
    Sulfure: "#4a4a4a",
    Sulfide: "#4a4a4a",
    Oxyde: "#7a2c2c",
    Oxide: "#7a2c2c",
    "Oxyde/hydroxyde": "#8a4a2c",
    "Oxide/hydroxide": "#8a4a2c",
    Halogénure: "#2c5c7a",
    Halide: "#2c5c7a",
    "Élément natif": "#b8933a",
    "Native element": "#b8933a",
    Phosphate: "#6a4a9e",
    Borate: "#2c8a6e",
  };
  const ctr = document.getElementById("min-count");
  if (ctr)
    ctr.textContent =
      state.lang === "en"
        ? list.length + " mineral" + (list.length > 1 ? "s" : "") + " shown"
        : list.length +
          (list.length > 1 ? " minéraux" : " minéral") +
          " affiché" +
          (list.length > 1 ? "s" : "");
  document.getElementById("min-grid").innerHTML = list
    .map((m, i) => {
      const col = GROUP_COLORS[m.g] || "#5c3d1e";
      return `<div class="min-card" style="border-top-color:${col}" onclick="showMin(${MINERALS.indexOf(m)})" role="button" tabindex="0" aria-label="Détails du minéral ${m.name}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showMin(${MINERALS.indexOf(m)})}">
<div class="min-name">${m.name}</div>
<div class="min-props" style="font-size:.65rem">${m.f}<br>
<span style="color:${col};font-size:.6rem">${m.g || ""}</span><br>
${m.col}
</div>
<div class="min-hard">Mohs : ${m.h} · ${m.sys}</div>
</div>`;
    })
    .join("");
  document.getElementById("min-det").style.display = "none";
}
// Icônes de faciès cristallins par minéral (habit réel), plus précises que la simple
// forme du système cristallin. Clé sur la formule chimique (invariante FR/EN) plutôt
// que sur le nom (traduit en anglais), pour rester correct dans les deux langues.
const MINERAL_HABIT_RULES = [
  [(m) => m.g === "Phyllosilicate", "PLATY"],
  [(m) => /O₂₂\(OH\)/.test(m.f || ""), "AMPH"],
  [(m) => m.g === "Inosilicate", "PYX"],
  [(m) => m.f === "NaCl", "HOPPER"],
  [(m) => m.f === "FeS₂" && m.sys === "Cubique", "CUBESTRIA"],
  [(m) => m.f === "ZnS", "TETRA"],
  [(m) => ["Au", "Ag", "Cu"].includes(m.f) && m.sys === "Cubique", "DENDRITE"],
  [
    (m) =>
      m.sys === "Cubique" &&
      ["C", "Fe₃O₄", "CaF₂", "MgAl₂O₄", "FeCr₂O₄", "UO₂"].includes(m.f),
    "OCTA",
  ],
  [(m) => /Si₃O₁₂$/.test(m.f || ""), "DODECA"],
  [
    (m) =>
      ["SiO₂", "Be₃Al₂Si₆O₁₈", "NaAlSiO₄"].includes(m.f) ||
      /^Ca₅\(PO₄\)₃/.test(m.f || ""),
    "HEXPRISM",
  ],
  [(m) => m.f === "NaFe₃Al₆Si₆O₁₈(BO₃)₃(OH)₄", "TOURM"],
  [(m) => ["ZrSiO₄", "SnO₂", "YPO₄"].includes(m.f), "DIPYR"],
  [
    (m) =>
      m.sys === "Trigonal" &&
      [
        "CaCO₃",
        "CaMg(CO₃)₂",
        "MgCO₃",
        "FeCO₃",
        "MnCO₃",
        "HgS",
        "KFe₃(SO₄)₂(OH)₆",
      ].includes(m.f),
    "RHOMBO",
  ],
  [
    (m) => m.sys === "Trigonal" && ["Al₂O₃", "Fe₂O₃", "FeTiO₃"].includes(m.f),
    "HEXBIPYR",
  ],
  [
    (m) =>
      ["CaSO₄·2H₂O", "BaSO₄", "SrSO₄"].includes(m.f) ||
      (m.f === "Al₂SiO₅" && m.sys === "Triclinique"),
    "BLADE",
  ],
  [(m) => ["Cu₂CO₃(OH)₂", "Cu₃(CO₃)₂(OH)₂"].includes(m.f), "BOTRYO"],
];
function mineralHabitId(m) {
  for (const [test, id] of MINERAL_HABIT_RULES) {
    if (test(m)) return id;
  }
  return null;
}
function habitShapeSVG(id, c) {
  const V = 'viewBox="0 0 80 80" width="80" height="80"';
  switch (id) {
    case "PLATY": // Phyllosilicates : empilement de feuillets (micas, argiles, talc, chlorite)
      return `<svg ${V}><g stroke="${c}" stroke-width="1.2" fill="${c}"><polygon points="14,54 66,54 58,44 6,44" opacity=".2"/><polygon points="14,42 66,42 58,32 6,32" opacity=".26"/><polygon points="14,30 66,30 58,20 6,20" opacity=".32"/><polygon points="14,18 66,18 58,8 6,8" opacity=".4"/></g></svg>`;
    case "PYX": // Pyroxènes : prisme + section de clivage à ~90°
      return `<svg ${V}><polygon points="28,4 52,4 58,12 58,66 32,66 26,58" fill="${c}" opacity=".13" stroke="${c}" stroke-width="1.4"/><line x1="28" y1="4" x2="58" y2="12" stroke="${c}" stroke-width=".8" opacity=".4"/><rect x="32" y="56" width="16" height="16" fill="none" stroke="${c}" stroke-width="1.3"/><line x1="32" y1="64" x2="48" y2="64" stroke="${c}" stroke-width="1"/><line x1="40" y1="56" x2="40" y2="72" stroke="${c}" stroke-width="1"/></svg>`;
    case "AMPH": // Amphiboles : prisme + section de clivage losangique à ~124°/56°
      return `<svg ${V}><polygon points="28,4 52,4 58,12 58,66 32,66 26,58" fill="${c}" opacity=".13" stroke="${c}" stroke-width="1.4"/><line x1="28" y1="4" x2="58" y2="12" stroke="${c}" stroke-width=".8" opacity=".4"/><polygon points="40,54 50,64 40,76 30,64" fill="none" stroke="${c}" stroke-width="1.3"/></svg>`;
    case "HOPPER": // Halite : cube à croissance en entonnoir (hopper crystal)
      return `<svg ${V}><polygon points="40,8 72,26 72,54 40,72 8,54 8,26" fill="${c}" opacity=".1" stroke="${c}" stroke-width="1.5"/><polygon points="40,8 72,26 40,44 8,26" fill="${c}" opacity=".2" stroke="${c}" stroke-width="1"/><polygon points="40,44 72,26 72,54 40,72" fill="${c}" opacity=".16" stroke="${c}" stroke-width="1"/><polygon points="40,44 8,26 8,54 40,72" fill="${c}" opacity=".12" stroke="${c}" stroke-width="1"/><polygon points="40,16 58,26 40,36 22,26" fill="none" stroke="${c}" stroke-width=".8" opacity=".6"/></svg>`;
    case "CUBESTRIA": // Pyrite : cube à faces striées
      return `<svg ${V}><polygon points="40,8 72,26 72,54 40,72 8,54 8,26" fill="${c}" opacity=".12" stroke="${c}" stroke-width="1.5"/><polygon points="40,8 72,26 40,44 8,26" fill="${c}" opacity=".26" stroke="${c}" stroke-width="1"/><polygon points="40,44 72,26 72,54 40,72" fill="${c}" opacity=".18" stroke="${c}" stroke-width="1"/><polygon points="40,44 8,26 8,54 40,72" fill="${c}" opacity=".14" stroke="${c}" stroke-width="1"/><line x1="18" y1="16" x2="62" y2="16" stroke="${c}" stroke-width=".6" opacity=".5"/><line x1="14" y1="22" x2="66" y2="22" stroke="${c}" stroke-width=".6" opacity=".5"/></svg>`;
    case "TETRA": // Sphalérite : tétraèdre
      return `<svg ${V}><polygon points="40,8 70,62 10,62" fill="${c}" opacity=".14" stroke="${c}" stroke-width="1.5"/><polygon points="40,8 70,62 40,62" fill="${c}" opacity=".26" stroke="${c}" stroke-width="1"/><line x1="40" y1="8" x2="40" y2="62" stroke="${c}" stroke-width="1"/></svg>`;
    case "DENDRITE": // Métaux natifs : habit dendritique/filiforme (Or, Argent, Cuivre)
      return `<svg ${V}><g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><line x1="40" y1="74" x2="40" y2="18"/><line x1="40" y1="56" x2="24" y2="42"/><line x1="40" y1="56" x2="56" y2="40"/><line x1="40" y1="40" x2="28" y2="26"/><line x1="40" y1="40" x2="52" y2="24"/><line x1="40" y1="24" x2="32" y2="12"/><line x1="40" y1="24" x2="48" y2="10"/></g></svg>`;
    case "OCTA": // Octaèdre (diamant, magnétite, fluorite, spinelle, chromite, uraninite)
      return `<svg ${V}><polygon points="40,6 74,40 40,74 6,40" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><line x1="40" y1="6" x2="40" y2="74" stroke="${c}" stroke-width="1"/><line x1="6" y1="40" x2="74" y2="40" stroke="${c}" stroke-width="1"/></svg>`;
    case "DODECA": // Grenats : dodécaèdre rhombique
      return `<svg ${V}><polygon points="40,6 58,14 70,30 70,50 58,66 40,74 22,66 10,50 10,30 22,14" fill="${c}" opacity=".14" stroke="${c}" stroke-width="1.3"/><line x1="40" y1="6" x2="40" y2="74" stroke="${c}" stroke-width=".7" opacity=".5"/><line x1="10" y1="30" x2="70" y2="50" stroke="${c}" stroke-width=".7" opacity=".5"/><line x1="10" y1="50" x2="70" y2="30" stroke="${c}" stroke-width=".7" opacity=".5"/><line x1="22" y1="14" x2="58" y2="66" stroke="${c}" stroke-width=".7" opacity=".5"/><line x1="58" y1="14" x2="22" y2="66" stroke="${c}" stroke-width=".7" opacity=".5"/></svg>`;
    case "HEXPRISM": // Prisme hexagonal à terminaison pyramidale (quartz, béryl, apatite, néphéline)
      return `<svg ${V}><polygon points="40,4 58,14 58,58 40,70 22,58 22,14" fill="${c}" opacity=".13" stroke="${c}" stroke-width="1.5"/><line x1="22" y1="14" x2="58" y2="14" stroke="${c}" stroke-width=".8" opacity=".5"/><polygon points="22,14 58,14 40,4" fill="${c}" opacity=".3" stroke="${c}" stroke-width="1"/></svg>`;
    case "TOURM": // Tourmaline : prisme trigonal strié verticalement
      return `<svg ${V}><polygon points="40,6 62,20 62,60 40,74 18,60 18,20" fill="${c}" opacity=".12" stroke="${c}" stroke-width="1.4"/><line x1="24" y1="18" x2="24" y2="62" stroke="${c}" stroke-width=".6" opacity=".45"/><line x1="32" y1="12" x2="32" y2="68" stroke="${c}" stroke-width=".6" opacity=".45"/><line x1="48" y1="12" x2="48" y2="68" stroke="${c}" stroke-width=".6" opacity=".45"/><line x1="56" y1="18" x2="56" y2="62" stroke="${c}" stroke-width=".6" opacity=".45"/></svg>`;
    case "DIPYR": // Bipyramide tétragonale (zircon, cassitérite, xénotime)
      return `<svg ${V}><polygon points="40,4 58,40 40,76 22,40" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.4"/><line x1="22" y1="40" x2="58" y2="40" stroke="${c}" stroke-width=".8" opacity=".5"/><polygon points="40,4 58,40 40,40 22,40" fill="${c}" opacity=".26"/></svg>`;
    case "RHOMBO": // Rhomboèdre (calcite, dolomite, magnésite, sidérite, rhodochrosite, cinabre, jarosite)
      return `<svg ${V}><polygon points="40,10 68,28 68,52 40,70 12,52 12,28" fill="${c}" opacity=".1" stroke="${c}" stroke-width="1.4"/><polygon points="40,10 68,28 40,46 12,28" fill="${c}" opacity=".28" stroke="${c}" stroke-width="1"/><polygon points="40,46 68,28 68,52 40,70" fill="${c}" opacity=".2" stroke="${c}" stroke-width="1"/><polygon points="40,46 12,28 12,52 40,70" fill="${c}" opacity=".14" stroke="${c}" stroke-width="1"/></svg>`;
    case "HEXBIPYR": // Bipyramide hexagonale en tonneau (corindon, hématite, ilménite)
      return `<svg ${V}><polygon points="40,6 60,24 60,56 40,74 20,56 20,24" fill="${c}" opacity=".13" stroke="${c}" stroke-width="1.4"/><line x1="40" y1="6" x2="40" y2="74" stroke="${c}" stroke-width=".7" opacity=".4"/><line x1="20" y1="24" x2="60" y2="24" stroke="${c}" stroke-width=".7" opacity=".4"/><line x1="20" y1="56" x2="60" y2="56" stroke="${c}" stroke-width=".7" opacity=".4"/></svg>`;
    case "BLADE": // Habit tabulaire/lamellaire (gypse, barytine, célestine, disthène)
      return `<svg ${V}><polygon points="22,74 34,6 60,10 48,78" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.4"/><line x1="34" y1="6" x2="48" y2="78" stroke="${c}" stroke-width=".6" opacity=".4"/></svg>`;
    case "BOTRYO": // Habit botryoïdal/mamelonné (malachite, azurite)
      return `<svg ${V}><g fill="${c}" stroke="${c}" stroke-width="1"><circle cx="24" cy="52" r="14" opacity=".2"/><circle cx="44" cy="44" r="17" opacity=".22"/><circle cx="60" cy="54" r="12" opacity=".18"/><circle cx="34" cy="65" r="11" opacity=".24"/><circle cx="54" cy="66" r="10" opacity=".2"/></g></svg>`;
    default:
      return "";
  }
}
function showMin(i) {
  const m = MINERALS[i];
  const GROUP_COLORS = {
    Tectosilicate: "#2c6e8a",
    Phyllosilicate: "#4a7c59",
    Inosilicate: "#5c7a2c",
    Sorosilicate: "#7a5c9e",
    Cyclosilicate: "#b87020",
    Nésosilicate: "#8b1a1a",
    Nesosilicate: "#8b1a1a",
    Carbonate: "#5c3d1e",
    Sulfate: "#8a6e2c",
    Sulfure: "#4a4a4a",
    Sulfide: "#4a4a4a",
    Oxyde: "#7a2c2c",
    Oxide: "#7a2c2c",
    "Oxyde/hydroxyde": "#8a4a2c",
    "Oxide/hydroxide": "#8a4a2c",
    Halogénure: "#2c5c7a",
    Halide: "#2c5c7a",
    "Élément natif": "#b8933a",
    "Native element": "#b8933a",
    Phosphate: "#6a4a9e",
    Borate: "#2c8a6e",
  };
  const col = GROUP_COLORS[m.g] || "#5c3d1e";
  const det = document.getElementById("min-det");
  det.style.display = "block";
  det.style.borderLeftColor = col;
  // Générer SVG cristal selon système cristallin
  function crystalSVG(sys, col) {
    const c = col || "#5c3d1e";
    const s = (sys || "").toLowerCase();
    if (s.includes("cubique") || s.includes("cubic"))
      return `<svg viewBox="0 0 80 80" width="80" height="80"><polygon points="40,8 72,26 72,54 40,72 8,54 8,26" fill="${c}" opacity=".18" stroke="${c}" stroke-width="1.5"/><polygon points="40,8 72,26 40,44 8,26" fill="${c}" opacity=".28" stroke="${c}" stroke-width="1"/><line x1="40" y1="44" x2="40" y2="72" stroke="${c}" stroke-width="1.5"/><line x1="40" y1="44" x2="72" y2="54" stroke="${c}" stroke-width="1"/><line x1="40" y1="44" x2="8" y2="54" stroke="${c}" stroke-width="1"/></svg>`;
    if (s.includes("hexagonal") || s.includes("trigonal"))
      return `<svg viewBox="0 0 80 80" width="80" height="80"><polygon points="40,6 68,22 68,58 40,74 12,58 12,22" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><polygon points="40,6 68,22 68,40 40,56 12,40 12,22" fill="${c}" opacity=".25" stroke="${c}" stroke-width="1"/><line x1="40" y1="6" x2="40" y2="74" stroke="${c}" stroke-width="1" stroke-dasharray="3,2" opacity=".4"/></svg>`;
    if (s.includes("monoclinique") || s.includes("monoclinic"))
      return `<svg viewBox="0 0 80 80" width="80" height="80"><polygon points="30,10 60,18 70,50 40,72 10,64 0,32" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><polygon points="30,10 60,18 70,28 40,20" fill="${c}" opacity=".3" stroke="${c}" stroke-width="1"/><line x1="40" y1="20" x2="70" y2="50" stroke="${c}" stroke-width="1"/><line x1="40" y1="20" x2="40" y2="72" stroke="${c}" stroke-width="1"/><line x1="40" y1="20" x2="10" y2="64" stroke="${c}" stroke-width="1"/></svg>`;
    if (s.includes("orthorhombique") || s.includes("orthorhombic"))
      return `<svg viewBox="0 0 80 80" width="80" height="80"><rect x="18" y="20" width="44" height="42" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><polygon points="18,20 62,20 75,8 31,8" fill="${c}" opacity=".25" stroke="${c}" stroke-width="1"/><polygon points="62,20 75,8 75,46 62,62" fill="${c}" opacity=".2" stroke="${c}" stroke-width="1"/></svg>`;
    if (s.includes("triclinique") || s.includes("triclinic"))
      return `<svg viewBox="0 0 80 80" width="80" height="80"><polygon points="25,15 65,22 72,55 32,68 10,42 15,18" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><polygon points="25,15 65,22 58,35 18,28" fill="${c}" opacity=".28" stroke="${c}" stroke-width="1"/><line x1="18" y1="28" x2="32" y2="68" stroke="${c}" stroke-width="1"/><line x1="18" y1="28" x2="10" y2="42" stroke="${c}" stroke-width="1"/><line x1="18" y1="28" x2="58" y2="35" stroke="${c}" stroke-width="1"/></svg>`;
    if (s.includes("tétragonal") || s.includes("tetragonal"))
      return `<svg viewBox="0 0 80 80" width="80" height="80"><rect x="22" y="24" width="36" height="36" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><polygon points="22,24 58,24 70,12 34,12" fill="${c}" opacity=".25" stroke="${c}" stroke-width="1"/><polygon points="58,24 70,12 70,48 58,60" fill="${c}" opacity=".2" stroke="${c}" stroke-width="1"/><line x1="40" y1="6" x2="40" y2="74" stroke="${c}" stroke-width="1" stroke-dasharray="3,2" opacity=".3"/></svg>`;
    // Défaut : octaèdre
    return `<svg viewBox="0 0 80 80" width="80" height="80"><polygon points="40,6 74,40 40,74 6,40" fill="${c}" opacity=".15" stroke="${c}" stroke-width="1.5"/><line x1="40" y1="6" x2="40" y2="74" stroke="${c}" stroke-width="1"/><line x1="6" y1="40" x2="74" y2="40" stroke="${c}" stroke-width="1"/></svg>`;
  }
  det.innerHTML = `
<div style="display:flex;gap:14px;align-items:flex-start;margin-bottom:12px;flex-wrap:wrap">
<div style="flex-shrink:0;background:var(--cream);border:1px solid var(--lt-border);padding:10px;border-radius:4px">
${(function () {
  const _hid = mineralHabitId(m);
  return _hid ? habitShapeSVG(_hid, col) : crystalSVG(m.sys, col);
})()}
<div style="font-size:.6rem;color:var(--muted);text-align:center;margin-top:4px;font-family:'JetBrains Mono',monospace">${m.sys || ""}</div>
</div>
<div style="flex:1;min-width:160px">
<h3 style="font-family:'Playfair Display',serif;margin-bottom:6px;color:var(--rust)">${m.name} <span style="font-size:.72rem;color:${col};font-family:'JetBrains Mono',monospace;font-weight:400">${m.g || ""}</span></h3>
<div style="font-family:'JetBrains Mono',monospace;font-size:.75rem;color:${col};margin-bottom:8px">${m.f}</div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
<span style="background:var(--cream);border:1px solid var(--lt-border);font-size:.68rem;padding:3px 8px">⚒ Dureté ${m.h}</span>
<span style="background:var(--cream);border:1px solid var(--lt-border);font-size:.68rem;padding:3px 8px">✂ ${m.cl}</span>
<span style="background:var(--cream);border:1px solid var(--lt-border);font-size:.68rem;padding:3px 8px">🎨 ${m.col}</span>
</div>
</div>
</div>
${m.use ? `<div style="font-size:.77rem;color:var(--muted);margin-bottom:8px">🔧 <strong>Utilisations :</strong> ${m.use}</div>` : ""}
<div style="background:var(--cream);padding:8px 12px;border-left:3px solid var(--gold);font-size:.79rem;color:var(--muted);margin-bottom:10px">
💡 <strong>Mémo :</strong> ${m.m}
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button class="btn-s" style="font-size:.71rem" onclick="document.getElementById('min-det').style.display='none'">Fermer</button>
<button class="btn-s" style="font-size:.71rem" onclick="go('courses')" title="Voir le cours Roches et Minéraux">📖 Cours roches</button>
</div>`;
  det.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
