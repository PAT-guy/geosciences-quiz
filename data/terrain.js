var TERRAIN = [
  {
    "titre": "Équipement de base",
    "icon": "backpack",
    "items": [
      "Carnet de terrain étanche + crayon HB (jamais stylo — s'efface sous la pluie)",
      "Boussole-clinomètre (Brunton ou Freiberger) : direction + pendage des couches",
      "Marteau géologique : panne plate (sédimentaire) ou panne pointue (roche dure)",
      "Loupe ×10 (loupe de naturaliste) : identification minérale sur le terrain",
      "Acide chlorhydrique dilué (HCl 10%) : test effervescence calcaire — GANTS obligatoires",
      "Aimant : détection de la magnétite et des sulfures magnétiques",
      "GPS + batterie externe + téléphone avec carte IGN offline",
      "Sacs échantillons étiquetés + marqueur permanent + couteau suisse",
      "Boîte à médicaments de terrain : antalgiques, pansements, bandages"
    ]
  },
  {
    "titre": "Mesure de pendage et direction (strike & dip)",
    "icon": "compass",
    "items": [
      "Poser la boussole à plat sur la surface — bulles de niveau centrées",
      "Lire l'azimut de la direction : N000-360° (parallèle à la ligne horizontale du plan)",
      "Incliner la boussole pour mesurer le pendage avec le clinomètre (0-90°)",
      "Noter la direction de pendage (vers quel point cardinal la couche plonge)",
      "Notation standard : N045/30NW = azimut 45°, pendage 30° vers le NW",
      "Prendre MINIMUM 3 mesures sur la même surface et calculer la moyenne",
      "Déclinaison magnétique France : corriger de 0-2°E selon la région et l'année",
      "Mesurer les linéations dans le plan : azimut + plongement (rake ≠ plongement)"
    ]
  },
  {
    "titre": "Description d'un affleurement",
    "icon": "clipboard",
    "items": [
      "Localisation GPS précise (WGS84) + numéro dans le carnet",
      "Lithologie : couleur (fraîche + altérée), grain, texture, minéraux identifiables",
      "Stratigraphie : position dans la succession, contacts (net/graduel/érosif/tectonique)",
      "Structures sédimentaires : litages, stratifications, rides, figures de charge",
      "Structures tectoniques : failles (avec stries), plis, foliations S0/S1/S2, veines",
      "Fossiles : type, abondance, état de préservation, orientation",
      "Altération : couleur, profondeur, type (argilitique, ferrugineuse, siliceuse)",
      "Photo obligatoire avec échelle (règle, marteau, personne) + photo de détail",
      "Photo in situ de TOUT ÉCHANTILLON avant prélèvement"
    ]
  },
  {
    "titre": "Prélèvement d'échantillons",
    "icon": "hammer",
    "items": [
      "Toujours prélever sur la roche fraîche — exclure la surface altérée et les lichens",
      "Taille minimale pour lame mince : 10×10×5 cm",
      "Taille minimale pour datation U-Pb (extraction zircons) : 1 à 2 kg",
      "Étiqueter IMMÉDIATEMENT : numéro, localisation GPS, orientation si nécessaire",
      "Pour un échantillon orienté : marquer le Nord magnétique et le sens du pendage",
      "Interdiction de prélèvement dans les Réserves Naturelles Nationales sans dérogation préfectorale",
      "Demander autorisation au propriétaire du terrain et/ou à la mairie",
      "Emballer dans papier journal ou mousse — éviter les sacs plastique étanches (condensation)"
    ]
  },
  {
    "titre": "Sécurité sur le terrain",
    "icon": "warning",
    "items": [
      "Informer TOUJOURS un tiers de l'itinéraire et de l'heure de retour prévue",
      "Ne jamais travailler seul sous une falaise, en carrière active, ou en terrain instable",
      "CASQUE obligatoire sous tout front de taille, falaise ou surplomb rocheux",
      "Évaluer le risque de chute de blocs avant de s'approcher d'une paroi",
      "En cas d'orage : descendre immédiatement des crêtes, s'éloigner des arbres isolés",
      "HCl : gants résistants aux acides + lunettes de protection + rinçage immédiat à l'eau en cas de contact",
      "Entrée cavité souterraine : test 4 gaz (O₂, CO₂, CH₄, H₂S) obligatoire, jamais seul",
      "Téléphone chargé, numéro d'urgence 112, coordonnées GPS lisibles pour les secours",
      "Marée si zone côtière : vérifier les horaires AVANT de s'engager dans une crique",
      "Crème solaire + chapeau + eau (≥1,5 L/personne pour une journée en été)"
    ]
  },
  {
    "titre": "Log stratigraphique",
    "icon": "layers",
    "items": [
      "Choisir une échelle adaptée à l'épaisseur totale (1/20 à 1/200 selon le cas)",
      "Colonnes standards : lithologie | épaisseur | couleur | contacts | structures | fossiles | remarques",
      "Symboles BRGM : grès = pointillés, calcaire = briques, argile = tirets horizontaux",
      "Contacts : trait plein = net et plan ; ondulé = graduel ; dentelé = érosif ; tirets = tectonique",
      "Granoclassement : flèche vers le haut si normal (base grossière), vers le bas si inverse",
      "Corrections d'épaisseur : e_vraie = e_apparente × sin(α) si la coupe est oblique",
      "Logiciels : Strater (Golden Software) ou LogPlot (RockWare) en milieu professionnel"
    ]
  },
  {
    "titre": "Outils numériques terrain",
    "icon": "phone",
    "items": [
      "FieldMove (Petex) : saisie structurale numérique, photos géoréférencées, export SIG",
      "Mergin Maps + QGIS : formulaires personnalisables, synchronisation bureau en temps réel",
      "Définir le CRS (RGF93/Lambert-93 en France) AVANT toute collecte de données",
      "Toujours garder un carnet papier de secours — batterie, choc, pluie font tomber les appareils en panne",
      "Applications utiles : Rockd (géologie mondiale), PeakFinder (relief), SteadyGPS (précision)",
      "Drone (UAV) : recouvrement ≥80%, GCPs RTK (<5 cm), vol <40 m AGL pour résolution <2 cm/pixel",
      "Photogrammétrie SfM (Agisoft Metashape, OpenDroneMap) : modèle 3D d'affleurement"
    ]
  },
  {
    "titre": "Description d'une roche",
    "icon": "rock",
    "items": [
      "Couleur : utiliser la charte Munsell sec et mouillé",
      "Texture : grenue (cristaux visibles) / microgrenue / vitreuse / clastique — noter la taille des éléments",
      "Minéraux principaux : quartz, feldspaths, micas, ferromagnésiens — éclat, clivage, couleur",
      "Structure : massive / litée / foliée / schistosée / bréchique — noter orientation et espacement",
      "Altération : degré 0 (frais) à 5 (totalement altéré) — noter couleur des surfaces altérées",
      "Réaction à HCl dilué : effervescence = carbonate, pas de réaction = silice ou argile"
    ]
  },
  {
    "titre": "Levé de coupe stratigraphique",
    "icon": "scroll",
    "items": [
      "Choisir un affleurement continu et représentatif — noter les coordonnées GPS début et fin",
      "Mesurer les épaisseurs cumulées couche par couche au ruban métrique ou jalon gradué",
      "Pour chaque unité : lithologie, couleur, texture, contenu fossile, limite inférieure (franche / graduelle / érosive)",
      "Représenter à l'échelle sur le carnet (1 cm = 1 m) avec la colonne lithologique standardisée",
      "Toujours noter la polarité : normal (base en bas) ou inverse",
      "Prélèvements orientés pour lames minces : marquer le haut de l'échantillon sur le terrain"
    ]
  },
  {
    "titre": "Cartographie géologique",
    "icon": "map",
    "items": [
      "Support : carte topo 1/25000 ou photo aérienne imprimée + GPS",
      "Reporter chaque affleurement : numéro, coordonnées, lithologie, pendage/direction (symbole standard)",
      "Tracer les limites géologiques par interpolation entre affleurements",
      "Distinguer limites stratigraphiques (concordantes), failles (tirets), chevauchements",
      "Reporter linéations, schistosité et axes de plis avec les symboles conventionnels",
      "Fin de journée : numériser dans QGIS avant de perdre les informations"
    ]
  },
  {
    "titre": "Sécurité terrain et éthique",
    "icon": "helmet",
    "items": [
      "Casque obligatoire sous toute falaise ou front de taille actif",
      "Ne jamais travailler seul sous une surplombe — toujours avertir quelqu'un",
      "En carrière : autorisation écrite du responsable et respect des consignes HSE",
      "Lunettes de protection pour le martelage des échantillons",
      "Pas de prélèvement abusif sur sites classés (APPB, Réserve naturelle, Géotope)",
      "En bord de mer : vérifier les marées — ne jamais rester dans une crique qui se ferme"
    ]
  }
];
