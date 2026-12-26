// Calculs des trois simulateurs. Montants en millions, sauf la teneur de coupure.
const ECO_CALC = {
  // Recettes annuelles constantes, à partir de l'année qui suit le délai.
  npv({ invest, flow, years, delay, rate }) {
    let total = -invest;
    for (let y = 1; y <= years; y++) total += flow / (1 + rate / 100) ** (delay + y);
    return total;
  },
  // gain : valeur d'une découverte, coût du puits non déduit.
  emv: ({ chance, gain, well }) => (chance / 100) * gain - well,
  // Teneur en % pour laquelle le métal récupéré paie juste le traitement.
  cutoff: ({ cost, price, recovery }) => (100 * cost) / (price * (recovery / 100)),
};
// Réglages : [identifiant, valeur, minimum, maximum, pas, unité, français, anglais]
const ECO_SIMS = [
  {
    id: "npv",
    name: ["Rentabilité d'un projet", "Project profitability"],
    help: ["Augmente seulement le délai avant production et regarde la VAN.", "Increase only the delay before production and watch the NPV."],
    inputs: [
      ["invest", 500, 50, 2000, 50, "M€", "Investissement", "Investment"],
      ["flow", 90, 10, 400, 10, "M€", "Recette nette par an", "Net income per year"],
      ["years", 12, 3, 40, 1, ["ans", "years"], "Durée de production", "Production life"],
      ["delay", 3, 0, 15, 1, ["ans", "years"], "Délai avant production", "Delay before production"],
      ["rate", 8, 0, 15, 1, "%", "Taux d'actualisation", "Discount rate"],
    ],
    result(v, en) {
      const x = ECO_CALC.npv(v);
      return [
        `${en ? "NPV" : "VAN"} : ${ecoNumber(x, 0)} M€`,
        x > 0
          ? en ? "The project creates value at this rate." : "Le projet crée de la valeur à ce taux."
          : en ? "The project loses value at this rate, even if it earns back its cost in plain euros." : "Le projet perd de la valeur à ce taux, même s'il rembourse sa mise en euros courants.",
        x > 0,
      ];
    },
  },
  {
    id: "emv",
    name: ["Forer ou renoncer", "Drill or walk away"],
    help: ["La chance de succès est le chiffre que l'équipe de géologie doit défendre.", "The chance of success is the figure the geology team has to defend."],
    inputs: [
      ["chance", 20, 1, 100, 1, "%", "Chance de succès", "Chance of success"],
      ["gain", 400, 20, 2000, 20, "M€", "Valeur d'une découverte", "Value of a discovery"],
      ["well", 60, 1, 200, 1, "M€", "Coût du puits", "Well cost"],
    ],
    result(v, en) {
      const x = ECO_CALC.emv(v);
      const limit = ecoNumber((100 * v.well) / v.gain, 1);
      return [
        `${en ? "Expected value" : "Valeur espérée"} : ${ecoNumber(x, 1)} M€`,
        v.well >= v.gain
          ? en ? "The well costs as much as a discovery is worth: no chance of success can justify it." : "Le puits coûte autant que vaut une découverte : aucune chance de succès ne le justifie."
          : en ? `Drilling pays on average above ${limit}% chance of success. A single well can still be dry.` : `Forer est rentable en moyenne au-dessus de ${limit} % de chance de succès. Un puits isolé peut rester sec.`,
        x > 0,
      ];
    },
  },
  {
    id: "cutoff",
    name: ["Minerai ou stérile", "Ore or waste"],
    help: ["Fais baisser le cours : une partie du minerai redevient du stérile.", "Lower the price: part of the ore becomes waste again."],
    inputs: [
      ["cost", 20, 5, 100, 1, "€/t", "Coût par tonne de roche traitée", "Cost per tonne of rock processed"],
      ["price", 9000, 2000, 15000, 100, "€/t", "Cours du cuivre", "Copper price"],
      ["recovery", 88, 40, 98, 1, "%", "Métal récupéré à l'usine", "Metal recovered at the plant"],
      ["grade", 0.4, 0.05, 2, 0.05, "%", "Teneur du bloc", "Grade of the block"],
    ],
    result(v, en) {
      const x = ECO_CALC.cutoff(v);
      const ore = v.grade >= x;
      return [
        `${en ? "Cut-off grade" : "Teneur de coupure"} : ${ecoNumber(x, 2)} % Cu`,
        ore
          ? en ? "This block is ore: it pays for its own processing." : "Ce bloc est du minerai : il paie son traitement."
          : en ? "This block is waste: processing it would lose money." : "Ce bloc est du stérile : le traiter ferait perdre de l'argent.",
        ore,
      ];
    },
  },
];
function ecoNumber(x, digits) {
  // Évite d'afficher « -0 ».
  const rounded = Number(x.toFixed(digits)) || 0;
  return rounded.toLocaleString(state.lang === "en" ? "en-GB" : "fr-FR", { maximumFractionDigits: digits });
}
function ecoFigures(list) {
  const at = state.lang === "en" ? 1 : 0;
  return `<ul class="eco-figures">${list
    .map(([value, label, src]) => {
      const [name, url] = ECONOMY.sources[src];
      return `<li><b>${value[at]}</b><span>${label[at]} <a href="${url}" target="_blank" rel="noopener">${name}</a></span></li>`;
    })
    .join("")}</ul>`;
}
function ecoSimulate(id) {
  const sim = ECO_SIMS.find((s) => s.id === id);
  const en = state.lang === "en";
  const values = {};
  for (const [key, , , , , unit] of sim.inputs) {
    const input = document.getElementById(`eco-${id}-${key}`);
    values[key] = Number(input.value);
    const text = `${ecoNumber(values[key], 2)} ${Array.isArray(unit) ? unit[en ? 1 : 0] : unit}`;
    input.previousElementSibling.lastElementChild.textContent = text;
    input.setAttribute("aria-valuetext", text);
  }
  const [title, note, good] = sim.result(values, en);
  const out = document.getElementById(`eco-${id}-out`);
  out.className = "eco-out " + (good ? "good" : "bad");
  out.innerHTML = `<b>${en ? title.replace(" : ", ": ").replace(" % Cu", "% Cu") : title}</b><span>${note}</span>`;
}
function renderEconomy() {
  const el = document.getElementById("economy-content");
  if (!el) return;
  const en = state.lang === "en";
  const at = en ? 1 : 0;
  const t = (fr, english) => (en ? english : fr);
  el.innerHTML = `
${ecoFigures(ECONOMY.figures).replace("eco-figures", "eco-figures eco-top")}
<h3 class="eco-h">${t("D'où vient l'argent, filière par filière", "Where the money comes from, sector by sector")}</h3>
<div class="eco-sectors">${ECONOMY.sectors
    .map(
      (s) => `<details class="card eco-sector" id="eco-${s.id}"><summary>${svgIcon(s.icon)}<strong>${s.name[at]}</strong></summary>
<p>${s.money[at]}</p>
<dl><dt>${t("Ce qui fait varier l'activité", "What drives activity")}</dt><dd>${s.drivers[at]}</dd>
<dt>${t("Ce qu'on attend du géologue", "What geologists are paid for")}</dt><dd>${s.role[at]}</dd></dl>
${ecoFigures(s.figures)}
<div class="career-chips">${s.themes.map((tid) => `<button type="button" class="chip" onclick="goThemeCareers(${tid})">${t("Métiers :", "Careers:")} ${THEMES[tid].name}</button>`).join("")}</div>
${s.game ? `<p class="eco-game">${gameLink(s.game)}</p>` : ""}
</details>`,
    )
    .join("")}</div>
<h3 class="eco-h">${t("Décider avec des chiffres", "Deciding with numbers")}</h3>
<p class="eco-note">${t("Valeurs de départ inventées pour l'exercice. Les modèles sont simplifiés : ni impôt, ni inflation, ni coût de fermeture.", "Starting values are made up for the exercise. The models are simplified: no tax, inflation or closure cost.")}</p>
<div class="eco-sims">${ECO_SIMS.map(
    (sim) => `<section class="card eco-sim"><h4>${sim.name[at]}</h4><p>${sim.help[at]}</p>
${sim.inputs
  .map(
    ([key, value, min, max, step, , fr, english]) =>
      `<div class="eco-input"><span><label for="eco-${sim.id}-${key}">${t(fr, english)}</label> <output for="eco-${sim.id}-${key}"></output></span><input type="range" id="eco-${sim.id}-${key}" min="${min}" max="${max}" step="${step}" value="${value}" oninput="ecoSimulate('${sim.id}')"></div>`,
  )
  .join("")}
<p id="eco-${sim.id}-out" role="status"></p></section>`,
  ).join("")}</div>
<h3 class="eco-h">${t("Notions à connaître", "Key ideas")}</h3>
<div class="eco-notions">${ECONOMY.notions.map(([title, text]) => `<div class="card"><h4>${title[at]}</h4><p>${text[at]}</p></div>`).join("")}</div>
<h3 class="eco-h">${t("Premier emploi", "First job")}</h3>
${ecoFigures(ECONOMY.pay)}
<p class="career-note">${t(
    `Chiffres relevés en ${ECONOMY.checked[0]}, chacun avec sa source. Les effectifs de géoscientifiques par filière ne figurent pas ici, faute de statistique publique fiable trouvée. Avant de citer un chiffre dans un rapport, ouvre la source.`,
    `Figures collected in ${ECONOMY.checked[1]}, each with its source. The number of geoscientists per sector is left out because no reliable public statistic was found. Open the source before quoting a figure in a report.`,
  )}</p>`;
  ECO_SIMS.forEach((sim) => ecoSimulate(sim.id));
}
