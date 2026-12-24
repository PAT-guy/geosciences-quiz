function buildStratChart() {
  const el = document.getElementById("s-strat");
  if (!el) return;
  el.innerHTML = `
<button class="back-btn" onclick="go('home')">← Accueil</button>
<h2 class="sec-hdr">${svgIcon("hourglass")} Échelle Stratigraphique Internationale</h2>
<p class="sec-sub">Commission Internationale de Stratigraphie (ICS), juin 2026 · 170 unités · Récent en haut · Cliquez pour les détails</p>
<div style="display:flex;gap:9px;margin-bottom:12px;flex-wrap:wrap;align-items:flex-end">
<div><label>Affichage</label>
<select id="strat-view" aria-label="${state.lang === "en" ? "Period shown" : "Période affichée"}" onchange="renderStrat()">
<option value="full">Tout (Hadéen→présent)</option>
<option value="phan" selected>Phanérozoïque détaillé</option>
<option value="ceno">Cénozoïque uniquement</option>
</select>
</div>
<div><label>Zoom niveau</label>
<select id="strat-rank" aria-label="${state.lang === "en" ? "Ranks shown" : "Rangs affichés"}" onchange="renderStrat()">
<option value="all">Tous (éons→étages)</option>
<option value="period">Périodes + Éons/Ères</option>
<option value="era">Éons + Ères</option>
</select>
</div>
<div style="font-size:.8rem;color:var(--muted);padding-bottom:12px">
Cliquez sur une unité pour les détails
</div>
</div>
<div style="display:flex;gap:12px">
<div id="strat-chart" tabindex="0" role="region" aria-label="${state.lang === "en" ? "Stratigraphic chart" : "Charte stratigraphique"}" style="overflow:auto;flex:1;border:1px solid var(--lt-border);border-radius:12px;background:var(--card-bg);min-height:400px"></div>
<div id="strat-panel" style="width:260px;min-width:240px;display:none">
<div id="strat-detail-box" class="card" style="font-size:.8rem;line-height:1.7;position:sticky;top:0"></div>
</div>
</div>`;
  renderStrat();
}
function renderStrat() {
  const view = document.getElementById("strat-view")?.value || "phan";
  const rankFilter = document.getElementById("strat-rank")?.value || "all";
  let data = STRAT.filter((d) => {
    if (rankFilter === "era" && !["eon", "era"].includes(d.rank)) return false;
    if (rankFilter === "period" && !["eon", "era", "period"].includes(d.rank))
      return false;
    if (view === "phan" && d.s > 550) return false;
    if (view === "ceno" && d.s > 67) return false;
    return true;
  });
  let maxMa = view === "ceno" ? 67 : view === "phan" ? 539 : 4567;
  let minMa = 0;
  const COLS = [
    { key: "eon", label: "Éon", w: 58 },
    { key: "era", label: "Ère", w: 95 },
    { key: "period", label: "Période", w: 130 },
    { key: "epoch", label: "Époque", w: 135 },
    { key: "age", label: "Étage/Age", w: 115 },
  ];
  const visibleCols = COLS.filter((c) => {
    if (rankFilter === "era") return ["eon", "era"].includes(c.key);
    if (rankFilter === "period")
      return ["eon", "era", "period"].includes(c.key);
    return true;
  });
  const LABEL_W = 55;
  const totalColW = visibleCols.reduce((s, c) => s + c.w, 0);
  const SVG_W = LABEL_W + totalColW + 4;
  const CHART_H = view === "full" ? 1200 : view === "ceno" ? 900 : 1100;
  const HEADER_H = 22;
  const SCALE_PAD = 20; // marge en haut/bas de l'échelle Ma pour éviter l'effet "collé aux bords"
  function yOf(ma) {
    const top = HEADER_H + SCALE_PAD;
    const usableH = CHART_H - 2 * SCALE_PAD;
    if (view === "full") {
      if (ma <= 539) {
        const phanH = usableH * 0.6;
        return top + phanH * (ma / 539);
      } else {
        const phanH = usableH * 0.6;
        const precH = usableH * 0.4;
        return top + phanH + precH * ((ma - 539) / (4567 - 539));
      }
    }
    return top + usableH * (ma / maxMa);
  }
  let rects = "";
  let labels = "";
  let tickLines = "";
  let colX = {};
  let xCursor = LABEL_W;
  visibleCols.forEach((c) => {
    colX[c.key] = xCursor;
    xCursor += c.w;
  });
  let ticks = [];
  if (view === "ceno") ticks = [0, 5, 10, 15, 20, 25, 30, 40, 50, 60, 66];
  else if (view === "phan")
    ticks = [
      0, 10, 20, 30, 50, 66, 100, 143, 200, 252, 300, 360, 420, 487, 539,
    ];
  else ticks = [0, 66, 252, 539, 1000, 2500, 4000, 4567];
  ticks.forEach((ma) => {
    const y = yOf(ma);
    tickLines += `<line x1="0" y1="${y.toFixed(1)}" x2="${SVG_W}" y2="${y.toFixed(1)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.6"/>`;
    labels += `<text x="${LABEL_W - 3}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="middle" fill="#5c3d1e" font-size="8.5" font-family="JetBrains Mono,monospace">${ma}</text>`;
  });
  data.forEach((d, idx) => {
    const col = visibleCols.find((c) => c.key === d.rank);
    if (!col) return;
    const x = colX[d.rank];
    const w = col.w;
    const y1 = Math.min(yOf(d.e), yOf(d.s));
    const y2 = Math.max(yOf(d.e), yOf(d.s));
    const h = y2 - y1;
    if (h < 0.5) return;
    const hex = d.col.slice(1);
    const r = parseInt(hex.slice(0, 2), 16),
      g2 = parseInt(hex.slice(2, 4), 16),
      b = parseInt(hex.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g2 + 0.114 * b) / 255;
    const textCol = lum > 0.6 ? "#1a1007" : "#ffffff";
    const fSize =
      h > 25 ? (d.rank === "age" ? 9.5 : 10.5) : h > 15 ? 8.5 : h > 8 ? 7 : 0;
    const fw = d.rank === "eon" || d.rank === "era" ? "bold" : "normal";
    const dataIdx = STRAT.indexOf(d);
    rects += `<rect x="${x}" y="${y1.toFixed(1)}" width="${w}" height="${h.toFixed(1)}"
fill="${d.col}" stroke="white" stroke-width="0.8"
style="cursor:pointer" onclick="stratClick(${dataIdx})"
onmouseover="this.style.opacity=0.82" onmouseout="this.style.opacity=1"/>`;
    if (fSize > 0) {
      const cx = x + w / 2;
      const cy = y1 + h / 2;
      const maxChars = Math.floor(w / (fSize * 0.55));
      const name =
        d.n.length > maxChars ? d.n.slice(0, maxChars - 1) + "…" : d.n;
      labels += `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle"
fill="${textCol}" font-size="${fSize}" font-family="var(--serif)"
font-weight="${fw}" style="pointer-events:none;user-select:none">${name}</text>`;
    }
  });
  let headers = "";
  visibleCols.forEach((c) => {
    headers += `<rect x="${colX[c.key]}" y="0" width="${c.w}" height="${HEADER_H}"
fill="#12363c" stroke="rgba(255,255,255,0.15)" stroke-width="0.5"/>`;
    headers += `<text x="${colX[c.key] + c.w / 2}" y="${HEADER_H / 2}" text-anchor="middle"
dominant-baseline="middle" fill="#d4ab52" font-size="9.5"
font-weight="bold" font-family="var(--sans)">${c.label}</text>`;
  });
  headers += `<rect x="0" y="0" width="${LABEL_W}" height="${HEADER_H}" fill="#12363c"/>`;
  headers += `<text x="${LABEL_W / 2}" y="${HEADER_H / 2}" text-anchor="middle" dominant-baseline="middle"
fill="#b8933a" font-size="8" font-family="JetBrains Mono,monospace">Ma</text>`;
  let bgCols = "";
  visibleCols.forEach((c) => {
    bgCols += `<rect x="${colX[c.key]}" y="${HEADER_H}" width="${c.w}" height="${CHART_H}"
fill="${c.key === "age" ? "#fafaf8" : c.key === "epoch" ? "#f8f8f4" : "#f5f5f0"}" stroke="none"/>`;
  });
  const SVG_H = CHART_H + HEADER_H + 16;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SVG_W} ${SVG_H}"
width="${SVG_W}" height="${SVG_H}" style="display:block">
<rect width="${SVG_W}" height="${SVG_H}" fill="#eceade"/>
${bgCols}
${tickLines}
${rects}
${labels}
${headers}
<text x="${SVG_W / 2}" y="${SVG_H - 4}" text-anchor="middle" fill="#9a8060"
font-size="8" font-style="italic" font-family="var(--sans)">
ICS 2026/06, données simplifiées
</text>
</svg>`;
  document.getElementById("strat-chart").innerHTML = svg;
}
function stratClick(idx) {
  const d = STRAT[idx];
  const panel = document.getElementById("strat-panel");
  const box = document.getElementById("strat-detail-box");
  panel.style.display = "block";
  const dur = (d.s - d.e).toFixed(2);
  const rankLabels = {
    eon: "Éon",
    era: "Ère",
    period: "Période",
    epoch: "Époque",
    age: "Étage / Âge",
  };
  const hex = d.col.slice(1);
  const r2 = parseInt(hex.slice(0, 2), 16),
    g3 = parseInt(hex.slice(2, 4), 16),
    b2 = parseInt(hex.slice(4, 6), 16);
  const lum = (0.299 * r2 + 0.587 * g3 + 0.114 * b2) / 255;
  const tc = lum > 0.6 ? "#1a1007" : "#ffffff";
  box.innerHTML = `
<div style="background:${d.col};color:${tc};padding:10px 12px;margin:-14px -16px 12px;border-radius:11px 11px 0 0">
<div style="font-family:var(--serif);font-size:1.05rem;font-weight:700;margin-bottom:2px">${d.n}</div>
<div style="font-size:.67rem;opacity:.85;font-family:var(--sans)">${rankLabels[d.rank] || d.rank}</div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;font-size:.75rem">
<div style="border-radius:10px;background:var(--cream);padding:6px 8px;border-radius:2px">
<div style="color:var(--muted);font-size:.62rem;text-transform:uppercase;letter-spacing:.05em">Début</div>
<div style="font-family:var(--sans);font-weight:600">${d.s} Ma</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:6px 8px;border-radius:2px">
<div style="color:var(--muted);font-size:.62rem;text-transform:uppercase;letter-spacing:.05em">Fin</div>
<div style="font-family:var(--sans);font-weight:600">${d.e} Ma</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:6px 8px;border-radius:2px;grid-column:1/-1">
<div style="color:var(--muted);font-size:.62rem;text-transform:uppercase;letter-spacing:.05em">Durée</div>
<div style="font-family:var(--sans);font-weight:600">${dur} Ma = ${(dur * 1e6).toExponential(1)} ans</div>
</div>
</div>
<div style="font-size:.79rem;color:var(--muted);line-height:1.7;border-top:1px solid var(--lt-border);padding-top:10px">${d.ev}</div>
${[
  ["thermo", state.lang === "en" ? "Climate" : "Climat", d.climat],
  ["ammonite", state.lang === "en" ? "Fossils" : "Fossiles", d.fossil],
  ["fold", state.lang === "en" ? "Orogeny" : "Orogenèse", d.orogen],
  ["mountain", state.lang === "en" ? "Geomorphology" : "Géomorphologie", d.geomorph],
]
  .filter(function (x) {
    return x[2];
  })
  .map(function (x) {
    return `<div style="font-size:.76rem;color:var(--muted);line-height:1.6;border-top:1px solid var(--lt-border);padding-top:8px;margin-top:8px">
<div style="color:var(--ink);font-weight:600;margin-bottom:2px">${svgIcon(x[0])} ${x[1]}</div>${x[2]}</div>`;
  })
  .join("")}
<button class="btn-s" style="margin-top:10px;font-size:.7rem;width:100%" onclick="document.getElementById('strat-panel').style.display='none'">✕ Fermer</button>`;
}
