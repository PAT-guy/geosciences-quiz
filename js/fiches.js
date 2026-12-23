// Cours de la langue affichée. Le lot langPack("fiches") doit être chargé.
function ficheData() {
  return state.lang === "en"
    ? { v1: window.FICHES_EN, v2: window.FICHES_V2_EN, links: window.COURSE_LINKS_EN }
    : { v1: window.FICHES, v2: window.FICHES_V2, links: window.COURSE_LINKS_FR };
}
function getFicheContent(tid, lvl) {
  const { v1: FICHES, v2: FICHES_V2 } = ficheData();
  tid = +tid;
  lvl = lvl === undefined || lvl === null || lvl === "" ? 0 : +lvl;
  if (FICHES_V2[tid] && FICHES_V2[tid][lvl]) return FICHES_V2[tid][lvl];
  if (FICHES_V2[tid]) {
    for (let d = 1; d < 5; d++) {
      if (FICHES_V2[tid][lvl - d]) return FICHES_V2[tid][lvl - d];
      if (FICHES_V2[tid][lvl + d]) return FICHES_V2[tid][lvl + d];
    }
  }
  if (FICHES[String(tid)])
    return FICHES[String(tid)];
  return state.lang === "en"
    ? `<p style="color:var(--muted);font-style:italic">Course sheet coming soon for this theme and level. In the meantime, practice with the quiz!</p>`
    : `<p style="color:var(--muted);font-style:italic">Fiche de cours disponible prochainement pour ce thème et ce niveau. En attendant, pratiquez avec le quiz !</p>`;
}
// Section de cours la plus proche d'une question : mots communs entre la question
// corrigée et chaque section du thème, pondérés par leur rareté dans le thème.
function courseSections(tid) {
  return Object.entries(ficheData().v2[tid] || {}).flatMap(([lvl, html]) =>
    String(html).split(/(?=<h4>)/).flatMap((section) => {
      const title = section.match(/^<h4>(.*?)<\/h4>/)?.[1];
      if (!title || /retenir|key points|takeaway/i.test(title)) return [];
      return [{ lvl: Number(lvl), title, html: section }];
    }),
  );
}
function courseWords(html) {
  const text = html.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ");
  const plain = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Les six premières lettres rapprochent pluriels et formes voisines.
  return new Set((plain.match(/[a-z]{4,}/g) || []).map((w) => w.slice(0, 6)));
}
function findCourseSection(q) {
  const sections = courseSections(q.tid);
  // Un lien relu à la main passe avant la recherche par mots communs.
  const manual = Object.entries(ficheData().links?.[q.tid] || {}).find(([, uids]) => uids.includes(q.uid));
  if (manual) return sections.find((s) => s.title === manual[0]) || null;
  const bags = sections.map((s) => courseWords(s.html));
  // L'énoncé d'un calcul nomme rarement la loi utilisée : lire aussi le corrigé.
  const words = [...courseWords(`${q.q} ${correctText(q)} ${q.type === "num" ? q.e : ""}`)];
  const weight = (word) =>
    Math.log((sections.length + 1) / (bags.filter((b) => b.has(word)).length + 1));
  const total = words.reduce((sum, word) => sum + weight(word), 0);
  let best = null;
  sections.forEach((section, i) => {
    const title = courseWords(section.title);
    let score = 0;
    let covered = 0;
    let inTitle = 0;
    for (const word of words) {
      if (!bags[i].has(word)) continue;
      covered += weight(word) / total;
      if (title.has(word)) inTitle += weight(word) / total;
      score += weight(word) * (title.has(word) ? 2 : 1);
    }
    // À score proche, préférer le niveau de la question.
    score -= 0.3 * Math.abs(section.lvl - q.lvl);
    // Part du sens de la question couverte par la section, réglée sur un
    // échantillon : en dessous, mieux vaut ouvrir la fiche entière.
    const close = covered >= 0.45 || (covered >= 0.3 && inTitle >= 0.05) || (covered >= 0.2 && inTitle >= 0.13);
    if (close && score >= 8 && (!best || score > best.score)) best = { ...section, score };
  });
  return best;
}
function courseButton(question) {
  const q = { ...question, tid: question.tid ?? state.cur.tid, lvl: question.lvl ?? state.cur.lvl };
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn-s course-btn";
  button.textContent = state.lang === "en" ? "📖 Review the course" : "📖 Revoir le cours";
  button.onclick = () => openCourseDialog(q);
  return button;
}
// Le cours s'ouvre par-dessus la page : le quiz en cours n'est pas perdu.
function openCourseDialog(q) {
  const en = state.lang === "en";
  const dialog = document.getElementById("course-dialog");
  const body = document.getElementById("course-body");
  const heading = document.getElementById("course-title");
  const more = document.getElementById("course-more");
  const close = document.getElementById("course-close");
  const show = (lvl, html, whole) => {
    heading.textContent = `${THEMES[q.tid].icon} ${THEMES[q.tid].name} · ${LEVELS[lvl].name}`;
    body.innerHTML = html;
    body.scrollTop = 0;
    more.hidden = whole;
  };
  more.textContent = en ? "Show the full sheet" : "Voir toute la fiche";
  close.textContent = en ? "Close" : "Fermer";
  heading.textContent = `${THEMES[q.tid].icon} ${THEMES[q.tid].name}`;
  more.hidden = true;
  close.onclick = () => dialog.close();
  dialog.showModal();
  withPack(langPack("fiches"), body, () => {
    const section = findCourseSection(q);
    if (!section) return show(q.lvl, getFicheContent(q.tid, q.lvl), true);
    show(section.lvl, section.html, false);
    more.onclick = () => show(section.lvl, getFicheContent(q.tid, section.lvl), true);
  });
}
function makeFlashCards(tid, lvl) {
  const qs = getQ(tid, lvl, 20);
  return qs.map((q) => ({
    front: questionHTML(q),
    back: `<strong>Bonne réponse :</strong> ${correctText(q)}<br><br>${q.e || ""}`,
  }));
}
