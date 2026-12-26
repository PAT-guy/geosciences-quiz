function buildFlashSelects() {
  ["fc-tid"].forEach((id) => {
    const sel = document.getElementById(id);
    if (sel && (!sel.options.length || sel.options[0].value === ""))
      sel.innerHTML =
        '<option value="">-- Choisir --</option>' +
        THEMES.map(
          (t) => `<option value="${t.id}">${t.name}</option>`,
        ).join("");
  });
}
function generateFlash() {
  const tid = +document.getElementById("fc-tid").value;
  const lvl = +document.getElementById("fc-lvl").value;
  if (!document.getElementById("fc-tid").value) {
    alert("Choisissez un thème.");
    return;
  }
  const cards = makeFlashCards(tid, lvl);
  state.fc = { cards, idx: 0, flipped: false };
  renderFC();
}
function generateFlashErrors() {
  if (!state.errors.length) {
    alert("Aucune erreur enregistrée !");
    return;
  }
  const cards = state.errors.slice(0, 20).map((e) => ({
    front: questionHTML(e),
    back: `<strong>Bonne réponse :</strong> ${correctText(e)}<br><br>${e.e || ""}`,
  }));
  state.fc = { cards, idx: 0, flipped: false };
  renderFC();
}
function renderFC() {
  const { cards, idx } = state.fc;
  if (!cards.length) {
    document.getElementById("fc-area").innerHTML =
      '<p style="color:var(--muted);font-style:italic">Aucune carte disponible.</p>';
    return;
  }
  const c = cards[idx];
  document.getElementById("fc-area").innerHTML = `
<div class="fc-nav">
<button class="btn-s" onclick="fcNav(-1)" ${idx === 0 ? "disabled" : ""}>← Préc.</button>
<span class="fc-ctr">${idx + 1} / ${cards.length}</span>
<button class="btn-s" onclick="fcNav(1)" ${idx === cards.length - 1 ? "disabled" : ""}>Suiv. →</button>
</div>
<div class="fc-wrap">
<div class="fc-card${state.fc.flipped ? " flipped" : ""}" onclick="flipFC()" id="fc-card" role="button" tabindex="0" aria-label="Carte mémoire, cliquer ou appuyer sur Entrée pour révéler la réponse" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();flipFC()}">
<div class="fc-front"><div><div class="fc-front-txt">${c.front}</div><div class="fc-hint">Cliquez pour révéler</div></div></div>
<div class="fc-back"><div class="fc-back-txt">${c.back}</div></div>
</div>
</div>
<div style="display:flex;gap:8px;justify-content:center;margin-top:10px">
<button class="btn-s" onclick="fcShuffle()">${svgIcon("surprise")} Mélanger</button>
<button class="btn-s" onclick="fcReset()">↩ Recommencer</button>
</div>`;
  // Au dos seulement : une définition peut donner la réponse.
  linkifyGlossary(document.querySelector("#fc-area .fc-back-txt"));
}
function flipFC() {
  state.fc.flipped = !state.fc.flipped;
  const c = document.getElementById("fc-card");
  if (c) c.classList.toggle("flipped", state.fc.flipped);
}
function fcNav(d) {
  state.fc.idx = Math.max(
    0,
    Math.min(state.fc.cards.length - 1, state.fc.idx + d),
  );
  state.fc.flipped = false;
  renderFC();
}
function fcShuffle() {
  state.fc.cards = shuf(state.fc.cards);
  state.fc.idx = 0;
  state.fc.flipped = false;
  renderFC();
}
function fcReset() {
  state.fc.idx = 0;
  state.fc.flipped = false;
  renderFC();
}
