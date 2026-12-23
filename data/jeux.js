// Jeux de géosciences hébergés à part. Textes en paires [français, anglais].
const GAMES = [
  {
    id: "geoexplorer",
    name: "GeoExplorer",
    url: "https://pat-guy.github.io/GeoExplorer/",
    pitch: ["Lire le sous-sol avant de forer", "Read the ground before you drill"],
    desc: [
      "Tu cherches du pétrole avec un budget limité. Un forage à sec coûte cher : à toi de croiser sismique, logs et contexte du bassin avant de choisir où percer. Quand tu trouves, il faut encore produire et rester rentable.",
      "You look for oil on a limited budget. A dry hole is expensive, so combine seismic, well logs and basin context before choosing where to drill. Once you strike oil, you still have to produce it and stay profitable.",
    ],
    learn: [
      "lire un log, suivre un réservoir en sismique, évaluer un prospect.",
      "reading a well log, tracking a reservoir on seismic, assessing a prospect.",
    ],
    start: [
      "le mode Découverte, puis les mini-jeux. L'hydrogène et l'hélium ont leur propre parcours.",
      "Discovery mode, then the mini-games. Hydrogen and helium have their own scenario.",
    ],
    time: ["dès 10 min", "from 10 min"],
    themes: [2, 8, 7],
  },
  {
    id: "sous-nos-pieds",
    name: "Sous nos pieds",
    url: "https://pat-guy.github.io/Mission-Friche/",
    pitch: ["Quatre métiers du sol et de l'eau", "Four soil and water careers"],
    desc: [
      "Une ancienne friche industrielle doit être reconstruite, mais que cache le terrain ? Tu mènes l'enquête dans la peau d'un géotechnicien, d'un hydrogéologue, d'un spécialiste des sites pollués ou d'un géothermicien.",
      "A former industrial site is to be rebuilt, but what lies beneath it? You investigate as a geotechnical engineer, a hydrogeologist, a contaminated land specialist or a geothermal engineer.",
    ],
    learn: [
      "reconnaître un sol, suivre une nappe, remonter à la source d'une pollution.",
      "investigating a soil, following an aquifer, tracing pollution back to its source.",
    ],
    start: [
      "Carotte flash (3 à 5 min), puis le dossier du géotechnicien. Un mode en équipe réunit les quatre métiers.",
      "Carotte flash (3 to 5 min), then the geotechnical file. A team mode brings the four careers together.",
    ],
    time: ["3 à 30 min", "3 to 30 min"],
    themes: [13, 5, 16],
  },
  {
    id: "ore-n-co",
    name: "Ore N Co",
    url: "https://pat-guy.github.io/Ore_N_CO/",
    pitch: ["De la carte géologique à la mine", "From geological map to mine"],
    desc: [
      "Tu pars d'une carte géologique et de 3 millions de dollars. Affleurements et levés donnent des indices, seul le forage apporte une preuve. À la fin, tu ouvres la mine ou tu renonces avant de perdre ta mise.",
      "You start with a geological map and 3 million dollars. Outcrops and surveys give clues; only drilling gives proof. In the end, you open the mine or walk away before losing your stake.",
    ],
    learn: [
      "lire une carte, placer un forage, estimer une ressource et juger sa rentabilité.",
      "reading a map, siting a drill hole, estimating a resource and judging whether it pays.",
    ],
    start: [
      "la première mission guidée. Un autre mode te confie une carrière de granulats et ses commandes.",
      "the first guided mission. Another mode puts you in charge of an aggregates quarry and its orders.",
    ],
    time: ["campagne de 7 missions", "7-mission campaign"],
    themes: [12, 9, 10],
  },
];
