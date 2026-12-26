// Recherche dans tout le site. L'index est construit à la première recherche,
// puis complété quand les lots des cours, des fiches et de la carte arrivent.
const SEARCH_FIRST = 5;
let searchIndex = null;
const searchMore = new Set();

const foldText = (text) => String(text).normalize("NFKD").replace(/\p{M}/gu, "").replace(/œ/g, "oe").replace(/[’`]/g, "'").toLowerCase();
function plainText(html) {
  const text = String(html ?? "");
  if (!/[<&]/.test(text)) return text;
  // Un espace entre deux blocs, sinon leurs mots se collent.
  const page = new DOMParser().parseFromString(text.replace(/<(?=\/?(p|div|h\d|li|tr|t[dh]|br|dt|dd)\b)/gi, " <"), "text/html");
  return page.body.textContent.replace(/\s+/g, " ").trim();
}
function searchPacks() {
  return [langPack("cours"), langPack("fiches"), "carte"];
}
function buildSearchIndex() {
  const en = state.lang === "en";
  const packs = searchPacks().filter(packReady);
  const key = [state.lang, ...packs].join();
  if (searchIndex?.key === key) return searchIndex.groups;
  const groups = [];
  const add = (icon, fr, english, items) =>
    groups.push({
      icon,
      name: en ? english : fr,
      items: items.map(([title, detail, text, open]) => {
        const body = plainText(text);
        return { title: plainText(title), detail, body, open, inTitle: foldText(plainText(title)), inText: foldText(`${detail} ${body}`) };
      }),
    });
  const atlas = (kind, name) => () => {
    go(kind);
    const input = document.querySelector(`#s-${kind} .atlas-controls input`);
    input.value = name;
    input.oninput();
  };
  add("themes", "Quiz par thème", "Quizzes by topic", THEMES.map((t) => [t.name, t.cat, "", () => startTheme(t.id)]));
  if (packReady(langPack("cours")))
    add("course", "Cours pas à pas", "Step-by-step courses", courseList().flatMap((c) =>
      c.modules.flatMap((m, module) =>
        m.sections.map((s, section) => [s.title, `${c.title} · ${m.level}`, s.content, () => resumeCourse({ course: c.id, module, section })]))));
  if (packReady(langPack("fiches")))
    add("sheet", "Fiches de cours", "Course sheets", THEMES.flatMap((t) =>
      LEVELS.map((level, lvl) => [`${t.name} · ${level.name}`, t.cat, getFicheContent(t.id, lvl), () => openSheet(t.id, lvl)])));
  add("glossary", "Glossaire", "Glossary", GLOSSARY.map((g) => [g.t, g.c, g.d, () => openGlossary(g.t)]));
  add("mineral", "Minéraux", "Minerals", MINERALS.map((m) => [m.name, m.g, [m.f, m.col, m.sys, m.m, m.use].join(" · "), atlas("minerals", m.name)]));
  add("rock", "Roches", "Rocks", ROCKS.map((r) => [r.n, r.fam, [r.min, r.usage, r.gisement].filter(Boolean).join(" · "), atlas("rocks", r.n)]));
  add("ammonite", "Fossiles", "Fossils", FOSSILS.map((f) => [f.n, f.peri, [f.zone, f.desc].join(" · "), atlas("fossils", f.n)]));
  add("career", "Métiers", "Careers", CAREERS.map((c) => [c.title, c.domain, c.role, () => showCareer(c.id)]));
  if (packReady("carte"))
    add("map", "Gisements", "Deposits", gisementList().map((g) => [g.nom, g.pays, [g.prod, g.desc].join(" · "), () => {
      _geoFilter = "all";
      _geoSelected = g.id;
      go("geomap");
    }]));
  searchIndex = { key, groups };
  return groups;
}
// Un titre exact passe avant un début de titre, puis avant un mot du titre, puis du texte.
function searchScore(item, query, words) {
  if (!words.every((w) => item.inTitle.includes(w) || item.inText.includes(w))) return 0;
  if (item.inTitle === query) return 5;
  if (item.inTitle.startsWith(query)) return 4;
  if (` ${item.inTitle}`.includes(` ${query}`)) return 3;
  return words.every((w) => item.inTitle.includes(w)) ? 2 : 1;
}
function searchExcerpt(body, words) {
  if (body.length <= 150) return body;
  const folded = foldText(body);
  const at = Math.max(0, Math.min(...words.map((w) => folded.indexOf(w)).filter((i) => i >= 0), body.length) - 50);
  const from = at >= body.length - 50 || !at ? 0 : body.indexOf(" ", at) + 1;
  return (from ? "… " : "") + body.slice(from, from + 150).replace(/\s\S*$/, "") + " …";
}
function openGlossary(term) {
  window._glossLetter = "";
  document.getElementById("gloss-q").value = term;
  go("glossary");
}
function openSheet(tid, lvl) {
  // go() recrée la liste des thèmes : choisir seulement ensuite.
  go("fiches");
  document.getElementById("fiche-tid").value = tid;
  document.getElementById("fiche-lvl").value = lvl;
  showFiche();
}
function renderSearch() {
  const input = document.getElementById("site-q");
  input.value = siteQuery;
  input.oninput = () => {
    siteQuery = input.value;
    searchMore.clear();
    drawSearch();
  };
  drawSearch();
  for (const name of searchPacks())
    if (!packReady(name)) loadPack(name).then(drawSearch, drawSearch);
}
function drawSearch() {
  const en = state.lang === "en";
  const status = document.getElementById("site-count");
  const box = document.getElementById("site-results");
  const query = foldText(siteQuery).trim().replace(/\s+/g, " ");
  box.replaceChildren();
  if (query.length < 2) {
    status.textContent = en ? "Type at least two letters." : "Écris au moins deux lettres.";
    return;
  }
  const words = query.split(" ");
  const found = buildSearchIndex()
    .map((group) => {
      const items = group.items
        .map((item) => ({ item, score: searchScore(item, query, words) }))
        .filter((x) => x.score)
        .sort((a, b) => b.score - a.score);
      return { ...group, items, best: items[0]?.score || 0 };
    })
    .filter((group) => group.best)
    .sort((a, b) => b.best - a.best);
  const total = found.reduce((n, g) => n + g.items.length, 0);
  status.textContent =
    (total
      ? en ? `${total} result${total > 1 ? "s" : ""}.` : `${total} résultat${total > 1 ? "s" : ""}.`
      : en ? "No result. Try a shorter word." : "Aucun résultat. Essaie un mot plus court.") +
    (searchPacks().every(packReady)
      ? ""
      : en ? " Courses, sheets and deposits are not loaded yet." : " Les cours, les fiches et les gisements ne sont pas encore chargés.");
  for (const group of found) {
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    setLabel(heading, group.icon, `${group.name} (${group.items.length})`);
    const list = document.createElement("ul");
    list.className = "site-hits";
    const shown = searchMore.has(group.name) ? group.items : group.items.slice(0, SEARCH_FIRST);
    list.append(...shown.map(({ item }) => {
      const row = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      for (const [tag, text] of [["b", item.title], ["small", item.detail], ["span", searchExcerpt(item.body, words)]]) {
        if (!text) continue;
        const el = document.createElement(tag);
        el.textContent = text;
        button.append(el);
      }
      button.onclick = item.open;
      row.append(button);
      return row;
    }));
    section.append(heading, list);
    if (shown.length < group.items.length) {
      const more = document.createElement("button");
      more.type = "button";
      more.className = "btn-s";
      const left = group.items.length - shown.length;
      more.textContent = en ? `Show ${left} more` : left > 1 ? `Voir les ${left} autres` : "Voir le dernier";
      more.onclick = () => {
        searchMore.add(group.name);
        drawSearch();
        const same = [...box.querySelectorAll("h3")].find((h) => h.textContent === heading.textContent);
        same?.parentElement.querySelectorAll("li button")[SEARCH_FIRST]?.focus();
      };
      section.append(more);
    }
    box.append(section);
  }
}
