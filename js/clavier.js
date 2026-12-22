// Raccourcis du quiz : A à D (ou 1 à 4) pour choisir, Entrée pour continuer.
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.repeat || event.isComposing) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const area = document.getElementById("q-area");
  if (!area?.offsetParent || document.querySelector("dialog[open]")) return;
  // Un champ, une liste, un bouton ou un lien garde son comportement habituel.
  const target = event.target;
  // Un calcul validé garde le focus dans son champ désactivé : Entrée continue.
  if (target.closest("input:enabled, select:enabled, textarea, [contenteditable]")) return;
  if (event.key === "Enter") {
    if (target.closest("button, a, summary, [role=button]")) return;
    const exam = state.cur.mode === "exam";
    const next = document.getElementById(exam ? "exam-next" : "next-btn");
    if (!next?.offsetParent || next.disabled) return;
    event.preventDefault();
    next.click();
    return;
  }
  const key = event.key.toLowerCase();
  if (key.length !== 1) return;
  const index = Math.max("abcd".indexOf(key), "1234".indexOf(key));
  const option = document.querySelector(`#opts .obt[data-i="${index}"]`);
  if (!option || option.disabled) return;
  event.preventDefault();
  option.click();
});
