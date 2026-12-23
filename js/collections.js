function fossilCatSVG(cat) {
  var svgs = {
    invertebres:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><path d="M40,10 Q60,15 62,40 Q60,65 40,70 Q20,65 18,40 Q20,15 40,10 Z" fill="#8b6a3a" stroke="#5c3d1e" stroke-width="1"/><line x1="30" y1="15" x2="30" y2="65" stroke="#5c3d1e" stroke-width=".8"/><line x1="50" y1="15" x2="50" y2="65" stroke="#5c3d1e" stroke-width=".8"/><line x1="20" y1="22" x2="60" y2="22" stroke="#5c3d1e" stroke-width=".6"/><line x1="19" y1="30" x2="61" y2="30" stroke="#5c3d1e" stroke-width=".6"/><line x1="18" y1="40" x2="62" y2="40" stroke="#5c3d1e" stroke-width=".6"/><line x1="19" y1="50" x2="61" y2="50" stroke="#5c3d1e" stroke-width=".6"/><line x1="20" y1="58" x2="60" y2="58" stroke="#5c3d1e" stroke-width=".6"/></svg>',
    cephalopodes:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><path d="M55,40 A15,15 0 1 1 40,25" fill="none" stroke="#5c3d1e" stroke-width="6"/><path d="M40,25 A10,10 0 1 1 30,35" fill="none" stroke="#8b6a3a" stroke-width="5"/><path d="M30,35 A6,6 0 1 1 34,41" fill="none" stroke="#c0945a" stroke-width="3.5"/></svg>',
    echinodermes:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><circle cx="40" cy="40" r="28" fill="#c0945a" stroke="#5c3d1e" stroke-width="1"/><g stroke="#5c3d1e" stroke-width="1" fill="none"><path d="M40,16 Q46,30 40,40 Q34,30 40,16"/><path d="M62,28 Q50,34 40,40 Q48,32 62,28"/><path d="M55,60 Q46,48 40,40 Q52,44 55,60"/><path d="M25,60 Q34,48 40,40 Q28,44 25,60"/><path d="M18,28 Q30,34 40,40 Q32,32 18,28"/></g></svg>',
    foraminiferes:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><circle cx="40" cy="40" r="5" fill="#8b6a3a"/><circle cx="46" cy="36" r="6" fill="#a87850"/><circle cx="50" cy="28" r="7" fill="#c0945a"/><circle cx="46" cy="20" r="8" fill="#a87850"/><circle cx="36" cy="17" r="8.5" fill="#c0945a"/><circle cx="27" cy="22" r="9" fill="#a87850"/><circle cx="24" cy="32" r="9.5" fill="#c0945a"/></svg>',
    vertebres:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><line x1="15" y1="40" x2="60" y2="40" stroke="#5c3d1e" stroke-width="1.6"/><polygon points="60,40 75,32 75,48" fill="#8b6a3a" stroke="#5c3d1e" stroke-width="1"/><ellipse cx="20" cy="40" rx="8" ry="7" fill="none" stroke="#5c3d1e" stroke-width="1.2"/><g stroke="#5c3d1e" stroke-width="1"><line x1="26" y1="40" x2="20" y2="26"/><line x1="32" y1="40" x2="26" y2="24"/><line x1="38" y1="40" x2="34" y2="23"/><line x1="44" y1="40" x2="42" y2="24"/><line x1="50" y1="40" x2="50" y2="26"/><line x1="26" y1="40" x2="20" y2="54"/><line x1="32" y1="40" x2="26" y2="56"/><line x1="38" y1="40" x2="34" y2="57"/><line x1="44" y1="40" x2="42" y2="56"/><line x1="50" y1="40" x2="50" y2="54"/></g></svg>',
    vegetaux:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><line x1="40" y1="10" x2="40" y2="70" stroke="#4a7c40" stroke-width="1.6"/><g stroke="#4a7c40" stroke-width="1.2" fill="none"><path d="M40,16 Q30,12 22,18"/><path d="M40,16 Q50,12 58,18"/><path d="M40,26 Q29,23 20,29"/><path d="M40,26 Q51,23 60,29"/><path d="M40,36 Q28,34 18,40"/><path d="M40,36 Q52,34 62,40"/><path d="M40,46 Q29,45 20,50"/><path d="M40,46 Q51,45 60,50"/><path d="M40,56 Q31,56 24,60"/><path d="M40,56 Q49,56 56,60"/></g></svg>',
    ichnofossiles:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><rect x="0" y="0" width="80" height="18" fill="#c9b896"/><path d="M25,18 L25,55 Q25,65 40,65 Q55,65 55,55 L55,18" fill="none" stroke="#5c3d1e" stroke-width="2.2"/><line x1="30" y1="24" x2="30" y2="60" stroke="#a87850" stroke-width=".8" stroke-dasharray="2,2"/><line x1="40" y1="30" x2="40" y2="63" stroke="#a87850" stroke-width=".8" stroke-dasharray="2,2"/><line x1="50" y1="24" x2="50" y2="60" stroke="#a87850" stroke-width=".8" stroke-dasharray="2,2"/></svg>',
    precambrien:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><path d="M5,75 Q40,70 75,75 L75,80 L5,80 Z" fill="#8b6a3a"/><path d="M8,68 Q40,55 72,68" fill="none" stroke="#5c3d1e" stroke-width="1.6"/><path d="M12,58 Q40,48 68,58" fill="none" stroke="#5c3d1e" stroke-width="1.6"/><path d="M16,49 Q40,41 64,49" fill="none" stroke="#5c3d1e" stroke-width="1.6"/><path d="M20,41 Q40,35 60,41" fill="none" stroke="#5c3d1e" stroke-width="1.6"/><path d="M25,34 Q40,29 55,34" fill="none" stroke="#5c3d1e" stroke-width="1.6"/><path d="M30,28 Q40,25 50,28" fill="none" stroke="#5c3d1e" stroke-width="1.6"/></svg>',
    algues:
      '<svg viewBox="0 0 80 80" width="56" height="56" role="img" aria-hidden="true"><rect width="80" height="80" fill="#e8e0ce"/><path d="M20,75 Q15,50 22,35 Q28,20 20,8" fill="none" stroke="#2c6e5a" stroke-width="2.4"/><path d="M35,75 Q40,45 32,30 Q26,15 36,5" fill="none" stroke="#3a8a6a" stroke-width="2.4"/><path d="M50,75 Q48,50 56,32 Q62,18 52,6" fill="none" stroke="#2c6e5a" stroke-width="2.4"/><path d="M62,75 Q68,48 60,30 Q54,18 64,8" fill="none" stroke="#3a8a6a" stroke-width="2.4"/></svg>',
  };
  var c = (cat || "").toLowerCase();
  if (svgs[c]) return svgs[c];
  if (c.indexOf("invert") > -1) return svgs.invertebres;
  if (c.indexOf("cephalo") > -1) return svgs.cephalopodes;
  if (c.indexOf("echino") > -1) return svgs.echinodermes;
  if (c.indexOf("foramini") > -1) return svgs.foraminiferes;
  if (c.indexOf("vertebr") > -1) return svgs.vertebres;
  if (c.indexOf("plant") > -1) return svgs.vegetaux;
  if (c.indexOf("trace") > -1) return svgs.ichnofossiles;
  if (c.indexOf("precambr") > -1) return svgs.precambrien;
  if (c.indexOf("alg") > -1) return svgs.algues;
  return "";
}
function renderHistory() {
  const el = document.getElementById("history-items");
  if (!el) return;
  const cats = [...new Set(HISTORY.map((h) => h.cat))];
  const colors = {
    Stratigraphie: "#2980b9",
    Tectonique: "#c0392b",
    Géophysique: "#8e44ad",
    Chronologie: "#27ae60",
    Paléontologie: "#e67e22",
    Actualisme: "#16a085",
    Cartographie: "#2c3e50",
    Minéralogie: "#7f8c8d",
    Glaciologie: "#3498db",
    Numérique: "#1a252f",
  };
  el.innerHTML =
    `<div style="position:relative">` +
    HISTORY.map(
      (h, i) => `
<div style="display:flex;gap:16px;margin-bottom:16px;align-items:flex-start">
<div style="min-width:90px;text-align:right;font-family:var(--sans);font-size:.8rem;color:var(--muted);padding-top:2px">${h.y}</div>
<div style="width:3px;background:${colors[h.cat] || "var(--border)"};flex-shrink:0;margin-top:2px"></div>
<div class="card" style="flex:1">
<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">
<span style="background:${colors[h.cat] || "var(--border)"};border-radius:999px;color:white;font-size:.75rem;padding:2px 9px">${h.cat}</span>
</div>
<div style="font-family:var(--serif);font-weight:700;font-size:.9rem;margin-bottom:5px">${h.e}</div>
<div style="font-size:.87rem;color:var(--muted);line-height:1.6">${h.d}</div>
</div>
</div>`,
    ).join("") +
    `</div>`;
}

let _toolFilter = "all";
