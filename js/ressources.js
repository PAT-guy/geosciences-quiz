function renderLinks() {
  const el = document.getElementById("links-content");
  if (!el) return;
  el.innerHTML = LINKS.map(
    (sec) => `
<div style="margin-bottom:22px">
<p class="sec-hdr" style="font-size:.9rem">${sec.cat}</p>
<div style="display:grid;gap:7px">
${sec.items
  .map(
    (l) => `
<a href="${l.u}" target="_blank" rel="noopener" style="display:block;background:var(--card-bg);border:1px solid var(--lt-border);border-left:3px solid var(--gold);padding:10px 14px;text-decoration:none">
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:.88rem;color:var(--ink);margin-bottom:3px">${l.n} ↗</div>
<div style="font-size:.76rem;color:var(--muted)">${l.d}</div>
</a>`,
  )
  .join("")}
</div>
</div>`,
  ).join("");
}
function renderAssoc() {
  const el = document.getElementById("assoc-content");
  if (!el) return;
  const flags = {
    France: "🇫🇷",
    Europe: "🇪🇺",
    International: "🌍",
    Étudiants: "🎓",
  };
  el.innerHTML = ASSOC.map(
    (sec) => `
<div style="margin-bottom:22px">
<p class="sec-hdr" style="font-size:.9rem">${flags[sec.g] || ""} ${sec.g}</p>
<div style="display:grid;gap:7px">
${sec.items
  .map(
    (a) => `
<a href="${a.u}" target="_blank" rel="noopener" style="display:block;background:var(--card-bg);border:1px solid var(--lt-border);padding:10px 14px;text-decoration:none">
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:.88rem;color:var(--ink);margin-bottom:3px">${a.n} ↗</div>
<div style="font-size:.76rem;color:var(--muted)">${a.d}</div>
</a>`,
  )
  .join("")}
</div>
</div>`,
  ).join("");
}
function renderTerrain() {
  const el = document.getElementById("terrain-content");
  if (!el) return;
  const svgs = window.TERRAIN_SVGS || [];
  el.innerHTML = TERRAIN.map(
    (sec, i) => `
<div style="margin-bottom:20px">
<p class="sec-hdr" style="font-size:.9rem">${sec.icon} ${sec.titre}</p>
<div style="background:var(--card-bg);border:1px solid var(--lt-border);padding:14px">
${svgs[i] || ""}
<ul style="padding-left:1.2em;margin:0">
${sec.items.map((item) => `<li style="font-size:.84rem;color:var(--muted);margin-bottom:7px;line-height:1.55">${item}</li>`).join("")}
</ul>
</div>
</div>`,
  ).join("");
}
