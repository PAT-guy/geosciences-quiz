var QDB = {};
var QDB_EN = {};
var THEMES = [
  {
    "id": 0,
    "icon": "💎",
    "name": "Minéraux & Cristallographie",
    "desc": "Identification, propriétés, systèmes cristallins, symétrie",
    "cat": "Fondamentaux"
  },
  {
    "id": 1,
    "icon": "🪨",
    "name": "Pétrologie des Roches",
    "desc": "Ignées, métamorphiques, sédimentaires, classifications",
    "cat": "Fondamentaux"
  },
  {
    "id": 2,
    "icon": "🛢",
    "name": "Géologie Pétrolière",
    "desc": "Genèse HC, pièges, systèmes pétroliers, exploration",
    "cat": "Ressources"
  },
  {
    "id": 3,
    "icon": "⚙️",
    "name": "Ingénierie Pétrolière",
    "desc": "Tubages, forage, BHA, diagraphies, complétion, législation",
    "cat": "Ressources"
  },
  {
    "id": 4,
    "icon": "🦕",
    "name": "Stratigraphie & Temps Géologique",
    "desc": "Chronostratigraphie, biostratigraphie, GSSP, GTS",
    "cat": "Fondamentaux"
  },
  {
    "id": 5,
    "icon": "💧",
    "name": "Hydrogéologie",
    "desc": "Aquifères, hydrogéochimie, écoulement souterrain",
    "cat": "Environnement"
  },
  {
    "id": 6,
    "icon": "🐚",
    "name": "Paléontologie",
    "desc": "Fossiles, paléoécologie, extinctions, taphonomie",
    "cat": "Fondamentaux"
  },
  {
    "id": 7,
    "icon": "🏞",
    "name": "Réservoirs Géologiques",
    "desc": "Porosité, perméabilité, diagénèse, modélisation",
    "cat": "Ressources"
  },
  {
    "id": 8,
    "icon": "📡",
    "name": "Géophysique",
    "desc": "Sismique, gravimétrie, magnétisme, méthodes électriques",
    "cat": "Méthodes"
  },
  {
    "id": 9,
    "icon": "⛏",
    "name": "Ingénierie Minière",
    "desc": "Gisements, exploitation, géomécanique, traitement",
    "cat": "Ressources"
  },
  {
    "id": 10,
    "icon": "🏔",
    "name": "Géologie Structurale",
    "desc": "Failles, plis, tectonique cassante/ductile, cinématique",
    "cat": "Fondamentaux"
  },
  {
    "id": 11,
    "icon": "🌊",
    "name": "Sédimentologie",
    "desc": "Faciès, environnements de dépôt, processus, diagenèse",
    "cat": "Fondamentaux"
  },
  {
    "id": 12,
    "icon": "💍",
    "name": "Ressources Minérales",
    "desc": "Gisements métallifères, minéralisation, exploration",
    "cat": "Ressources"
  },
  {
    "id": 13,
    "icon": "🏗",
    "name": "Géotechnique",
    "desc": "Mécanique roches/sols, fondations, tunnels, géotechnique",
    "cat": "Méthodes"
  },
  {
    "id": 14,
    "icon": "🌍",
    "name": "Géologie Marine",
    "desc": "Dorsales, fosses, sédiments marins, marges continentales",
    "cat": "Environnement"
  },
  {
    "id": 15,
    "icon": "⚡",
    "name": "Risques Géologiques",
    "desc": "Séismes, glissements, subsidences, tsunamis",
    "cat": "Environnement"
  },
  {
    "id": 16,
    "icon": "🧪",
    "name": "Géochimie Appliquée",
    "desc": "Cycles biogéochimiques, isotopes, altération, eaux",
    "cat": "Méthodes"
  },
  {
    "id": 17,
    "icon": "🛰",
    "name": "Télédétection & SIG",
    "desc": "Images satellites, cartographie géologique, DEM, LiDAR",
    "cat": "Méthodes"
  },
  {
    "id": 18,
    "icon": "🌡",
    "name": "Paléoclimatologie",
    "desc": "Proxies climatiques, cycles glaciaires, changements passés",
    "cat": "Environnement"
  },
  {
    "id": 19,
    "icon": "🪐",
    "name": "Géologie Planétaire",
    "desc": "Mars, Lune, météorites, processus géologiques planétaires",
    "cat": "Fondamentaux"
  },
  {
    "id": 20,
    "icon": "🧭",
    "name": "Méthodes Terrain & Sécurité",
    "desc": "Protocoles, sécurité, outils numériques terrain",
    "cat": "Pratique"
  },
  {
    "id": 21,
    "icon": "📜",
    "name": "Histoire de la Géologie",
    "desc": "Grandes découvertes et personnages clés",
    "cat": "Culture"
  }
];
var LEVELS = [
  {
    "name": "Découverte",
    "color": "#7dc951",
    "badge": "N0",
    "desc": "Aucun prérequis"
  },
  {
    "name": "Lycée / Prépa",
    "color": "#34b2c9",
    "badge": "N1",
    "desc": "Notions fondamentales"
  },
  {
    "name": "Licence",
    "color": "#fd9a52",
    "badge": "N2",
    "desc": "Concepts intermédiaires"
  },
  {
    "name": "Master / Ingénieur",
    "color": "#812b92",
    "badge": "N3",
    "desc": "Analyse avancée"
  },
  {
    "name": "Recherche / Expert",
    "color": "#1a1a1a",
    "badge": "N4",
    "desc": "Littérature scientifique"
  }
];
var MCOLORS = [
  "#4a7c59",
  "#2c6e8a",
  "#7a5c9e",
  "#b87020",
  "#8b1a1a",
  "#5c3d1e"
];
