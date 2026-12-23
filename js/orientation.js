var CAREER_QUIZ_V2 = {
  questions: [
    {
      id: "env1",
      text: "Comment tu imagines ta semaine de travail idéale ?",
      dims: ["terrain", "bureau", "labo"],
      opts: [
        {
          txt: "En extérieur plusieurs jours : terrain, chantier, affleurement",
          scores: [9, 1, 1],
        },
        {
          txt: "Devant des écrans, à modéliser et analyser des données",
          scores: [1, 9, 1],
        },
        {
          txt: "En laboratoire : microscope, analyses, protocoles",
          scores: [1, 1, 9],
        },
        {
          txt: "Un mix : quelques jours terrain, quelques jours bureau",
          scores: [6, 5, 2],
        },
      ],
    },
    {
      id: "env2",
      text: "On t'annonce une semaine de mauvais temps. Ton réflexe ?",
      dims: ["terrain", "bureau"],
      opts: [
        {
          txt: "Je pars quand même — la météo, c'est pas ma priorité",
          scores: [10, 1],
        },
        {
          txt: "Parfait, j'avance mes analyses et ma modélisation",
          scores: [1, 10],
        },
        {
          txt: "Je prends les données terrain que je peux et je rentre",
          scores: [5, 6],
        },
        {
          txt: "Je réorganise en fonction — s'adapter, c'est le métier",
          scores: [5, 5],
        },
      ],
    },
    {
      id: "env3",
      text: "Ton espace de travail idéal, c'est…",
      dims: ["terrain", "bureau", "labo"],
      opts: [
        {
          txt: "La nature : bottes, carnet, boussole et grand air",
          scores: [10, 0, 0],
        },
        {
          txt: "Un bureau double écran avec de la puissance de calcul",
          scores: [0, 10, 0],
        },
        {
          txt: "Une salle de manip avec des équipements analytiques de pointe",
          scores: [0, 0, 10],
        },
        {
          txt: "Un espace de coworking avec des allers-retours terrain réguliers",
          scores: [5, 6, 2],
        },
      ],
    },
    {
      id: "env4",
      text: "Un rapport de 80 pages ou une demi-journée sur le terrain ?",
      dims: ["terrain", "bureau"],
      opts: [
        {
          txt: "Le terrain, sans hésiter — les rapports, c'est la corvée",
          scores: [10, 2],
        },
        {
          txt: "Le rapport — structurer une analyse me passionne",
          scores: [2, 10],
        },
        { txt: "Les deux m'attirent selon le moment", scores: [6, 6] },
        {
          txt: "Dépend du sujet — certains rapports sont vraiment intéressants",
          scores: [4, 7],
        },
      ],
    },
    {
      id: "cer1",
      text: "Face à un problème géologique sans réponse connue, tu ressens…",
      dims: ["certitude", "exploration"],
      opts: [
        {
          txt: "De l'excitation — l'incertitude, c'est la richesse de la géologie",
          scores: [2, 10],
        },
        {
          txt: "Une envie de converger vite vers une réponse solide",
          scores: [10, 2],
        },
        {
          txt: "De la curiosité mais avec une méthode rigoureuse",
          scores: [5, 7],
        },
        { txt: "De l'inconfort si ça dure trop longtemps", scores: [8, 3] },
      ],
    },
    {
      id: "cer2",
      text: "Tu travailles mieux sur des projets…",
      dims: ["certitude", "exploration"],
      opts: [
        {
          txt: "D'exploration : chercher ce qui existe, sans garantie de succès",
          scores: [1, 10],
        },
        {
          txt: "De production / exploitation : optimiser ce qu'on connaît",
          scores: [10, 1],
        },
        {
          txt: "De R&D appliquée : explorer des méthodes pour résoudre des problèmes réels",
          scores: [4, 7],
        },
        {
          txt: "De conformité / réglementation : des règles claires à appliquer",
          scores: [10, 1],
        },
      ],
    },
    {
      id: "cer3",
      text: "Ton rapport au risque professionnel ?",
      dims: ["certitude", "exploration"],
      opts: [
        {
          txt: "Secteurs cycliques (pétrole, mines) : je prends le risque pour la rémunération",
          scores: [2, 9],
        },
        {
          txt: "Secteur public ou parapublic : je préfère la stabilité",
          scores: [10, 1],
        },
        {
          txt: "Bureaux d'études : un bon équilibre risque / stabilité",
          scores: [6, 4],
        },
        {
          txt: "Startups, innovation, nouveaux secteurs : le risque calculé m'attire",
          scores: [3, 9],
        },
      ],
    },
    {
      id: "cer4",
      text: "Un projet d'exploration ne trouve rien après 2 ans. Tu te dis…",
      dims: ["certitude", "exploration"],
      opts: [
        {
          txt: "C'est frustrant mais c'est le jeu — ça forge l'expérience",
          scores: [3, 9],
        },
        {
          txt: "J'aurais eu besoin de livrables concrets plus tôt",
          scores: [9, 2],
        },
        {
          txt: "Je l'aurais mieux géré en posant des jalons intermédiaires",
          scores: [7, 5],
        },
        {
          txt: "C'est le moment de pivoter et de réorienter la stratégie",
          scores: [5, 7],
        },
      ],
    },
    {
      id: "soc1",
      text: "Dans ton travail idéal, tu interagis avec d'autres personnes…",
      dims: ["contact"],
      opts: [
        {
          txt: "Constamment : clients, collectivités, équipes pluridisciplinaires",
          scores: [10],
        },
        {
          txt: "Régulièrement mais pas tout le temps — je travaille seul aussi",
          scores: [6],
        },
        {
          txt: "Peu — je préfère me concentrer sur mes données et mon travail",
          scores: [2],
        },
        {
          txt: "Seulement quand c'est nécessaire : je suis efficace en solo",
          scores: [1],
        },
      ],
    },
    {
      id: "soc2",
      text: "Un collègue bloque sur un problème. Tu…",
      dims: ["contact"],
      opts: [
        {
          txt: "J'adore ça : on cherche ensemble, j'aime transmettre et débloquer",
          scores: [10],
        },
        {
          txt: "Je lui explique rapidement et je retourne à mon travail",
          scores: [4],
        },
        {
          txt: "Je lui indique des pistes mais c'est lui qui doit chercher",
          scores: [3],
        },
        {
          txt: "Je lui envoie un lien ou un doc — je ne suis pas prof",
          scores: [1],
        },
      ],
    },
    {
      id: "soc3",
      text: "Enseigner, former, expliquer la géologie à des non-spécialistes…",
      dims: ["contact"],
      opts: [
        {
          txt: "C'est une de mes motivations profondes — la transmission m'anime",
          scores: [10],
        },
        {
          txt: "J'aime bien de temps en temps, mais ce n'est pas le cœur de mon travail",
          scores: [5],
        },
        {
          txt: "Je le fais si c'est demandé mais ce n'est pas ce que je cherche",
          scores: [2],
        },
        {
          txt: "Je préfère largement travailler avec des experts qu'expliquer les bases",
          scores: [1],
        },
      ],
    },
    {
      id: "mob1",
      text: "Partir 6 semaines en mission dans un pays étranger (Afrique, Asie, Arctique)…",
      dims: ["mobilite"],
      opts: [
        {
          txt: "C'est exactement ce que je cherche — l'aventure est une motivation",
          scores: [10],
        },
        {
          txt: "Je suis partant si c'est ponctuel (1-2 fois par an)",
          scores: [6],
        },
        {
          txt: "Si c'est vraiment nécessaire, ok, mais je préfère rester proche",
          scores: [3],
        },
        {
          txt: "Non — ma vie personnelle et ma stabilité géographique sont prioritaires",
          scores: [1],
        },
      ],
    },
    {
      id: "mob2",
      text: "Une offre d'emploi géniale mais à Houston, Aberdeen ou Dubai. Tu…",
      dims: ["mobilite"],
      opts: [
        {
          txt: "Je postule sans hésiter — c'est une opportunité que je ne rate pas",
          scores: [10],
        },
        {
          txt: "Je postule en vérifiant si un retour en France est possible à terme",
          scores: [7],
        },
        {
          txt: "Je postule mais j'ai besoin de temps pour réfléchir à l'impact perso",
          scores: [4],
        },
        {
          txt: "Je ne postule pas — l'expatriation n'entre pas dans mon projet de vie",
          scores: [1],
        },
      ],
    },
    {
      id: "mob3",
      text: "Le travail en rota (28 jours sur site / 28 jours off), c'est…",
      dims: ["mobilite"],
      opts: [
        {
          txt: "Un mode de vie que je trouve attractif — immersion totale puis vrai repos",
          scores: [10],
        },
        { txt: "Acceptable si la rémunération compense bien", scores: [6] },
        {
          txt: "Difficile à envisager sur la durée — besoin d'un rythme plus régulier",
          scores: [3],
        },
        { txt: "Incompatible avec ma vie personnelle", scores: [1] },
      ],
    },
    {
      id: "imp1",
      text: "Ce qui compte le plus dans ton travail idéal…",
      dims: ["impact"],
      opts: [
        {
          txt: "Contribuer à un enjeu majeur : eau, énergie, adaptation climatique",
          scores: [10],
        },
        {
          txt: "Produire une expertise technique reconnue dans mon domaine",
          scores: [5],
        },
        {
          txt: "Résoudre des problèmes concrets et mesurables au quotidien",
          scores: [7],
        },
        {
          txt: "Évoluer dans un environnement intellectuellement stimulant",
          scores: [4],
        },
      ],
    },
    {
      id: "imp2",
      text: "Dans 20 ans, tu veux pouvoir dire…",
      dims: ["impact"],
      opts: [
        {
          txt: "J'ai contribué à la sécurité de l'eau potable de millions de personnes",
          scores: [10],
        },
        {
          txt: "J'ai publié des travaux qui ont fait avancer la compréhension de la Terre",
          scores: [6],
        },
        {
          txt: "J'ai optimisé des milliards de dollars d'actifs pour mes clients",
          scores: [3],
        },
        {
          txt: "J'ai formé des centaines d'étudiants qui font maintenant de belles choses",
          scores: [9],
        },
      ],
    },
    {
      id: "imp3",
      text: "La transition énergétique comme sujet de travail…",
      dims: ["impact", "exploration"],
      opts: [
        {
          txt: "C'est LA raison pour laquelle je veux travailler dans les géosciences",
          scores: [10, 7],
        },
        {
          txt: "Un enjeu important, mais ce n'est pas ce qui motive mes choix pro",
          scores: [4, 3],
        },
        {
          txt: "Intéressant, je voudrais y contribuer même indirectement",
          scores: [7, 5],
        },
        {
          txt: "Je préfère des enjeux plus fondamentaux ou plus immédiats",
          scores: [3, 4],
        },
      ],
    },
    {
      id: "int1",
      text: "En géosciences, ce qui te captive le plus c'est…",
      dims: ["terrain", "bureau", "labo", "exploration"],
      opts: [
        {
          txt: "Lire dans les roches l'histoire de la Terre — c'est du déchiffrement",
          scores: [6, 3, 5, 8],
        },
        {
          txt: "La modélisation numérique — donner des chiffres à des processus complexes",
          scores: [1, 9, 3, 5],
        },
        {
          txt: "L'exploration — chercher ce qui n'a pas encore été trouvé",
          scores: [7, 2, 2, 10],
        },
        {
          txt: "L'application — résoudre un problème concret qui a un impact immédiat",
          scores: [4, 6, 3, 5],
        },
      ],
    },
    {
      id: "int2",
      text: "Tu dois présenter tes résultats. Tu préfères…",
      dims: ["contact", "bureau"],
      opts: [
        {
          txt: "Une présentation orale devant des décideurs ou un public",
          scores: [9, 3],
        },
        { txt: "Un rapport écrit détaillé et rigoureux", scores: [2, 9] },
        { txt: "Une discussion technique entre pairs", scores: [6, 5] },
        {
          txt: "Une carte ou un modèle visuel qui parle d'elle-même",
          scores: [4, 7],
        },
      ],
    },
    {
      id: "int3",
      text: "Face à une incertitude géologique, tu as tendance à…",
      dims: ["certitude", "exploration"],
      opts: [
        {
          txt: "Multiplier les données pour réduire l'incertitude avant de conclure",
          scores: [8, 3],
        },
        {
          txt: "Proposer une hypothèse et la tester rapidement",
          scores: [3, 9],
        },
        {
          txt: "Quantifier l'incertitude et la présenter clairement avec plusieurs scénarios",
          scores: [6, 6],
        },
        {
          txt: "Chercher des analogues dans la littérature ou d'autres gisements",
          scores: [5, 7],
        },
      ],
    },
    {
      id: "spe1",
      text: "Si tu devais choisir une spécialité géoscientifique dès maintenant…",
      dims: ["terrain", "bureau", "labo", "contact", "impact"],
      opts: [
        {
          txt: "Hydrogéologie — l'eau souterraine, c'est vital et passionnant",
          scores: [6, 6, 3, 6, 9],
        },
        {
          txt: "Exploration minière ou pétrolière — trouver des ressources",
          scores: [7, 5, 2, 4, 5],
        },
        {
          txt: "Géotechnique / risques — construire sur un sol sûr, protéger les gens",
          scores: [6, 6, 2, 7, 8],
        },
        {
          txt: "Recherche / pétrologie / géochimie — comprendre les processus profonds",
          scores: [3, 5, 8, 4, 5],
        },
      ],
    },
    {
      id: "spe2",
      text: "Lequel de ces défis te donne envie de te lever le matin ?",
      dims: ["exploration", "impact", "mobilite"],
      opts: [
        {
          txt: "Trouver un gisement de lithium dans une zone encore peu explorée",
          scores: [9, 8, 8],
        },
        {
          txt: "Prévenir une catastrophe naturelle en détectant un glissement avant qu'il arrive",
          scores: [5, 10, 3],
        },
        {
          txt: "Modéliser l'aquifère qui alimente une ville de 500 000 habitants",
          scores: [4, 10, 2],
        },
        {
          txt: "Découvrir un nouvel organisme fossile qui réécrit un chapitre de l'évolution",
          scores: [9, 7, 5],
        },
      ],
    },
    {
      id: "val1",
      text: "Entre ces quatre trajectoires, laquelle t'attire le plus ?",
      dims: ["certitude", "exploration", "contact", "mobilite"],
      opts: [
        {
          txt: "Expert technique reconnu dans mon domaine — être la référence",
          scores: [7, 5, 3, 4],
        },
        {
          txt: "Entrepreneur / consultant — créer de la valeur avec mon expertise",
          scores: [4, 8, 5, 7],
        },
        {
          txt: "Manager d'une équipe pluridisciplinaire — faire grandir les autres",
          scores: [8, 3, 9, 3],
        },
        {
          txt: "Chercheur — repousser les frontières de la connaissance",
          scores: [3, 10, 4, 5],
        },
      ],
    },
    {
      id: "sub1",
      text: "Une carotte de forage vient de remonter du fond. Tu fais quoi en premier ?",
      dims: ["terrain", "labo", "exploration", "certitude"],
      opts: [
        {
          txt: "Je la touche, je la sens, j'observe la lithologie directement",
          scores: [9, 4, 7, 4],
        },
        {
          txt: "Je la numérise et je commence l'interprétation numérique",
          scores: [2, 7, 5, 7],
        },
        {
          txt: "Je prépare immédiatement les échantillons pour les analyses géochimiques",
          scores: [2, 10, 5, 6],
        },
        {
          txt: "Je commence par la décrire et la logger selon le protocole",
          scores: [5, 6, 4, 9],
        },
      ],
    },
    {
      id: "sub2",
      text: "À quelle profondeur tu aimes imaginer travailler ?",
      dims: ["exploration", "certitude", "impact"],
      opts: [
        {
          txt: "En surface — affleurement, cartographie, ce qu'on voit",
          scores: [3, 7, 6],
        },
        {
          txt: "Les premiers mètres à quelques centaines — fondations, aquifères, SSP",
          scores: [4, 8, 8],
        },
        {
          txt: "Quelques kilomètres — réservoirs, géothermie profonde, ressources",
          scores: [9, 4, 7],
        },
        {
          txt: "Très profond : manteau, noyau, processus fondamentaux",
          scores: [8, 3, 5],
        },
      ],
    },
    {
      id: "sub3",
      text: "Tu dois interpréter une section sismique. Ton sentiment ?",
      dims: ["bureau", "certitude", "exploration"],
      opts: [
        {
          txt: "J'adore — lire le sous-sol comme un livre, c'est fascinant",
          scores: [8, 5, 9],
        },
        {
          txt: "C'est utile mais je préfère les données de terrain directes",
          scores: [3, 7, 4],
        },
        {
          txt: "Intéressant si je peux valider avec des puits à côté",
          scores: [6, 8, 5],
        },
        {
          txt: "Je préfère la modélisation numérique à l'interprétation visuelle",
          scores: [7, 6, 6],
        },
      ],
    },
    {
      id: "sub4",
      text: "Un puits dévié à 4 000 m dans un terrain difficile. Tu es…",
      dims: ["terrain", "mobilite", "certitude", "exploration"],
      opts: [
        {
          txt: "Le géologue de puits — je suis là 24h/24 sur le site",
          scores: [9, 9, 5, 7],
        },
        {
          txt: "L'ingénieur réservoir — j'interprète les données depuis le bureau",
          scores: [2, 3, 8, 5],
        },
        {
          txt: "Le géophysicien — j'ai conçu le programme sismique en amont",
          scores: [3, 4, 7, 6],
        },
        {
          txt: "Le géologue de surface — j'ai fourni le modèle structural de départ",
          scores: [6, 5, 5, 7],
        },
      ],
    },
    {
      id: "val2",
      text: "Ce que tu refuses absolument dans un travail, c'est…",
      dims: ["certitude", "contact", "mobilite", "impact"],
      opts: [
        {
          txt: "L'instabilité : secteurs cycliques, CDD, projets précaires",
          scores: [10, 5, 5, 5],
        },
        {
          txt: "L'isolement : travailler seul dans son coin sans échanges",
          scores: [5, 10, 5, 5],
        },
        {
          txt: "La sédentarité : toujours au même endroit, jamais de terrain",
          scores: [5, 5, 10, 5],
        },
        {
          txt: "L'absence d'impact : faire des rapports qui finissent dans un tiroir",
          scores: [5, 5, 5, 10],
        },
      ],
    },
  ],
};
// Les huit critères : clé, icône, nom, puis ce que veulent dire une note basse et une note haute.
const CAREER_DIMS = {
  fr: [
    ["terrain", "boot", "Terrain", "peu de terrain", "beaucoup de terrain"],
    ["bureau", "laptop", "Bureau", "peu de bureau", "travail de bureau et d'analyse"],
    ["labo", "microscope", "Labo", "peu de laboratoire", "travail en laboratoire"],
    ["certitude", "check", "Certitude", "place à l'incertitude", "cadre structuré"],
    ["exploration", "search", "Exploration", "peu d'exploration", "goût de la découverte"],
    ["contact", "handshake", "Contact", "travail plutôt en solo", "beaucoup de contacts"],
    ["mobilite", "plane", "Mobilité", "peu de déplacements", "forte mobilité"],
    ["impact", "target", "Impact", "expertise technique avant tout", "impact sur la société"],
  ],
  en: [
    ["terrain", "boot", "Field", "little fieldwork", "a lot of fieldwork"],
    ["bureau", "laptop", "Office", "little office work", "office and analysis work"],
    ["labo", "microscope", "Lab", "little lab work", "laboratory work"],
    ["certitude", "check", "Certainty", "room for uncertainty", "a structured setting"],
    ["exploration", "search", "Exploration", "little exploration", "a taste for discovery"],
    ["contact", "handshake", "Contact", "mostly solo work", "a lot of contact"],
    ["mobilite", "plane", "Mobility", "little travel", "high mobility"],
    ["impact", "target", "Impact", "technical expertise first", "impact on society"],
  ],
};
// Réponses et métiers n'utilisent pas la même échelle : la moyenne des réponses ne
// peut atteindre ni 0 ni 10. Chacun est donc situé par rapport à son propre milieu :
// 0 au milieu, SPAN pour la réponse la plus tranchée possible.
const CAREER_MATCH = {
  SPAN: 2.5,
  // En dessous, les réponses s'annulent trop pour départager les métiers.
  CLEAR: 2,
  mean: (list) => list.reduce((a, b) => a + b, 0) / list.length,
  // picks : indice de la réponse choisie pour chaque question.
  profile(picks) {
    const { questions } = CAREER_QUIZ_V2;
    const values = {};
    for (const [dim] of CAREER_DIMS.fr) {
      const asked = questions
        .map((q, i) => ({ list: q.opts.map((o) => o.scores[q.dims.indexOf(dim)]), pick: picks[i] }))
        .filter(({ list }) => list[0] !== undefined);
      const over = (fn) => this.mean(asked.map(fn));
      const gap = over((q) => q.list[q.pick]) - over((q) => this.mean(q.list));
      const room = over((q) => (gap > 0 ? Math.max : Math.min)(...q.list)) - over((q) => this.mean(q.list));
      values[dim] = gap ? this.SPAN * (gap / Math.abs(room)) : 0;
    }
    return values;
  },
  clear(values) {
    return Math.hypot(...Object.values(values)) >= this.CLEAR;
  },
  rank(values) {
    const stats = CAREER_DIMS.fr.map(([dim]) => {
      const all = CAREERS.map((c) => c.profile[dim]);
      const mean = this.mean(all);
      return { dim, mean, spread: Math.sqrt(this.mean(all.map((v) => (v - mean) ** 2))) };
    });
    return CAREERS.map((career) => {
      const parts = stats.map(({ dim, mean, spread }) => {
        const job = (career.profile[dim] - mean) / spread;
        return { dim, user: values[dim], job, gap: Math.abs(values[dim] - job) };
      });
      // « common » : penchants nets et de même sens, les plus marqués d'abord.
      const strength = (p) => Math.min(Math.abs(p.user), Math.abs(p.job));
      const worst = parts.reduce((a, b) => (b.gap > a.gap ? b : a));
      return {
        career,
        dist: Math.hypot(...parts.map((p) => p.gap)),
        agree: parts.filter((p) => p.gap <= 1).length,
        common: parts
          .filter((p) => p.user * p.job > 0 && strength(p) >= 0.4)
          .sort((a, b) => strength(b) - strength(a))
          .slice(0, 3),
        worst: worst.gap > 1 ? worst : null,
      };
    }).sort((a, b) => a.dist - b.dist);
  },
  // Un seul métier par groupe de fiches presque identiques.
  top(values) {
    const seen = new Set();
    return this.rank(values)
      .filter(({ career }) => !seen.has(career.id) && careerGroup(career.id).forEach((id) => seen.add(id)) === undefined)
      .slice(0, 6);
  },
};
let _careerPicks = [];
function startCareerQuiz() {
  _careerPicks = [];
  renderCareerQuestion();
}
function renderCareerQuestion() {
  const el = document.getElementById("career-quiz-area");
  if (!el) return;
  const qs = CAREER_QUIZ_V2.questions;
  const step = _careerPicks.length;
  if (step >= qs.length) {
    _showCareerResult();
    return;
  }
  const q = qs[step];
  const [text, ...options] =
    state.lang === "en" ? CAREER_QUIZ_EN[q.id] : [q.text, ...q.opts.map((o) => o.txt)];
  el.innerHTML = `
<div style="margin-bottom:4px;font-size:.8rem;color:var(--muted);font-family:var(--sans)">Question ${step + 1} / ${qs.length}</div>
<div style="background:var(--lt-border);border-radius:2px;height:4px;margin-bottom:20px">
<div style="background:var(--gold);height:100%;width:${Math.round((step / qs.length) * 100)}%;transition:width .3s;border-radius:2px"></div>
</div>
<p style="font-family:var(--serif);font-size:1.05rem;font-weight:700;color:var(--ink);margin-bottom:18px;line-height:1.5">${text}</p>
<div style="display:flex;flex-direction:column;gap:8px">
${options
  .map(
    (option, i) => `
<button class="card" onclick="_answerCareerQ(${i})" style="cursor:pointer;text-align:left;font:.94rem/1.45 var(--sans)">
<span style="display:inline-block;min-width:22px;font-family:var(--sans);font-size:.8rem;color:var(--muted)">${"ABCD"[i]}.</span>
${option}
</button>`,
  )
  .join("")}
</div>`;
}
function _answerCareerQ(optIdx) {
  _careerPicks.push(optIdx);
  renderCareerQuestion();
}
function _showCareerResult() {
  const el = document.getElementById("career-quiz-area");
  if (!el) return;
  const en = state.lang === "en";
  const T = en
    ? {
        profile: "Your geoscience profile",
        flat: "No strong preference",
        vague:
          "Your answers often balance each other out: no clear preference stands out. Take these six careers as starting points, not as a result.",
        dims: "Your 8 criteria",
        scale: "The middle of the bar is a neutral answer.",
        jobs: "Six careers to explore",
        levels: ["Very close", "Close", "To explore"],
        agree: (n) => `${n} of 8 criteria match`,
        common: "In common",
        none: "no strong shared preference",
        check: "Main gap",
        more: "more than your answers suggest",
        less: "less than your answers suggest",
        view: "View career sheet: ",
        again: "Start again",
        all: "See all careers →",
      }
    : {
        profile: "Ton profil géosciences",
        flat: "Pas de préférence marquée",
        vague:
          "Tes réponses s'équilibrent souvent : aucune préférence nette ne se dégage. Prends ces six métiers comme des pistes, pas comme un résultat.",
        dims: "Tes 8 critères",
        scale: "Le milieu de la barre correspond à une réponse neutre.",
        jobs: "Six métiers à explorer",
        levels: ["Très proche", "Proche", "À explorer"],
        agree: (n) => `${n} critères sur 8 concordent`,
        common: "En commun",
        none: "aucune préférence nette partagée",
        check: "Écart principal",
        more: "plus que dans tes réponses",
        less: "moins que dans tes réponses",
        view: "Voir la fiche métier : ",
        again: "Recommencer",
        all: "Voir tous les métiers →",
      };
  const dims = CAREER_DIMS[en ? "en" : "fr"];
  const say = (dim, value) => dims.find((d) => d[0] === dim)[value > 0 ? 4 : 3];
  const values = CAREER_MATCH.profile(_careerPicks);
  const clear = CAREER_MATCH.clear(values);
  const top = dims
    .filter(([dim]) => Math.abs(values[dim]) >= 0.5)
    .sort((a, b) => Math.abs(values[b[0]]) - Math.abs(values[a[0]]))
    .slice(0, 3);
  // Sans préférence nette, tout métier moyen semblerait proche : on ne l'affirme pas.
  const level = (m) => (!clear || m.agree < 6 ? 2 : m.agree < 8 ? 1 : 0);
  el.innerHTML = `
<div class="orient-profile">
<div class="orient-title">${T.profile}</div>
<div class="orient-chips">${top.length ? top.map((d) => `<span>${svgIcon(d[1])} ${say(d[0], values[d[0]])}</span>`).join("") : `<span>${T.flat}</span>`}</div>
</div>
${clear ? "" : `<p class="career-note" id="orient-vague">${T.vague}</p>`}
<div class="orient-title">${T.dims}</div>
<div class="orient-dims">
${dims
  .map(
    ([dim, icon, name]) => `<div title="${say(dim, values[dim] || 1)}"><span>${svgIcon(icon)}</span><span>${name}</span>
<div class="orient-bar"><i style="left:${50 + Math.min(0, values[dim] / CAREER_MATCH.SPAN) * 50}%;width:${(Math.abs(values[dim]) / CAREER_MATCH.SPAN) * 50}%"></i></div></div>`,
  )
  .join("")}
</div>
<p class="orient-scale">${T.scale}</p>
<div class="orient-title">${T.jobs}</div>
<div class="orient-jobs">
${CAREER_MATCH.top(values)
  .sort((a, b) => b.agree - a.agree)
  .map((m) => {
    const c = m.career;
    const why = m.common.map((p) => say(p.dim, p.job)).join(", ") || T.none;
    return `
<button class="card" onclick="showCareer('${c.id}')" aria-label="${T.view}${c.title}">
<span class="orient-icon">${svgIcon(c.icon)}</span>
<span class="orient-text">
<strong>${c.title}</strong>
<small class="career-dom" style="--dom:${careerColor(c)}">${c.domain}</small>
<span><b>${T.common}</b> ${why}</span>
${m.worst ? `<span><b>${T.check}</b> ${dims.find((d) => d[0] === m.worst.dim)[2]}, ${m.worst.job > m.worst.user ? T.more : T.less}</span>` : ""}
</span>
<span class="orient-level" data-level="${level(m)}"><b>${T.levels[level(m)]}</b><small>${T.agree(m.agree)}</small></span>
</button>`;
  })
  .join("")}
</div>
<div style="display:flex;gap:10px;flex-wrap:wrap">
<button onclick="startCareerQuiz()" class="btn-p" style="font-size:.87rem">${svgIcon("repeat")} ${T.again}</button>
<button onclick="go('careers')" class="btn-s" style="font-size:.87rem">${T.all}</button>
</div>`;
}
var _careerFilter = "all";
var _careerSearch = "";
var DOMAIN_COLORS = {
  "Exploration pétrolière": "#c0392b",
  "Mines & Carrières": "#7d5a3c",
  "Hydrogéologie & Eau": "#2471a3",
  "Géotechnique & BTP": "#7f8c8d",
  "Géothermie & Stockage": "#e74c3c",
  "Environnement & Risques": "#27ae60",
  "Enseignement & Recherche": "#8e44ad",
  "Cartographie & SIG": "#16a085",
  "Conseil & Numérique": "#2c3e50",
  "Géologie Marine & Offshore": "#1a5276",
  "Administration & International": "#6c3483",
  Spécialités: "#935116",
};
