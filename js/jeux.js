function gameLink(id) {
  const game = GAMES.find((g) => g.id === id);
  const en = state.lang === "en";
  return `<a class="btn-s" href="${game.url}" target="_blank" rel="noopener">${en ? "Play" : "Jouer à"} ${game.name} ${svgIcon("out")}</a>`;
}
function renderGames() {
  const en = state.lang === "en";
  const at = en ? 1 : 0;
  document.getElementById("games-content").innerHTML = `<div class="game-grid">
${GAMES.map(
  (g) => `<article class="card game-card">
<img src="images/jeu-${g.id}.jpg" alt="" width="960" height="600" loading="lazy" onerror="this.remove()">
<h3>${g.name}</h3>
<p class="game-pitch">${g.pitch[at]} · ${g.time[at]}</p>
<p>${g.desc[at]}</p>
<p><strong>${en ? "You practise:" : "Tu t'entraînes à :"}</strong> ${g.learn[at]}</p>
<p><strong>${en ? "Start with:" : "Pour commencer :"}</strong> ${g.start[at]}</p>
<a class="btn-p" href="${g.url}" target="_blank" rel="noopener">${en ? "Play" : "Jouer à"} ${g.name} ${svgIcon("out")}</a>
<div class="game-themes"><span>${en ? "Review first:" : "À réviser avant :"}</span>
${g.themes.map((tid) => `<button type="button" class="chip" onclick="careerThemeQuiz(${tid})">${THEMES[tid].name}</button>`).join("")}</div>
</article>`,
).join("")}
</div>
<p class="career-note">${
    en
      ? "Each game opens in a new tab and needs an internet connection. Its progress is kept separately from your quiz progress. GeoExplorer can be switched to English; the other two are in French."
      : "Chaque jeu s'ouvre dans un nouvel onglet et demande une connexion internet. Sa progression est enregistrée à part de celle du quiz."
  }</p>`;
}
