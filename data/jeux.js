// Jeux de géosciences hébergés à part. Textes en paires [français, anglais].
const GAMES = [
  {
    id: "geoexplorer",
    name: "GeoExplorer",
    url: "https://pat-guy.github.io/GeoExplorer/",
    pitch: ["Lire le sous-sol avant de forer", "Read the ground before you drill"],
    desc: [
      "Tu diriges une campagne d'exploration pétrolière : sismique, logs, puis forage quand les indices suffisent. Le budget s'épuise vite si tu fores trop tôt. Des parcours hydrogène naturel et hélium sont aussi proposés.",
      "You run an oil exploration campaign: seismic, well logs, then drilling once the evidence is good enough. Drill too early and the budget soon runs out. Natural hydrogen and helium scenarios are also available.",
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
      "Géotechnicien, hydrogéologue, spécialiste d'un site pollué ou géothermicien : chaque métier a ses missions et ses réglages. On peut aussi jouer en équipe sur un même site.",
      "Geotechnical engineer, hydrogeologist, contaminated land specialist or geothermal engineer: each career has its own missions and settings. You can also play as a team on a single site.",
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
      "Observe les affleurements, achète des levés, fore, estime la ressource, puis ouvre une mine ou abandonne à temps. Un mode granulats fait gérer une carrière et ses commandes.",
      "Inspect outcrops, buy surveys, drill, estimate the resource, then open a mine or walk away in time. An aggregates mode puts you in charge of a quarry and its orders.",
    ],
    time: ["7 missions courtes", "7 short missions"],
    themes: [12, 9, 10],
  },
];
