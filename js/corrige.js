// Sous chaque corrigé : source cliquable et signalement d'une erreur.
const ISSUES_URL = "https://github.com/pat-guy/geosciences-quiz/issues/new";
// Une explication vérifiée se termine par « Source : https://… ».
function explanationNodes(text = "") {
  const match = String(text).match(/^([\s\S]*?)\s*Source\s?: (https:\/\/\S+)$/);
  if (!match) return [document.createTextNode(text)];
  const link = document.createElement("a");
  link.href = match[2];
  link.target = "_blank";
  link.rel = "noopener";
  link.className = "expl-source";
  link.textContent = `Source : ${new URL(match[2]).hostname.replace(/^www\./, "")}`;
  if (state.lang === "en") link.textContent = link.textContent.replace(" :", ":");
  return [document.createTextNode(match[1] + " "), link];
}
function reportText(q) {
  const en = state.lang === "en";
  return [
    `${en ? "Question ID" : "Identifiant"} : ${q.uid}`,
    `Question : ${q.q}`,
    `${en ? "Answer given as correct" : "Réponse donnée comme juste"} : ${correctText(q)}`,
    `${en ? "Explanation" : "Explication"} : ${q.e || ""}`,
    "",
    en ? "What is wrong, and your source if you have one:" : "Ce qui est faux, et ta source si tu en as une :",
    "",
  ].join("\n");
}
// Le site n'a pas de serveur : le signalement passe par GitHub ou par une copie.
// Adresse affichée dans la page À propos : elle n'est écrite qu'à cet endroit.
const contactAddress = () => document.querySelector('#s-about a[href^="mailto:"]')?.getAttribute("href") || "";

function reportBlock(q) {
  const en = state.lang === "en";
  const box = document.createElement("details");
  box.className = "report";
  const title = document.createElement("summary");
  title.textContent = en ? "Report an error" : "Signaler une erreur";
  const note = document.createElement("p");
  note.textContent = en
    ? "On GitHub, the report is public and an account is needed. By e-mail, no account is needed, but the site author sees your address."
    : "Sur GitHub, le signalement est public et un compte est nécessaire. Par courriel, aucun compte n'est demandé, mais l'auteur du site voit ton adresse.";
  const link = document.createElement("a");
  link.className = "btn-s";
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = en ? "Report on GitHub" : "Signaler sur GitHub";
  link.href = `${ISSUES_URL}?${new URLSearchParams({ title: `${en ? "Possible error" : "Erreur possible"} : ${q.uid}`, body: reportText(q) })}`;
  const mail = document.createElement("a");
  mail.className = "btn-s";
  mail.textContent = en ? "Report by e-mail" : "Signaler par courriel";
  // encodeURIComponent : dans un lien mailto, « + » ne vaut pas une espace.
  mail.href = `${contactAddress()}?subject=${encodeURIComponent(`RévisTerre ${q.uid}`)}&body=${encodeURIComponent(reportText(q))}`;
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "btn-s";
  copy.textContent = en ? "Copy the text" : "Copier le texte";
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(reportText(q));
      copy.textContent = en ? "Copied" : "Copié";
    } catch {
      // Presse-papiers refusé : laisser la personne sélectionner le texte.
      const area = document.createElement("textarea");
      area.readOnly = true;
      area.value = reportText(q);
      area.setAttribute("aria-label", title.textContent);
      copy.replaceWith(area);
      area.select();
    }
  };
  box.append(title, note, link, mail, copy);
  return box;
}
