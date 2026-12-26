// Libellés des étiquettes, partagés par la liste et la fiche.
const CAREER_TAGS = {
  terrain: ["boot", "Terrain", "Field"],
  bureau: ["laptop", "Bureau", "Office"],
  labo: ["microscope", "Labo", "Lab"],
  mixte: ["mixed", "Mixte", "Mixed"],
  certitude: ["check", "Certitude", "Certainty"],
  exploration: ["search", "Exploration", "Exploration"],
  equipe: ["people", "Équipe", "Team"],
  individuel: ["person", "Autonome", "Independent"],
};
function careerTags(c) {
  return [c.type, c.mode, c.env]
    .map((key) => {
      const [icon, fr, en] = CAREER_TAGS[key];
      return `<span style="border-radius:999px;background:var(--cream);color:var(--muted);font-size:.75rem;padding:3px 10px">${svgIcon(icon)} ${state.lang === "en" ? en : fr}</span>`;
    })
    .join("");
}
// Les couleurs sont rangées par domaine français.
function careerColor(c) {
  const fr = (window.CAREERS_FR || CAREERS).find((x) => x.id === c.id);
  return DOMAIN_COLORS[fr.domain];
}
function careerStudy(id) {
  return Object.keys(CAREER_STUDY).find((level) => CAREER_STUDY[level].includes(id)) ?? "bac5";
}
function careerGroup(id) {
  return CAREER_GROUPS.find((group) => group.includes(id)) ?? [id];
}
// D'abord les fiches du même groupe, puis thèmes communs et profil ressemblant.
function careerNeighbours(c, count = 4) {
  const group = careerGroup(c.id);
  const far = (o) => {
    const gap = Math.hypot(...Object.keys(c.profile).map((k) => c.profile[k] - o.profile[k]));
    const shared = CAREER_THEMES[c.id].filter((t) => CAREER_THEMES[o.id].includes(t)).length;
    return gap / 4 - 1.2 * shared - (o.domain === c.domain ? 0.5 : 0) - (group.includes(o.id) ? 100 : 0);
  };
  return CAREERS.filter((o) => o !== c)
    .map((o) => [far(o), o])
    .sort((a, b) => a[0] - b[0])
    .slice(0, count)
    .map(([, o]) => o);
}
const _careerPick = { study: "", type: "", theme: "" };
function careersForTheme(tid) {
  return CAREERS.filter((c) => CAREER_THEMES[c.id].includes(tid));
}
// Bouton « métiers liés » des fiches de cours et des résultats de quiz.
function themeCareersLabel(tid) {
  const n = careersForTheme(tid).length;
  return state.lang === "en" ? `Related careers (${n})` : `Métiers liés (${n})`;
}
function goThemeCareers(tid) {
  _careerFilter = "all";
  _careerSearch = "";
  Object.assign(_careerPick, { study: "", type: "", theme: String(tid) });
  go("careers");
}
function resetCareerFilters() {
  _careerFilter = "all";
  _careerSearch = "";
  Object.assign(_careerPick, { study: "", type: "", theme: "" });
  renderCareers();
}
const CAREER_PAGE = 18;
function renderCareers() {
  const el = document.getElementById("careers-content");
  const en = state.lang === "en";
  const T = en
    ? { search: "Search a career…", all: "All", none: "No career matches these filters.", view: "View career sheet: ", count: (n) => `${n} career${n > 1 ? "s" : ""}`, near: "Similar sheets", reset: "Clear filters" }
    : { search: "Rechercher un métier…", all: "Tous", none: "Aucun métier ne correspond à ces filtres.", view: "Voir la fiche métier : ", count: (n) => `${n} métier${n > 1 ? "s" : ""}`, near: "Fiches proches", reset: "Effacer les filtres" };
  const domains = [...new Set(CAREERS.map((c) => c.domain))].sort();
  // Un filtre choisi dans l'autre langue ne correspond plus à aucun domaine.
  if (!domains.includes(_careerFilter)) _careerFilter = "all";
  const tag = (key) => CAREER_TAGS[key][en ? 2 : 1];
  const selects = [
    ["study", en ? "Minimum education" : "Études minimales", [
      ["court", en ? "Below bac+5 (from vocational training)" : "Avant bac+5 (dès la formation pro)"],
      ["bac5", en ? "Bac+5 (Master's degree)" : "Bac+5"],
      ["doctorat", en ? "PhD" : "Doctorat"],
    ]],
    ["type", en ? "Setting" : "Cadre", ["terrain", "bureau", "labo", "mixte"].map((k) => [k, tag(k)])],
    ["theme", en ? "Quiz theme" : "Thème de quiz", THEMES.map((t) => [t.id, t.name])],
  ];
  el.innerHTML = `
<div class="career-tools">
<input id="career-search" type="text" placeholder="${T.search}" aria-label="${T.search}"
autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
${selects
  .map(
    ([key, label, options]) => `<label>${label}
<select id="career-${key}"><option value="">${key === "study" && !en ? "Toutes" : T.all}</option>${options.map(([value, text]) => `<option value="${value}">${text}</option>`).join("")}</select></label>`,
  )
  .join("")}
</div>
<div id="career-filters" class="career-chips"></div>
<p class="career-status"><span id="career-count" role="status"></span> <button type="button" id="career-reset" class="career-link" onclick="resetCareerFilters()">${T.reset}</button></p>
<div id="career-grid"></div>
<button type="button" class="btn-s list-more" id="career-more"></button>`;
  let shown = CAREER_PAGE;
  const search = document.getElementById("career-search");
  search.value = _careerSearch;
  search.oninput = () => {
    _careerSearch = search.value;
    update();
  };
  for (const [key] of selects) {
    const select = document.getElementById("career-" + key);
    select.value = _careerPick[key];
    select.onchange = () => {
      _careerPick[key] = select.value;
      update();
    };
  }
  update();
  function update(count = CAREER_PAGE) {
    shown = count;
    const words = _careerSearch.trim().toLowerCase();
    const { study, type, theme } = _careerPick;
    // Tout sauf le domaine : chaque pastille annonce ce qu'elle donnerait.
    const base = CAREERS.filter(
      (c) =>
        (!study || careerStudy(c.id) === study) &&
        (!type || c.type === type) &&
        (!theme || CAREER_THEMES[c.id].includes(+theme)) &&
        [c.title, c.domain, c.role].some((text) => text.toLowerCase().includes(words)),
    );
    const found = base.filter((c) => _careerFilter === "all" || c.domain === _careerFilter);
    document.getElementById("career-count").textContent = T.count(found.length);
    document.getElementById("career-reset").hidden = !(words || study || type || theme || _careerFilter !== "all");
    const chips = document.getElementById("career-filters");
    chips.replaceChildren(
      ...["all", ...domains].map((d) => {
        const chip = document.createElement("button");
        const n = d === "all" ? base.length : base.filter((c) => c.domain === d).length;
        chip.className = "chip" + (d === _careerFilter ? " on" : "");
        chip.textContent = `${d === "all" ? T.all : d} (${n})`;
        // Un domaine vide encombrerait la liste, sauf s'il est déjà choisi.
        chip.hidden = !n && d !== _careerFilter;
        chip.onclick = () => {
          _careerFilter = d;
          update();
          document.querySelector("#career-filters .on").focus();
        };
        return chip;
      }),
    );
    const cards = found.filter((c) => found.find((o) => careerGroup(c.id).includes(o.id)) === c);
    document.getElementById("career-grid").innerHTML = cards.length
      ? cards
          .slice(0, shown)
          .map((c) => {
            const near = found.filter((o) => o !== c && careerGroup(c.id).includes(o.id));
            return `<div class="card career-card">
<button type="button" class="career-open" onclick="showCareer('${c.id}')" aria-label="${T.view}${c.title}">
<span class="career-head"><span class="orient-icon">${svgIcon(c.icon)}</span><span><strong>${c.title}</strong><small>${c.domain}</small></span></span>
${careerPayLine(c)}<span>${svgIcon("pin")} ${c.location.split(",").slice(0, 3).join(", ")}</span>
<span class="career-tags">${careerTags(c)}</span>
</button>
${near.length ? `<div class="career-near">${T.near} ${near.map((o) => `<button type="button" class="career-link" onclick="showCareer('${o.id}')">${o.title}</button>`).join("")}</div>` : ""}
</div>`;
          })
          .join("")
      : `<p class="career-near">${T.none}</p>`;
    const left = cards.length - shown;
    const more = document.getElementById("career-more");
    more.hidden = left <= 0;
    more.textContent = en ? `Show more careers (${left} cards left)` : `Afficher la suite (${left} carte${left > 1 ? "s" : ""})`;
    more.onclick = () => update(shown + CAREER_PAGE);
  }
}
// Actions d'une fiche métier : la fenêtre se ferme, puis la page demandée s'ouvre.
function careerThemeQuiz(tid) {
  closeCareerModal();
  const next = LEVELS.findIndex((_, l) => !state.progress[tid + "_" + l]?.done);
  startTheme(tid, Math.max(0, next));
}
function careerThemeSheet(tid) {
  closeCareerModal();
  // go() recrée la liste des thèmes : choisir seulement ensuite.
  go("fiches");
  document.getElementById("fiche-tid").value = tid;
  showFiche();
}
function careerThemesHTML(c) {
  const en = state.lang === "en";
  const rows = CAREER_THEMES[c.id].map((tid) => ({
    ...THEMES[tid],
    done: LEVELS.filter((_, l) => state.progress[tid + "_" + l]?.done).length,
  }));
  const next = rows.find((t) => t.done < LEVELS.length);
  return `<div class="career-block"><h3>${en ? "Useful themes to review" : "Thèmes utiles à réviser"}</h3>
${rows
  .map(
    (t) => `<div class="career-theme"><span>${svgIcon(t.icon)}</span>
<span><strong>${t.name}</strong><small>${en ? `${t.done} of ${LEVELS.length} levels passed` : `${t.done} niveau${t.done > 1 ? "x" : ""} sur ${LEVELS.length} validé${t.done > 1 ? "s" : ""}`}${t === next ? (en ? " · start here" : " · à travailler d'abord") : ""}</small>
<i class="career-meter"><b style="width:${(t.done / LEVELS.length) * 100}%"></b></i></span>
<button type="button" class="btn-s" onclick="careerThemeSheet(${t.id})" aria-label="${en ? "Course sheet" : "Fiche de cours"} ${t.name}">${en ? "Sheet" : "Fiche"}</button>
<button type="button" class="btn-p" onclick="careerThemeQuiz(${t.id})" aria-label="Quiz ${t.name}">Quiz</button></div>`,
  )
  .join("")}</div>
<div class="career-block"><h3>${en ? "Related careers" : "Métiers voisins"}</h3><div class="career-chips">
${careerNeighbours(c)
  .map((o) => `<button type="button" class="chip" onclick="showCareer('${o.id}')">${o.title}</button>`)
  .join("")}</div></div>`;
}
// Repères de salaire sourcés (data/salaires.js) : premier montant sur la carte, tous dans la fiche.
function careerPay(c) {
  const l = state.lang === "en" ? 1 : 0;
  return (CAREER_PAY.jobs[c.id] || []).map((key) => {
    const [org, sheet, amount, note, url] = CAREER_PAY.refs[key];
    return { org, sheet: sheet[l], amount: amount[l], note: note[l], url };
  });
}
function careerPayLine(c) {
  const [first] = careerPay(c);
  return first ? `<span>${svgIcon("coin")} ${state.lang === "en" ? "Entry level: " : "Débutant : "}${first.amount} (${first.org})</span>\n` : "";
}
function careerPayHTML(c) {
  const en = state.lang === "en";
  const rows = careerPay(c);
  if (!rows.length)
    return `<div class="career-pay">${en ? "No verified public figure for this career." : "Pas de chiffre public vérifié pour ce métier."}</div>`;
  return rows
    .map(
      (r) =>
        `<div class="career-pay"><strong>${r.amount}</strong>, ${r.note}<br><a href="${r.url}" target="_blank" rel="noopener noreferrer">${en ? `${r.org}, “${r.sheet}” sheet` : `${r.org}, fiche « ${r.sheet} »`}</a></div>`,
    )
    .join("");
}
function showCareer(id) {
  const c = CAREERS.find((x) => x.id === id);
  if (!c) return;
  const modal = document.getElementById("career-modal");
  const box = document.getElementById("career-modal-box");
  if (!modal || !box) return;
  const col = careerColor(c);
  const T =
    state.lang === "en"
      ? { close: "Close career sheet", salary: "Salary in France", place: "Location", study: "Education", role: "Role & tasks", limits: "Constraints & realities of the job", skills: "Key skills", who: "Typical employers" }
      : { close: "Fermer la fiche métier", salary: "Salaire en France", place: "Localisation", study: "Formation", role: "Rôle & missions", limits: "Contraintes & réalités du métier", skills: "Compétences clés", who: "Employeurs types" };
  box.innerHTML = `
<div style="">
<div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:16px">
<span class="career-icon">${svgIcon(c.icon)}</span>
<div style="flex:1">
<div style="font-family:var(--serif);font-size:1.15rem;font-weight:700;color:var(--ink)">${c.title}</div>
<div class="career-dom" style="--dom:${col};font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;margin-top:2px">${c.domain}</div>
</div>
<button onclick="closeCareerModal()" aria-label="${T.close}"
style="background:none;border:none;font-size:1.4rem;cursor:pointer;color:var(--muted);padding:0;line-height:1">✕</button>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
<div style="border-radius:10px;background:var(--cream);padding:10px 12px;grid-column:1/-1">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:3px">${svgIcon("coin")} ${T.salary}</div>
${careerPayHTML(c)}
</div>
<div style="border-radius:10px;background:var(--cream);padding:10px 12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:3px">${svgIcon("pin")} ${T.place}</div>
<div style="font-size:.87rem;color:var(--ink)">${c.location}</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:10px 12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:3px">${svgIcon("course")} ${T.study}</div>
<div style="font-size:.87rem;color:var(--ink)">${c.formation}</div>
</div>
</div>
<div style="margin-bottom:12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--rust);margin-bottom:6px;font-weight:600">${T.role}</div>
<div style="font-size:.85rem;color:var(--muted);line-height:1.65">${c.role}</div>
</div>
<div style="border-radius:10px;background:var(--cream);padding:10px 13px;margin-bottom:12px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--rust);margin-bottom:5px;font-weight:600">${svgIcon("warning")} ${T.limits}</div>
<div style="font-size:.87rem;color:var(--muted);line-height:1.6">${c.contraintes}</div>
</div>
${c.competences ? `<div style="margin-bottom:12px;border-radius:10px;background:var(--cream);padding:10px 13px"><div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--correct);margin-bottom:4px;font-weight:600">${svgIcon("course")} ${T.skills}</div><div style="font-size:.87rem;color:var(--ink);line-height:1.6">${c.competences}</div></div>` : ""}
<div style="margin-bottom:14px">
<div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:5px;font-weight:600">${svgIcon("building")} ${T.who}</div>
<div style="font-size:.87rem;color:var(--ink)">${c.entreprises}</div>
</div>
${careerThemesHTML(c)}
<div style="display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid var(--lt-border);padding-top:10px">
${careerTags(c)}
</div>
</div>`;
  // D'une fiche à sa voisine, garder l'élément qui a ouvert la première.
  if (modal.style.display === "none") window._careerModalOpener = document.activeElement;
  box.scrollTop = 0;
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
