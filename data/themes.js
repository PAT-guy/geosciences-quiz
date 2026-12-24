var QDB = {};
var QDB_EN = {};
var THEMES = [
  {
    "id": 0,
    "icon": "mineral",
    "name": "Minéraux & Cristallographie",
    "desc": "Identification, propriétés, systèmes cristallins, symétrie",
    "cat": "Fondamentaux"
  },
  {
    "id": 1,
    "icon": "rock",
    "name": "Pétrologie des Roches",
    "desc": "Ignées, métamorphiques, sédimentaires, classifications",
    "cat": "Fondamentaux"
  },
  {
    "id": 2,
    "icon": "petroleum",
    "name": "Géologie Pétrolière",
    "desc": "Genèse HC, pièges, systèmes pétroliers, exploration",
    "cat": "Ressources"
  },
  {
    "id": 3,
    "icon": "derrick",
    "name": "Ingénierie Pétrolière",
    "desc": "Tubages, forage, BHA, diagraphies, complétion, législation",
    "cat": "Ressources"
  },
  {
    "id": 4,
    "icon": "hourglass",
    "name": "Stratigraphie & Temps Géologique",
    "desc": "Chronostratigraphie, biostratigraphie, GSSP, GTS",
    "cat": "Fondamentaux"
  },
  {
    "id": 5,
    "icon": "water",
    "name": "Hydrogéologie",
    "desc": "Aquifères, hydrogéochimie, écoulement souterrain",
    "cat": "Environnement"
  },
  {
    "id": 6,
    "icon": "shell",
    "name": "Paléontologie",
    "desc": "Fossiles, paléoécologie, extinctions, taphonomie",
    "cat": "Fondamentaux"
  },
  {
    "id": 7,
    "icon": "reservoir",
    "name": "Réservoirs Géologiques",
    "desc": "Porosité, perméabilité, diagénèse, modélisation",
    "cat": "Ressources"
  },
  {
    "id": 8,
    "icon": "waves",
    "name": "Géophysique",
    "desc": "Sismique, gravimétrie, magnétisme, méthodes électriques",
    "cat": "Méthodes"
  },
  {
    "id": 9,
    "icon": "cart",
    "name": "Ingénierie Minière",
    "desc": "Gisements, exploitation, géomécanique, traitement",
    "cat": "Ressources"
  },
  {
    "id": 10,
    "icon": "fold",
    "name": "Géologie Structurale",
    "desc": "Failles, plis, tectonique cassante/ductile, cinématique",
    "cat": "Fondamentaux"
  },
  {
    "id": 11,
    "icon": "layers",
    "name": "Sédimentologie",
    "desc": "Faciès, environnements de dépôt, processus, diagenèse",
    "cat": "Fondamentaux"
  },
  {
    "id": 12,
    "icon": "gem",
    "name": "Ressources Minérales",
    "desc": "Gisements métallifères, minéralisation, exploration",
    "cat": "Ressources"
  },
  {
    "id": 13,
    "icon": "crane",
    "name": "Géotechnique",
    "desc": "Mécanique roches/sols, fondations, tunnels, géotechnique",
    "cat": "Méthodes"
  },
  {
    "id": 14,
    "icon": "sea",
    "name": "Géologie Marine",
    "desc": "Dorsales, fosses, sédiments marins, marges continentales",
    "cat": "Environnement"
  },
  {
    "id": 15,
    "icon": "warning",
    "name": "Risques Géologiques",
    "desc": "Séismes, glissements, subsidences, tsunamis",
    "cat": "Environnement"
  },
  {
    "id": 16,
    "icon": "flask",
    "name": "Géochimie Appliquée",
    "desc": "Cycles biogéochimiques, isotopes, altération, eaux",
    "cat": "Méthodes"
  },
  {
    "id": 17,
    "icon": "satellite",
    "name": "Télédétection & SIG",
    "desc": "Images satellites, cartographie géologique, DEM, LiDAR",
    "cat": "Méthodes"
  },
  {
    "id": 18,
    "icon": "thermo",
    "name": "Paléoclimatologie",
    "desc": "Proxies climatiques, cycles glaciaires, changements passés",
    "cat": "Environnement"
  },
  {
    "id": 19,
    "icon": "planet",
    "name": "Géologie Planétaire",
    "desc": "Mars, Lune, météorites, processus géologiques planétaires",
    "cat": "Fondamentaux"
  },
  {
    "id": 20,
    "icon": "compass",
    "name": "Méthodes Terrain & Sécurité",
    "desc": "Protocoles, sécurité, outils numériques terrain",
    "cat": "Pratique"
  },
  {
    "id": 21,
    "icon": "scroll",
    "name": "Histoire de la Géologie",
    "desc": "Grandes découvertes et personnages clés",
    "cat": "Culture"
  }
];
var LEVELS = [
  {
    "name": "Découverte",
    "color": "#3b7d1c",
    "badge": "N0",
    "desc": "Aucun prérequis"
  },
  {
    "name": "Lycée / Prépa",
    "color": "#1b7488",
    "badge": "N1",
    "desc": "Notions fondamentales"
  },
  {
    "name": "Licence",
    "color": "#a5521a",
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
