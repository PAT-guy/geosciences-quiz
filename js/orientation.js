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
  computeMatches(userScores) {
    const dims = [
      "terrain",
      "bureau",
      "labo",
      "certitude",
      "exploration",
      "contact",
      "mobilite",
      "impact",
    ];
    // Signal subsurface profonde : exploration élevée + mobilité élevée + certitude modérée
    const subsurfaceSignal =
      ((userScores.exploration || 5) + (userScores.mobilite || 5)) / 2 -
      (userScores.certitude || 5) * 0.3;
    // Domaines qui bénéficient du signal subsurface
    const subsurfaceDomains = [
      "Exploration pétrolière",
      "Mines & Carrières",
      "Géothermie & Stockage",
    ];
    return CAREERS.filter((c) => c.profile)
      .map((c) => {
        let dist = 0;
        dims.forEach((d) => {
          const u = userScores[d] || 0;
          const m = c.profile[d] !== undefined ? c.profile[d] : 5;
          dist += Math.pow(u - m, 2);
        });
        // Bonus subsurface : réduit la distance pour les métiers profonds si signal fort
        let bonus = 0;
        if (subsurfaceSignal > 4 && subsurfaceDomains.includes(c.domain))
          bonus = subsurfaceSignal * 0.4;
        const adjDist = Math.max(0, Math.sqrt(dist) - bonus);
        return {
          career: c,
          dist: adjDist,
          score: Math.max(0, 100 - Math.round(adjDist * 3)),
        };
      })
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 6);
  },
};
var _quizV2State = {
  step: 0,
  dimAccum: {
    terrain: [],
    bureau: [],
    labo: [],
    certitude: [],
    exploration: [],
    contact: [],
    mobilite: [],
    impact: [],
  },
};
function startCareerQuiz() {
  _quizV2State = {
    step: 0,
    dimAccum: {
      terrain: [],
      bureau: [],
      labo: [],
      certitude: [],
      exploration: [],
      contact: [],
      mobilite: [],
      impact: [],
    },
  };
  renderCareerQuestion();
}
function renderCareerQuestion() {
  const el = document.getElementById("career-quiz-area");
  if (!el) return;
  const qs = CAREER_QUIZ_V2.questions;
  const step = _quizV2State.step;
  if (step >= qs.length) {
    _showCareerResult();
    return;
  }
  const q = qs[step];
  const total = qs.length;
  const pct = Math.round((step / total) * 100);
  const dimLabels = {
    terrain: "🥾 Terrain",
    bureau: "💻 Bureau",
    labo: "🔬 Labo",
    certitude: "✅ Certitude",
    exploration: "🔍 Exploration",
    contact: "🤝 Contact",
    mobilite: "✈️ Mobilité",
    impact: "🎯 Impact",
  };
  const dimTag = q.dims.map((d) => dimLabels[d] || d).join(" · ");
  el.innerHTML = `
<div style="margin-bottom:4px;display:flex;justify-content:space-between;align-items:center">
<span style="font-size:.72rem;color:var(--muted);font-family:'JetBrains Mono',monospace">Question ${step + 1} / ${total}</span>
<span style="font-size:.62rem;color:var(--gold);background:var(--surface-dark);padding:2px 8px;font-family:'JetBrains Mono',monospace">${dimTag}</span>
</div>
<div style="background:var(--lt-border);border-radius:2px;height:4px;margin-bottom:20px">
<div style="background:var(--gold);height:100%;width:${pct}%;transition:width .3s;border-radius:2px"></div>
</div>
<p style="font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:700;color:var(--ink);margin-bottom:18px;line-height:1.5">${q.text}</p>
<div style="display:flex;flex-direction:column;gap:8px">
${q.opts
  .map(
    (o, i) => `
<button onclick="_answerCareerQ(${i})"
style="text-align:left;padding:13px 16px;background:var(--card-bg);border:1px solid var(--lt-border);
cursor:pointer;font-size:.88rem;color:var(--ink);line-height:1.5;font-family:inherit;
transition:all .12s"
onmouseover="this.style.borderColor='var(--gold)';this.style.background='#fffbf2'"
onmouseout="this.style.borderColor='var(--lt-border)';this.style.background='white'">
<span style="display:inline-block;min-width:22px;font-family:'JetBrains Mono',monospace;font-size:.75rem;color:var(--muted)">${["A", "B", "C", "D"][i]}.</span>
${o.txt}
</button>`,
  )
  .join("")}
</div>`;
}
function _answerCareerQ(optIdx) {
  const q = CAREER_QUIZ_V2.questions[_quizV2State.step];
  const scores = q.opts[optIdx].scores;
  q.dims.forEach((d, i) => {
    if (!_quizV2State.dimAccum[d]) _quizV2State.dimAccum[d] = [];
    _quizV2State.dimAccum[d].push(scores[i] !== undefined ? scores[i] : 5);
  });
  _quizV2State.step++;
  renderCareerQuestion();
}
function _showCareerResult() {
  const el = document.getElementById("career-quiz-area");
  if (!el) return;
  const userScores = {};
  const dims = [
    "terrain",
    "bureau",
    "labo",
    "certitude",
    "exploration",
    "contact",
    "mobilite",
    "impact",
  ];
  dims.forEach((d) => {
    const vals = _quizV2State.dimAccum[d] || [];
    userScores[d] = vals.length
      ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
      : 5;
  });
  const matches = CAREER_QUIZ_V2.computeMatches(userScores);
  const dimLabels = [
    {
      key: "terrain",
      label: "Terrain",
      icon: "🥾",
      lo: "Bureau/Labo",
      hi: "Terrain physique",
    },
    {
      key: "bureau",
      label: "Bureau",
      icon: "💻",
      lo: "Terrain/Labo",
      hi: "Analyse & bureau",
    },
    {
      key: "labo",
      label: "Labo",
      icon: "🔬",
      lo: "Terrain/Bureau",
      hi: "Analytique & labo",
    },
    {
      key: "certitude",
      icon: "✅",
      label: "Certitude",
      lo: "Ambiguïté OK",
      hi: "Cadre structuré",
    },
    {
      key: "exploration",
      icon: "🔍",
      label: "Exploration",
      lo: "Certitude",
      hi: "Découverte",
    },
    {
      key: "contact",
      label: "Contact",
      icon: "🤝",
      lo: "Solo",
      hi: "Très social",
    },
    {
      key: "mobilite",
      label: "Mobilité",
      icon: "✈️",
      lo: "Sédentaire",
      hi: "Expatriation OK",
    },
    {
      key: "impact",
      label: "Impact",
      icon: "🎯",
      lo: "Technique pur",
      hi: "Impact sociétal fort",
    },
  ];
  const sorted = dims
    .slice()
    .sort((a, b) => (userScores[b] || 0) - (userScores[a] || 0));
  const top3 = sorted
    .slice(0, 3)
    .map((d) => dimLabels.find((l) => l.key === d));
  el.innerHTML = `
<div style="background:var(--surface-dark);color:var(--text-on-dark);padding:20px 22px;margin-bottom:20px;border-bottom:3px solid var(--gold)">
<div style="font-size:.62rem;color:rgba(242,236,224,.45);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px">Ton profil géosciences</div>
<div style="display:flex;gap:8px;flex-wrap:wrap">
${top3.map((d) => `<span style="background:rgba(184,147,58,.2);border:1px solid rgba(184,147,58,.35);padding:4px 11px;font-size:.74rem;color:var(--gold-lt);font-family:'JetBrains Mono',monospace">${d.icon} ${d.hi}</span>`).join("")}
</div>
</div>
<div style="margin-bottom:20px">
<div style="font-size:.75rem;color:var(--muted);margin-bottom:12px;text-transform:uppercase;letter-spacing:.06em">Tes 8 dimensions</div>
<div style="display:grid;gap:6px">
${dimLabels
  .map((d) => {
    const s = userScores[d.key] || 0;
    return `<div style="display:flex;align-items:center;gap:10px">
<span style="min-width:22px;font-size:1rem">${d.icon}</span>
<span style="min-width:75px;font-size:.72rem;color:var(--muted)">${d.label}</span>
<div style="flex:1;background:var(--lt-border);height:8px;border-radius:2px;overflow:hidden">
<div style="background:${s >= 7 ? "var(--rust)" : s >= 4 ? "var(--gold)" : "var(--lt-border)"};height:100%;width:${s * 10}%;border-radius:2px;transition:width .5s"></div>
</div>
<span style="min-width:28px;font-family:'JetBrains Mono',monospace;font-size:.72rem;color:var(--muted)">${s}/10</span>
</div>`;
  })
  .join("")}
</div>
</div>
<div style="margin-bottom:8px;font-size:.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Métiers qui te correspondent</div>
<div style="display:flex;flex-direction:column;gap:10px;margin-bottom:22px">
${matches
  .map((m, i) => {
    const c = m.career;
    const col = DOMAIN_COLORS[c.domain] || "var(--rust)";
    return `
<div onclick="showCareer('${c.id}')" role="button" tabindex="0" aria-label="Voir la fiche métier : ${c.title}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showCareer('${c.id}')}"
style="background:var(--card-bg);border:1px solid var(--lt-border);border-left:4px solid ${col};
padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:12px;
transition:box-shadow .15s"
onmouseover="this.style.boxShadow='0 2px 10px rgba(0,0,0,.09)'"
onmouseout="this.style.boxShadow='none'">
<div style="font-family:'JetBrains Mono',monospace;font-size:1.2rem;font-weight:700;color:${col};min-width:28px;text-align:center">${i + 1}</div>
<span style="font-size:1.4rem">${c.icon}</span>
<div style="flex:1">
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:.95rem;color:var(--ink)">${c.title}</div>
<div style="font-size:.68rem;color:${col};text-transform:uppercase;letter-spacing:.04em;margin-top:2px">${c.domain}</div>
<div style="font-size:.74rem;color:var(--muted);margin-top:4px">💰 ${c.salary}</div>
</div>
<div style="text-align:center;min-width:52px">
<div style="font-size:1.1rem;font-weight:700;color:${m.score >= 75 ? "var(--correct)" : m.score >= 50 ? "var(--gold)" : "var(--muted)"};font-family:'JetBrains Mono',monospace">${m.score}%</div>
<div style="font-size:.58rem;color:var(--muted);text-transform:uppercase">match</div>
</div>
</div>`;
  })
  .join("")}
</div>
<div style="display:flex;gap:10px;flex-wrap:wrap">
<button onclick="startCareerQuiz()" class="btn-p" style="font-size:.82rem">↩ Recommencer</button>
<button onclick="go('careers')" class="btn-s" style="font-size:.82rem">Voir tous les métiers →</button>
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
