function renderCareers() {
  const el = document.getElementById("careers-content");
  if (!el) return;
  const T =
    state.lang === "en"
      ? {
          search: "🔍 Search a career…",
          all: "All",
          none: "No results.",
          view: "View career sheet: ",
          one: " career",
          many: " careers",
        }
      : {
          search: "🔍 Rechercher un métier…",
          all: "Tous",
          none: "Aucun résultat.",
          view: "Voir la fiche métier : ",
          one: " métier",
          many: " métiers",
        };
  const domains = [...new Set(CAREERS.map((c) => c.domain))].sort();
  const filtered = CAREERS.filter((c) => {
    const domOk = _careerFilter === "all" || c.domain === _careerFilter;
    const srch = _careerSearch.toLowerCase();
    const txtOk =
      !srch ||
      c.title.toLowerCase().includes(srch) ||
      c.domain.toLowerCase().includes(srch) ||
      (c.role || "").toLowerCase().includes(srch);
    return domOk && txtOk;
  });
  const typeIcon = { terrain: "🥾", bureau: "💻", labo: "🔬" };
  const modeIcon = { certitude: "✅", exploration: "🔍" };
  const envIcon = { equipe: "👥", individuel: "🧍" };
  if (!document.getElementById("career-search")) {
    el.innerHTML = `
<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;align-items:center">
<input id="career-search" type="text" placeholder="${T.search}"
autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
style="padding:8px 12px;border:1px solid var(--border);background:var(--card-bg);font-family:inherit;font-size:.87rem;flex:1;min-width:180px;max-width:280px">
<span id="career-count" style="font-size:.8rem;color:var(--muted)"></span>
</div>
<div id="career-filters" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px"></div>
<div id="career-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px"></div>`;
    document
      .getElementById("career-search")
      .addEventListener("input", function () {
        _careerSearch = this.value;
        _updateCareers();
      });
  }
  const inp = document.getElementById("career-search");
  if (inp) {
    inp.placeholder = T.search;
    if (inp !== document.activeElement) inp.value = _careerSearch;
  }
  _updateCareers();
  function _updateCareers() {
    const srch2 = _careerSearch.toLowerCase();
    const filtered2 = CAREERS.filter((c) => {
      const domOk = _careerFilter === "all" || c.domain === _careerFilter;
      const txtOk =
        !srch2 ||
        c.title.toLowerCase().includes(srch2) ||
        c.domain.toLowerCase().includes(srch2) ||
        (c.role || "").toLowerCase().includes(srch2);
      return domOk && txtOk;
    });
    const cnt = document.getElementById("career-count");
    if (cnt)
      cnt.textContent =
        filtered2.length +
        (state.lang === "en"
          ? filtered2.length > 1
            ? T.many
            : T.one
          : " métier" + (filtered2.length > 1 ? "s" : ""));
    const flt = document.getElementById("career-filters");
    if (flt) {
      flt.innerHTML = `<button class="chip${_careerFilter === "all" ? " on" : ""}" onclick="_careerFilter='all';renderCareers()">
${T.all} (${CAREERS.length})</button>
${domains
  .map(
    (d) => `
<button class="chip${_careerFilter === d ? " on" : ""}" onclick="_careerFilter='${d.replace(/'/g, "\\'")}';renderCareers()">
${d} (${CAREERS.filter((c) => c.domain === d).length})</button>`,
  )
  .join("")}`;
    }
    // Grille de résultats uniquement
    const grid = document.getElementById("career-grid");
    if (grid) {
      grid.innerHTML =
        filtered2.length === 0
          ? `<p style="color:var(--muted);font-style:italic">${T.none}</p>`
          : filtered2
              .map((c) => {
                const col = DOMAIN_COLORS[c.domain] || "var(--rust)";
                return `<div onclick="showCareer('${c.id}')" role="button" tabindex="0" aria-label="${T.view}${c.title}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showCareer('${c.id}')}"
class="card" style="cursor:pointer">
<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px">
<span style="font-size:1.5rem;flex-shrink:0">${c.icon}</span>
<div style="flex:1;min-width:0">
<div style="font-family:var(--serif);font-weight:700;font-size:.95rem;color:var(--ink);margin-bottom:2px">${c.title}</div>
<div style="font-size:.75rem;color:var(--muted)">${c.domain}</div>
</div>
</div>
<div style="font-size:.8rem;color:var(--muted);margin-bottom:4px">💰 ${c.salary}</div>
<div style="font-size:.8rem;color:var(--muted);margin-bottom:10px">📍 ${(c.location || "").split(",").slice(0, 3).join(", ")}</div>
<div style="display:flex;gap:5px;flex-wrap:wrap">
${c.type ? `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${typeIcon[c.type] || ""} ${c.type}</span>` : ""}
${c.mode ? `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${modeIcon[c.mode] || ""} ${c.mode}</span>` : ""}
${c.env ? `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${envIcon[c.env] || ""} ${c.env}</span>` : ""}
</div>
</div>`;
              })
              .join("");
    }
  }
}
function showCareer(id) {
  const c = CAREERS.find((x) => x.id === id);
  if (!c) return;
  const modal = document.getElementById("career-modal");
  const box = document.getElementById("career-modal-box");
  if (!modal || !box) return;
  const col = DOMAIN_COLORS[c.domain] || "var(--rust)";
  box.innerHTML = `
<div style="">
<div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:16px">
<span style="font-size:2rem">${c.icon}</span>
<div style="flex:1">
<div style="font-family:var(--serif);font-size:1.15rem;font-weight:700;color:var(--ink)">${c.title}</div>
<div style="font-size:.75rem;color:${col};text-transform:uppercase;letter-spacing:.06em;margin-top:2px">${c.domain}</div>
</div>
<button onclick="closeCareerModal()" aria-label="Fermer la fiche métier"
style="background:none;border:none;font-size:1.4rem;cursor:pointer;color:var(--muted);padding:0;line-height:1">✕</button>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
<div style="border-radius:10px;background:var(--cream);padding:10px 12px;grid-column:1/-1">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:3px">💰 Salaire</div>
<div style="font-size:.85rem;font-weight:600;color:var(--ink)">${c.salary}</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:10px 12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:3px">📍 Localisation</div>
<div style="font-size:.87rem;color:var(--ink)">${c.location}</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:10px 12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:3px">🎓 Formation</div>
<div style="font-size:.87rem;color:var(--ink)">${c.formation}</div>
</div>
</div>
<div style="margin-bottom:12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--rust);margin-bottom:6px;font-weight:600">Rôle & missions</div>
<div style="font-size:.85rem;color:var(--muted);line-height:1.65">${c.role}</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:10px 13px;margin-bottom:12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--rust);margin-bottom:5px;font-weight:600">⚠️ Contraintes & réalités du métier</div>
<div style="font-size:.87rem;color:var(--muted);line-height:1.6">${c.contraintes}</div>
</div>
${c.competences ? `<div style="margin-bottom:12px;border-radius:10px;background:var(--cream);padding:10px 13px"><div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--correct);margin-bottom:4px;font-weight:600">🎓 Compétences clés</div><div style="font-size:.87rem;color:var(--ink);line-height:1.6">${c.competences}</div></div>` : ""}
<div style="margin-bottom:14px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:5px;font-weight:600">🏢 Employeurs types</div>
<div style="font-size:.87rem;color:var(--ink)">${c.entreprises}</div>
</div>
<div style="display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid var(--lt-border);padding-top:10px">
${c.type ? `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${c.type === "terrain" ? "🥾 Terrain" : c.type === "bureau" ? "💻 Bureau" : "🔬 Labo"}</span>` : ""}
${c.mode ? `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${c.mode === "certitude" ? "✅ Certitude" : "🔍 Exploration"}</span>` : ""}
${c.env ? `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${c.env === "equipe" ? "👥 Équipe" : "🧍 Autonome"}</span>` : ""}
</div>
</div>`;
  window._careerModalOpener = document.activeElement;
  modal.style.display = "flex";
  const closeBtn = box.querySelector("button");
  if (closeBtn) closeBtn.focus();
  document.addEventListener("keydown", careerModalKeyHandler);
}
function careerModalKeyHandler(e) {
  const modal = document.getElementById("career-modal");
  if (!modal || modal.style.display === "none") return;
  if (e.key === "Escape") {
    closeCareerModal();
    return;
  }
  if (e.key === "Tab") {
    const focusables = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables.length) return;
    const first = focusables[0],
      last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}
function closeCareerModal() {
  const modal = document.getElementById("career-modal");
  if (modal) modal.style.display = "none";
  document.removeEventListener("keydown", careerModalKeyHandler);
  if (
    window._careerModalOpener &&
    typeof window._careerModalOpener.focus === "function"
  )
    window._careerModalOpener.focus();
  window._careerModalOpener = null;
}
// ═══════════════════════════════════════
// DONNÉES MANQUANTES — ROCHES, FOSSILES,
// HISTORIQUE, BIBLIO, LIENS, ASSOC, TERRAIN
// ═══════════════════════════════════════
// ── ROCHES (60 roches, 3 familles) ──
