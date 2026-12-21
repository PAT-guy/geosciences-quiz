QDB[17] = {
  "0": [
    {
      "uid": "fr-17-001",
      "q": "La résolution spatiale d'un capteur satellite est :",
      "opts": [
        "La fréquence à laquelle le satellite repasse au-dessus d'un même site (résolution temporelle)",
        "Le nombre de bandes spectrales enregistrées simultanément par le capteur",
        "La précision du géoréférencement de l'image après correction géométrique",
        "La taille du plus petit objet détectable au sol, c'est-à-dire la taille du pixel"
      ],
      "c": 3,
      "e": "La résolution spatiale détermine le niveau de détail : Sentinel-2 = 10 m, SPOT = 1,5 m, Pléiades = 0,5 m."
    },
    {
      "uid": "fr-17-002",
      "q": "La radar à ouverture synthétique (SAR) présente l'avantage de :",
      "opts": [
        "Fonctionner de jour comme de nuit et à travers la couverture nuageuse grâce aux longueurs d'onde micro-ondes",
        "Offrir une résolution spectrale supérieure à celle des capteurs optiques multispectraux classiques",
        "Nécessiter une puissance d'émission bien plus faible que les capteurs optiques passifs",
        "Être totalement insensible aux perturbations ionosphériques lors de la traversée de l'atmosphère"
      ],
      "c": 0,
      "e": "Les micro-ondes (bandes C, L, X) traversent les nuages et fonctionnent indépendamment de la lumière solaire."
    },
    {
      "uid": "fr-17-003",
      "q": "Dans un SIG, un shapefile (.shp) est un format de données :",
      "opts": [
        "Raster, c'est-à-dire une grille régulière de pixels portant chacun une valeur",
        "Un nuage de points LiDAR géoréférencé, sans structure d'attributs associée",
        "Une base de données relationnelle autonome, sans composante géométrique",
        "Vecteur : des entités géométriques (points, lignes, polygones) associées à des attributs"
      ],
      "c": 3,
      "e": "Un shapefile stocke des entités géométriques vectorielles et leurs attributs associés (format Esri)."
    },
    {
      "uid": "fr-17-004",
      "q": "La bande spectrale thermique (infrarouge thermique) d'un satellite mesure :",
      "opts": [
        "La réflectance de la végétation dans le domaine visible et proche infrarouge",
        "La teneur en humidité du sol mesurée par micro-ondes passives",
        "Le rayonnement thermique émis par la surface terrestre, donnant sa température (LST)",
        "L'absorption du CO₂ atmosphérique dans la colonne d'air traversée"
      ],
      "c": 2,
      "e": "L'IRT (~8–14 µm) mesure l'émission thermique des surfaces pour cartographier la température de surface (LST)."
    },
    {
      "uid": "fr-17-005",
      "q": "Le LiDAR aéroporté produit :",
      "opts": [
        "Des images multispectrales acquises passivement dans le visible et le proche infrarouge",
        "Des cartes de température de surface dérivées du rayonnement thermique émis",
        "Un nuage de points 3D à partir duquel on génère des modèles numériques de terrain et de surface (MNT, MNS) très précis",
        "Des cartes de susceptibilité magnétique utiles à la prospection du sous-sol"
      ],
      "c": 2,
      "e": "Le LiDAR mesure le temps de retour de pulses laser pour créer des modèles altimétriques de haute précision (~10–20 cm)."
    },
    {
      "uid": "fr-17-006",
      "q": "La différence entre données raster et vecteur en SIG est :",
      "opts": [
        "Le raster est toujours plus précis géométriquement que les données vectorielles correspondantes",
        "Le vecteur ne peut représenter que des données ponctuelles, jamais des lignes ou des polygones",
        "Le raster est une grille de cellules portant une valeur ; le vecteur représente des entités géométriques discrètes",
        "Raster et vecteur désignent le même type de données, ils ne diffèrent que par le logiciel utilisé"
      ],
      "c": 2,
      "e": "Le raster convient aux données continues (MNT, image satellite) ; le vecteur aux entités discrètes (routes, failles, parcelles)."
    },
    {
      "uid": "fr-17-007",
      "q": "La résolution temporelle d'un satellite contrôle :",
      "opts": [
        "La fréquence à laquelle un même lieu est réimagé, c'est-à-dire le délai de revisite",
        "La taille au sol des pixels enregistrés par le capteur",
        "Le nombre total de bandes spectrales du capteur",
        "La couverture géographique maximale atteinte par une seule acquisition"
      ],
      "c": 0,
      "e": "Sentinel-2 revisite en ~5 jours (2 satellites), Landsat en 16 jours. Crucial pour le suivi des phénomènes temporels."
    },
    {
      "uid": "fr-17-008",
      "q": "Le changement de détection (change detection) en SIG compare :",
      "opts": [
        "Des images acquises par deux satellites totalement différents",
        "Deux images de la même zone à des dates différentes, pour identifier les évolutions du terrain",
        "La végétation actuelle avec l'occupation du sol historique cartographiée",
        "Des données raster et vecteur acquises à la même date"
      ],
      "c": 1,
      "e": "Le change detection (soustraction, ratio, différence NDVI) est crucial pour le suivi de l'occupation des sols, des glissements, des inondations."
    },
    {
      "uid": "fr-17-009",
      "q": "La résolution radiométrique d'un capteur (8 bits, 12 bits) détermine :",
      "opts": [
        "La taille au sol des pixels projetés par le capteur d'acquisition",
        "Le nombre de niveaux de gris distinguables (256 ou 4096) et la sensibilité aux contrastes fins",
        "Le nombre total de bandes spectrales enregistrées par le capteur",
        "La précision géométrique du géoréférencement de l'image finale"
      ],
      "c": 1,
      "e": "Un capteur 8 bits distingue 256 niveaux ; un 12 bits en distingue 4096. Crucial pour détecter de faibles variations spectrales."
    },
    {
      "uid": "fr-17-010",
      "q": "Le MNS diffère du MNT par :",
      "opts": [
        "Le MNS est systématiquement plus précis en altitude que le MNT",
        "Le MNT est produit exclusivement à partir de données LiDAR",
        "Le MNS utilise des données radar, le MNT des données optiques uniquement",
        "Le MNS inclut les bâtiments et la végétation ; le MNT ne représente que le sol nu sous ces éléments"
      ],
      "c": 3,
      "e": "Le MNS (first return LiDAR) inclut tous les éléments au-dessus du sol ; le MNT (last return + filtrage) ne conserve que la topographie du sol."
    },
    {
      "uid": "fr-17-011",
      "q": "La cartographie géologique par télédétection en zone aride est facilitée par :",
      "opts": [
        "La présence d'une végétation dense servant d'indicateur lithologique",
        "L'absence de végétation, qui expose directement les affleurements et permet la discrimination minéralogique en SWIR",
        "La faible couverture nuageuse, seule condition réellement favorable",
        "La proximité systématique des zones côtières et de leurs sédiments"
      ],
      "c": 1,
      "e": "En zone désertique, les affleurements sont directement visibles et les signatures spectrales VNIR/SWIR permettent la cartographie lithologique."
    },
    {
      "uid": "fr-17-012",
      "q": "La constellation Sentinel (Programme Copernicus) est unique car :",
      "opts": [
        "Elle est la seule constellation satellitaire entièrement commerciale",
        "Elle n'est accessible qu'aux institutions de recherche européennes",
        "Elle fournit des données ouvertes et gratuites, avec une couverture mondiale systématique en optique et en radar",
        "Elle remplace intégralement l'ensemble des satellites de la série Landsat"
      ],
      "c": 2,
      "e": "Copernicus (ESA/UE) offre Sentinel-1 (SAR), 2 (optique), 3 (altimétrie/LST), 5P (atmosphère) avec accès libre."
    }
  ],
  "1": [
    {
      "uid": "fr-17-013",
      "q": "Le rayonnement électromagnétique utilisé par les capteurs optiques passifs provient principalement de :",
      "opts": [
        "La réflexion du rayonnement solaire par la surface terrestre",
        "L'émission directe du capteur lui-même vers la surface observée",
        "Les ondes radio émises par les stations au sol",
        "L'émission du champ magnétique terrestre captée par le satellite"
      ],
      "c": 0,
      "e": "Un capteur passif optique mesure le rayonnement solaire réfléchi par les surfaces, contrairement à un capteur actif qui émet son propre signal."
    },
    {
      "uid": "fr-17-014",
      "q": "Qu'est-ce qui distingue un capteur actif d'un capteur passif en télédétection ?",
      "opts": [
        "Un capteur actif ne peut fonctionner que de jour, contrairement au capteur passif",
        "Un capteur passif est toujours embarqué sur un satellite, un capteur actif uniquement sur avion",
        "Un capteur actif émet son propre signal puis mesure le retour, un capteur passif mesure un rayonnement existant (solaire ou thermique)",
        "Un capteur actif mesure uniquement la température, un capteur passif uniquement la couleur"
      ],
      "c": 2,
      "e": "Le radar et le LiDAR sont des capteurs actifs (ils émettent une onde et mesurent le retour) ; les caméras optiques sont passives."
    },
    {
      "uid": "fr-17-015",
      "q": "Sur une carte topographique, les courbes de niveau relient :",
      "opts": [
        "Des points de même température au sol",
        "Des points de même type de roche",
        "Des points de même pente",
        "Des points de même altitude"
      ],
      "c": 3,
      "e": "Une courbe de niveau (isohypse) relie tous les points d'égale altitude, permettant de représenter le relief en deux dimensions."
    },
    {
      "uid": "fr-17-016",
      "q": "L'échelle d'une carte au 1:25 000 signifie que :",
      "opts": [
        "La carte couvre une superficie de 25 000 km²",
        "1 cm sur la carte correspond à 25 000 cm (250 m) sur le terrain",
        "1 km sur la carte correspond à 25 000 m sur le terrain",
        "La carte a été mise à jour il y a 25 000 jours"
      ],
      "c": 1,
      "e": "Une échelle 1:25 000 est un rapport de réduction : 1 unité sur la carte représente 25 000 unités identiques sur le terrain, soit 250 m pour 1 cm."
    },
    {
      "uid": "fr-17-017",
      "q": "Le spectre électromagnétique utilisé en télédétection s'étend, par longueurs d'onde croissantes, dans l'ordre :",
      "opts": [
        "Ultraviolet, visible, infrarouge, micro-ondes",
        "Infrarouge, visible, ultraviolet, micro-ondes",
        "Micro-ondes, visible, ultraviolet, infrarouge",
        "Visible, ultraviolet, infrarouge, micro-ondes"
      ],
      "c": 0,
      "e": "Dans l'ordre des longueurs d'onde croissantes : ultraviolet, visible, infrarouge (proche, moyen, thermique), puis micro-ondes."
    },
    {
      "uid": "fr-17-018",
      "q": "Un satellite en orbite polaire héliosynchrone, comme ceux utilisés en observation de la Terre, se caractérise par :",
      "opts": [
        "Une position fixe au-dessus d'un même point de l'équateur en permanence",
        "Une orbite qui ne survole jamais les pôles terrestres",
        "Un passage répété au-dessus de chaque lieu toujours à la même heure solaire locale",
        "Une altitude fixée à 36 000 km comme les satellites météo géostationnaires"
      ],
      "c": 2,
      "e": "L'orbite héliosynchrone maintient un angle constant avec le Soleil, assurant des conditions d'éclairement comparables à chaque passage."
    },
    {
      "uid": "fr-17-019",
      "q": "Le système GPS (GNSS) détermine une position au sol en mesurant :",
      "opts": [
        "La réflexion d'un signal radar émis directement depuis le récepteur au sol",
        "La couleur du sol telle qu'observée par un capteur optique embarqué à bord",
        "La variation locale du champ magnétique terrestre mesurée en continu au sol",
        "Le temps de trajet des signaux émis par plusieurs satellites pour trianguler la position"
      ],
      "c": 3,
      "e": "Le récepteur GPS calcule sa position par triangulation, à partir du temps de propagation des signaux reçus d'au moins 4 satellites."
    },
    {
      "uid": "fr-17-020",
      "q": "Un pixel d'une image satellite numérique représente :",
      "opts": [
        "Une unité de longueur fixe imposée par le format d'export de l'image",
        "La plus petite unité d'information de l'image, associée à une valeur radiométrique au sol",
        "Une zone urbaine reconnue automatiquement par un algorithme de classification d'image",
        "Le contour numérisé d'un objet géologique tracé sur la carte topographique"
      ],
      "c": 1,
      "e": "Le pixel (« picture element ») est l'unité de base d'une image numérique ; sa taille au sol définit la résolution spatiale du capteur."
    },
    {
      "uid": "fr-17-021",
      "q": "Sur une photographie aérienne, la vision stéréoscopique du relief s'obtient grâce à :",
      "opts": [
        "L'agrandissement numérique d'un seul cliché aérien existant, sans traitement supplémentaire",
        "La résolution radiométrique élevée du film argentique utilisé lors de la prise de vue",
        "La comparaison de deux clichés se recouvrant, pris sous des angles différents (effet de parallaxe)",
        "La seule couleur naturelle des objets photographiés sur un cliché unique"
      ],
      "c": 2,
      "e": "Deux photos se recouvrant partiellement, vues chacune par un œil, recréent une vision en relief (parallaxe stéréoscopique), comme la vision binoculaire humaine."
    },
    {
      "uid": "fr-17-022",
      "q": "En SIG, la position d'un point à la surface du globe est le plus souvent repérée par :",
      "opts": [
        "Sa latitude et sa longitude, angles mesurés depuis l'équateur et le méridien de Greenwich",
        "Sa résolution spatiale et sa résolution temporelle, fixées par le capteur utilisé",
        "Sa hauteur et sa largeur exprimées en nombre de pixels à l'écran",
        "La longueur d'onde et la fréquence du signal électromagnétique reçu par le capteur"
      ],
      "c": 0,
      "e": "La latitude (angle par rapport à l'équateur) et la longitude (angle par rapport au méridien de Greenwich) localisent un point à la surface du globe."
    },
    {
      "uid": "fr-17-023",
      "q": "L'indice NDVI est calculé par :",
      "opts": [
        "(PIR − Rouge) / (PIR + Rouge)",
        "(Rouge − PIR) / (Rouge + PIR)",
        "(PIR − Vert) / (PIR + Vert)",
        "(Bleu − Rouge) / (Bleu + Rouge)"
      ],
      "c": 0,
      "e": "Le NDVI exploite l'absorption du rouge par la chlorophylle et la forte réflectance en PIR des végétaux sains."
    },
    {
      "uid": "fr-17-024",
      "q": "La projection UTM/WGS84 est utilisée car :",
      "opts": [
        "Elle conserve les surfaces à l'échelle mondiale en un seul système continu, sans découpage en fuseaux",
        "Elle préserve localement les angles et les surfaces avec une distorsion minimale dans chaque fuseau de 6°",
        "Elle représente la sphère terrestre sans aucune distorsion, quelle que soit la zone considérée",
        "Elle est la seule projection cartographique compatible avec les récepteurs GPS grand public"
      ],
      "c": 1,
      "e": "UTM divise le monde en 60 fuseaux de 6°, minimisant les distorsions dans chaque bande avec projection conforme."
    },
    {
      "uid": "fr-17-025",
      "q": "L'interférométrie SAR (InSAR) est utilisée en géologie pour :",
      "opts": [
        "Cartographier la couverture végétale à partir de la texture du signal radar",
        "Mesurer la température de surface des lacs et plans d'eau continentaux",
        "Détecter la profondeur des nappes phréatiques sous la surface du sol",
        "Mesurer des déformations de surface millimétriques liées à la subsidence, aux séismes ou aux volcans"
      ],
      "c": 3,
      "e": "La différence de phase entre deux images SAR permet de mesurer des déplacements du sol de l'ordre du millimètre."
    },
    {
      "uid": "fr-17-026",
      "q": "La composition colorée RGB d'une image satellite Landsat utilise souvent :",
      "opts": [
        "PIR-Rouge-Vert (fausses couleurs), qui met en évidence la végétation saine en rouge vif",
        "Bleu-Vert-Rouge, une composition en couleurs naturelles proches de la perception humaine",
        "Thermique-PIR-Rouge, utilisée pour les bilans d'énergie de surface",
        "SWIR-PIR-Rouge, réservée exclusivement aux applications géologiques"
      ],
      "c": 0,
      "e": "La composition 4-3-2 (PIR-Rouge-Vert) est standard pour l'analyse de végétation, où les végétaux sains apparaissent en rouge vif."
    },
    {
      "uid": "fr-17-027",
      "q": "L'indice MNDWI est utilisé pour :",
      "opts": [
        "Mesurer la biomasse forestière à partir de l'indice de surface foliaire",
        "Cartographier les minéraux argileux par leurs bandes d'absorption SWIR",
        "Détecter les zones récemment brûlées par leur signature spectrale",
        "Détecter les plans d'eau en combinant le vert et le SWIR : (Vert−SWIR)/(Vert+SWIR)"
      ],
      "c": 3,
      "e": "Le MNDWI amplifie le signal de l'eau et supprime le bruit des bâtiments, utile pour cartographier inondations et zones humides."
    },
    {
      "uid": "fr-17-028",
      "q": "Le DEM dérivé de SRTM a une résolution de :",
      "opts": [
        "~30 m horizontalement, avec une précision verticale d'environ 6 m (LE90)",
        "1 m horizontalement, comparable à un levé LiDAR aéroporté",
        "~90 m horizontalement uniquement, sans donnée de précision verticale associée",
        "100 m horizontalement, avec une précision verticale annoncée de 1 m"
      ],
      "c": 0,
      "e": "SRTM (mission 2000) couvre 56°S–60°N à 1 arc-seconde (~30 m). La version initiale publiée hors USA avait 3 arc-sec (~90 m)."
    },
    {
      "uid": "fr-17-029",
      "q": "La classification supervisée en télédétection nécessite :",
      "opts": [
        "Uniquement des données spectrales brutes analysées automatiquement, sans aucune intervention humaine",
        "Des zones d'entraînement représentatives de chaque classe, définies par l'utilisateur, pour calibrer l'algorithme",
        "Un modèle numérique de terrain préalablement corrigé et rééchantillonné à la résolution de l'image",
        "Une seule correction radiométrique globale appliquée uniformément à l'ensemble de l'image"
      ],
      "c": 1,
      "e": "La classification supervisée (Maximum de vraisemblance, SVM, Random Forest) apprend à partir de pixels d'entraînement labélisés."
    },
    {
      "uid": "fr-17-030",
      "q": "Le concept FAIR appliqué aux données de télédétection implique :",
      "opts": [
        "La mise à disposition de données géospatiales ouvertes, avec des métadonnées standardisées, pour faciliter leur réutilisation",
        "La restriction volontaire et systématique de l'accès aux seules données commerciales payantes",
        "La compression maximale des données raster afin de réduire leur volume de stockage",
        "L'utilisation exclusive et systématique de formats de fichiers propriétaires fermés"
      ],
      "c": 0,
      "e": "Les données FAIR sont indexées, accessibles via API, dans des formats standardisés (GeoTIFF, NetCDF) avec métadonnées complètes."
    }
  ],
  "2": [
    {
      "uid": "fr-17-031",
      "q": "Le capteur MSI de Sentinel-2 acquiert notamment les bandes bleu, vert, rouge et proche infrarouge à une résolution spatiale de :",
      "opts": [
        "60 m",
        "20 m",
        "10 m",
        "5 m"
      ],
      "c": 2,
      "e": "Les bandes bleu (B2), vert (B3), rouge (B4) et PIR (B8) de Sentinel-2 sont acquises à 10 m ; six bandes red-edge/SWIR sont à 20 m et trois bandes atmosphériques à 60 m."
    },
    {
      "uid": "fr-17-032",
      "q": "En géodésie, le géoïde se définit comme :",
      "opts": [
        "La surface équipotentielle du champ de pesanteur terrestre, proche du niveau moyen des mers",
        "Un ellipsoïde de révolution mathématique approximant globalement la forme de la Terre",
        "Le système de projection cartographique utilisé pour la grille kilométrique UTM",
        "La surface topographique réelle du terrain, incluant l'ensemble du relief visible"
      ],
      "c": 0,
      "e": "Le géoïde est une surface physique irrégulière définie par la gravité, utilisée comme référence des altitudes, distincte de l'ellipsoïde mathématique (WGS84) utilisé pour les coordonnées horizontales."
    },
    {
      "uid": "fr-17-033",
      "q": "Un datum géodésique (ex. WGS84, NTF) définit :",
      "opts": [
        "Uniquement la résolution spatiale des images satellites acquises sur la zone concernée",
        "Le nombre exact de bandes spectrales disponibles sur un capteur donné",
        "La fréquence de revisite orbitale d'un satellite au-dessus d'une même zone",
        "L'ellipsoïde de référence et son ancrage par rapport au centre de la Terre"
      ],
      "c": 3,
      "e": "Le datum fixe l'ellipsoïde de référence et son ancrage géocentrique ou local ; des données non recalées sur un même datum peuvent présenter des décalages de plusieurs dizaines à centaines de mètres."
    },
    {
      "uid": "fr-17-034",
      "q": "En SIG vectoriel, la topologie décrit :",
      "opts": [
        "La taille du pixel associée à chaque entité géométrique numérisée dans le SIG",
        "Les relations spatiales entre entités (adjacence, connexion, inclusion), non réductibles aux coordonnées",
        "Le système de projection cartographique choisi pour l'affichage de la carte",
        "La résolution radiométrique des capteurs ayant servi à digitaliser les entités"
      ],
      "c": 1,
      "e": "La topologie garantit par exemple que deux polygones adjacents partagent exactement la même frontière, ou qu'un réseau de routes est connecté, ce qu'une simple liste de coordonnées ne garantit pas."
    },
    {
      "uid": "fr-17-035",
      "q": "Lors du rééchantillonnage d'une image raster, la méthode du plus proche voisin (nearest neighbor) :",
      "opts": [
        "Calcule une moyenne pondérée des 16 pixels voisins les plus proches du pixel visé",
        "Interpole une valeur lissée à partir des 4 pixels environnants les plus proches",
        "Attribue à chaque pixel la valeur exacte du pixel source le plus proche, sans interpolation",
        "Nécessite obligatoirement un modèle numérique de terrain associé pour fonctionner correctement"
      ],
      "c": 2,
      "e": "Le plus proche voisin ne crée pas de nouvelles valeurs (contrairement au bilinéaire ou au cubique), ce qui est préférable pour les données catégorielles (classification, occupation du sol)."
    },
    {
      "uid": "fr-17-036",
      "q": "L'interpolation spatiale par krigeage, utilisée par exemple pour générer un MNT à partir de points cotés, se distingue de l'IDW (inverse distance weighting) car elle :",
      "opts": [
        "S'appuie sur un modèle statistique de la variance spatiale (variogramme) pour pondérer les points voisins",
        "Ignore totalement l'autocorrélation spatiale des données mesurées",
        "Ne peut être appliquée qu'à des données ponctuelles acquises par LiDAR",
        "Fonctionne uniquement sur des grilles raster déjà existantes"
      ],
      "c": 0,
      "e": "Le krigeage est une méthode géostatistique qui exploite un variogramme pour estimer l'autocorrélation spatiale, offrant une estimation optimale et une mesure d'incertitude, contrairement à l'IDW purement déterministe."
    },
    {
      "uid": "fr-17-037",
      "q": "Pour permettre la restitution stéréoscopique de clichés aériens, le recouvrement longitudinal habituel entre deux photographies successives est de l'ordre de :",
      "opts": [
        "5 % environ",
        "100 % systématiquement",
        "20 % environ",
        "60 % environ"
      ],
      "c": 3,
      "e": "Un recouvrement longitudinal d'environ 60 % (et latéral d'environ 20-30 %) garantit une zone de recouvrement stéréoscopique suffisante entre clichés successifs pour la restitution du relief."
    },
    {
      "uid": "fr-17-038",
      "q": "En analyse spatiale SIG, une opération de zone tampon (buffer) autour d'une rivière permet de :",
      "opts": [
        "Classifier automatiquement l'occupation du sol dans une bande proche du cours d'eau",
        "Générer un polygone à distance constante autour de l'entité, pour délimiter une zone réglementaire",
        "Corriger automatiquement la géométrie topologique de la rivière mal numérisée",
        "Convertir la donnée vectorielle de la rivière en donnée raster équivalente"
      ],
      "c": 1,
      "e": "Le buffer crée une zone d'influence de largeur définie autour d'une entité (point, ligne, polygone), couramment utilisée pour délimiter des zones réglementaires (ex. bandes tampons le long des cours d'eau)."
    },
    {
      "uid": "fr-17-039",
      "q": "La numérisation (digitalisation) d'une carte géologique papier consiste à :",
      "opts": [
        "Acquérir de nouvelles données satellitaires pour remplacer la carte existante",
        "Corriger uniquement les erreurs d'impression constatées sur le document papier",
        "Convertir les limites cartographiées (contacts, failles) en entités vectorielles géoréférencées",
        "Transformer une image raster scannée en un modèle numérique de terrain"
      ],
      "c": 2,
      "e": "La digitalisation transforme les tracés d'une carte scannée en objets vectoriels géoréférencés (contacts géologiques, failles) pouvant être analysés et croisés avec d'autres couches SIG."
    },
    {
      "uid": "fr-17-040",
      "q": "Géoréférencer une carte scannée dans un logiciel SIG consiste à :",
      "opts": [
        "Modifier la résolution radiométrique native de l'image scannée avant son intégration",
        "Appliquer automatiquement une correction atmosphérique standard à l'image scannée",
        "Reclasser toutes les couleurs de l'image selon une palette de couleurs normalisée",
        "Lui attribuer un système de coordonnées en la calant sur des points de contrôle connus"
      ],
      "c": 3,
      "e": "Le géoréférencement associe des pixels de l'image à des coordonnées terrain connues via des points de contrôle, permettant son intégration dans un système de coordonnées SIG."
    },
    {
      "uid": "fr-17-041",
      "q": "Le SWIR (1,5–2,5 µm) est particulièrement utile en géologie pour :",
      "opts": [
        "Mesurer la température de surface à partir du rayonnement thermique émis par le sol",
        "Discriminer les minéraux argileux, hydrothermaux et carbonatés grâce à leurs bandes d'absorption caractéristiques",
        "Détecter la végétation chlorophyllienne grâce à sa forte réflectance dans le proche infrarouge",
        "Cartographier l'étendue des plans d'eau grâce à leur très faible réflectance spectrale"
      ],
      "c": 1,
      "e": "Les argiles (kaolinite, smectite), les carbonates et les minéraux hydrothermaux ont des signatures SWIR diagnostiques."
    },
    {
      "uid": "fr-17-042",
      "q": "L'orthorectification d'une image satellite utilise :",
      "opts": [
        "Uniquement le déplacement de parallaxe mesuré entre deux prises de vue successives",
        "La seule correction atmosphérique appliquée directement à l'image brute acquise",
        "L'augmentation artificielle du temps d'intégration radiométrique du capteur embarqué",
        "Un MNT et des points de contrôle au sol pour corriger les distorsions dues au relief et à la géométrie d'acquisition"
      ],
      "c": 3,
      "e": "L'orthorectification corrige les distorsions dues au relief et à la géométrie d'acquisition pour obtenir une image orthorectifiée."
    },
    {
      "uid": "fr-17-043",
      "q": "La méthode de fusion Pansharpening combine :",
      "opts": [
        "Une image panchromatique à haute résolution spatiale avec une image multispectrale à plus basse résolution",
        "Deux images radar SAR acquises selon des polarisations différentes sur la même zone",
        "Des données LiDAR altimétriques combinées à des données thermiques de surface distinctes",
        "Des images optiques issues de deux satellites différents mais de résolution identique"
      ],
      "c": 0,
      "e": "Exemples : Brovey, IHS, Gram-Schmidt. Permet d'obtenir du multispectral à la résolution du panchromatique (ex. SPOT : 1,5 m PAN + 6 m MS)."
    },
    {
      "uid": "fr-17-044",
      "q": "La spectroscopie hyperspectrale se distingue du multispectral par :",
      "opts": [
        "Une meilleure résolution spatiale, permettant de distinguer des objets plus petits",
        "Des centaines de bandes contiguës, permettant d'identifier des minéraux par leur spectre de réflectance complet",
        "Une meilleure résolution temporelle grâce à une revisite plus fréquente",
        "L'utilisation de capteurs actifs de type radar à synthèse d'ouverture"
      ],
      "c": 1,
      "e": "L'hyperspectral (AVIRIS, PRISMA, DESIS) acquiert des spectres continus (~5 nm de résolution) permettant la cartographie minéralogique fine."
    },
    {
      "uid": "fr-17-045",
      "q": "L'index SAVI est introduit car :",
      "opts": [
        "Le NDVI ne fonctionne pas correctement sur les surfaces enneigées",
        "Le NDVI surestime la végétation sur sols peu couverts — le SAVI ajoute un facteur de correction du sol L",
        "Le NDVI est invalide dans le domaine de l'infrarouge thermique",
        "Le NDVI confond systématiquement la végétation et les surfaces d'eau"
      ],
      "c": 1,
      "e": "Sur sol nu, le NDVI est biaisé par la réflectance du sol. Le SAVI (L=0,5 standard) corrige cet effet pour les zones arides."
    },
    {
      "uid": "fr-17-046",
      "q": "L'estimation des surfaces inondées par SAR repose sur :",
      "opts": [
        "La couleur bleue caractéristique de l'eau, directement visible sur l'image optique en couleurs naturelles",
        "La température de surface de l'eau, mesurée dans le domaine infrarouge thermique",
        "La faible rétrodiffusion spéculaire des surfaces d'eau calme, différente des terres émergées, détectable même sous nuages",
        "La présence systématique de végétation aquatique flottante détectée à la surface"
      ],
      "c": 2,
      "e": "L'eau lisse présente une rétrodiffusion quasi-nulle en SAR (spécular reflection) — idéal pour cartographier les inondations sous couvert nuageux (Sentinel-1, bande C)."
    },
    {
      "uid": "fr-17-047",
      "q": "La correction atmosphérique d'une image satellite est nécessaire pour :",
      "opts": [
        "Corriger la distorsion géométrique due au relief et à l'angle de visée",
        "Convertir la luminance mesurée en réflectance de surface en supprimant les effets de l'atmosphère",
        "Améliorer artificiellement la résolution spatiale du capteur",
        "Fusionner les données raster et vecteur d'un même territoire"
      ],
      "c": 1,
      "e": "Sans correction atmosphérique (diffusion Rayleigh, absorption vapeur d'eau), les valeurs spectrales ne représentent pas la réflectance réelle."
    },
    {
      "uid": "fr-17-048",
      "q": "La calibration absolue des capteurs satellites est critique car :",
      "opts": [
        "La calibration n'affecte que la résolution spatiale du capteur, jamais la radiométrie",
        "Les algorithmes de correction atmosphérique compensent automatiquement toute erreur radiométrique",
        "Des erreurs radiométriques de quelques pourcents peuvent biaiser les comparaisons multi-temporelles et multi-capteurs",
        "La calibration n'est nécessaire que pour les capteurs thermiques, pas pour l'optique"
      ],
      "c": 2,
      "e": "Les comparaisons entre capteurs (Landsat 7–8–9, Sentinel-2) nécessitent une calibration harmonisée (ex. protocole Landsat-Sentinel harmonization)."
    },
    {
      "uid": "fr-17-049",
      "q": "La time series analysis en télédétection permet de :",
      "opts": [
        "Détecter des changements phénologiques, des perturbations (feux, déforestation) et des tendances sur plusieurs décennies",
        "Améliorer artificiellement, après coup, la résolution spatiale native des capteurs utilisés",
        "Corriger uniquement les effets atmosphériques présents sur une image acquise à une date unique",
        "Classifier les différents types de sol à partir d'une seule image acquise à un instant donné"
      ],
      "c": 0,
      "e": "Des séries temporelles (Landsat depuis 1972, MODIS depuis 2000) révèlent les tendances de végétation, d'enneigement, de température de surface."
    }
  ],
  "3": [
    {
      "uid": "fr-17-050",
      "q": "La technique Structure-from-Motion (SfM), utilisée pour traiter des photos de drone, permet de reconstruire un nuage de points 3D en :",
      "opts": [
        "Mesurant directement le temps de vol aller-retour d'un faisceau laser réfléchi par la surface",
        "Combinant deux images radar acquises à des dates différentes sur la même zone",
        "Appariant des points homologues entre clichés qui se recouvrent, pour reconstruire scène et positions de caméra",
        "Appliquant une correction atmosphérique standard aux images optiques avant leur assemblage final"
      ],
      "c": 2,
      "e": "Le SfM (ex. logiciels Agisoft Metashape, Pix4D) détecte et apparie des points caractéristiques entre images pour résoudre simultanément la géométrie 3D de la scène et les paramètres de la caméra."
    },
    {
      "uid": "fr-17-051",
      "q": "Le filtrage d'un nuage de points LiDAR pour séparer les points « sol » des points « végétation/bâti » repose typiquement sur :",
      "opts": [
        "Des algorithmes de géométrie locale (ex. TIN progressif) identifiant une surface continue de sol",
        "La longueur d'onde précise du faisceau laser utilisé lors de l'acquisition aéroportée",
        "La seule densité de points par mètre carré enregistrée pendant le survol",
        "La correction atmosphérique standard appliquée au signal de retour du laser"
      ],
      "c": 0,
      "e": "Des algorithmes comme la densification progressive de TIN ou les filtres morphologiques identifient itérativement les points formant une surface continue plausible du sol, séparés des objets surélevés (bâtiments, canopée)."
    },
    {
      "uid": "fr-17-052",
      "q": "Le chatoiement (speckle), bruit caractéristique des images radar SAR, est habituellement réduit par :",
      "opts": [
        "Une simple correction atmosphérique standard appliquée directement à l'image radar brute",
        "L'augmentation systématique de la fréquence porteuse du capteur radar utilisé",
        "Le seul rééchantillonnage de l'image vers une résolution radiométrique plus élevée",
        "L'application de filtres adaptatifs (ex. Lee, Frost) exploitant les statistiques locales du signal"
      ],
      "c": 3,
      "e": "Le speckle résulte des interférences cohérentes entre diffuseurs élémentaires au sein d'un pixel radar ; des filtres adaptatifs (Lee, Frost, Gamma-MAP) exploitant les statistiques locales réduisent ce bruit multiplicatif, avec un compromis résolution/lissage."
    },
    {
      "uid": "fr-17-053",
      "q": "Le démélange spectral linéaire (linear spectral unmixing) en télédétection hyperspectrale suppose que :",
      "opts": [
        "Chaque pixel de l'image ne peut contenir qu'un seul type de matériau pur",
        "Le spectre de chaque pixel est une combinaison linéaire de quelques spectres purs (endmembers) qu'il contient",
        "Le signal radar remplace totalement l'information spectrale de l'image optique dans le calcul",
        "Les endmembers doivent obligatoirement être mesurés en laboratoire avant tout traitement d'image"
      ],
      "c": 1,
      "e": "Le modèle de mélange linéaire estime les fractions surfaciques de matériaux purs (endmembers) composant chaque pixel « mixte », utile pour cartographier des minéraux en proportions sub-pixellaires."
    },
    {
      "uid": "fr-17-054",
      "q": "L'analyse orientée objet (OBIA), par rapport à une classification pixel par pixel, présente l'avantage de :",
      "opts": [
        "Se limiter exclusivement aux images satellites à très faible résolution spatiale",
        "Ignorer systématiquement l'information de texture présente dans l'image traitée",
        "Segmenter l'image en objets homogènes avant classification, en exploitant forme, texture et contexte",
        "Nécessiter obligatoirement des données radar SAR en complément des données optiques"
      ],
      "c": 2,
      "e": "L'OBIA regroupe d'abord les pixels en objets (segmentation), puis classe ces objets à partir de critères spectraux, texturaux, géométriques et contextuels, réduisant l'effet de « sel et poivre » de la classification pixel par pixel sur les images à très haute résolution."
    },
    {
      "uid": "fr-17-055",
      "q": "Pour la cartographie de susceptibilité aux glissements de terrain à partir d'un MNT, les paramètres géomorphométriques dérivés couramment utilisés incluent :",
      "opts": [
        "La pente, la courbure du terrain et l'indice topographique d'humidité (TWI)",
        "Uniquement la résolution radiométrique du capteur ayant acquis les données optiques associées",
        "La seule altitude absolue du terrain, sans autre paramètre dérivé",
        "La résolution temporelle des images satellites disponibles sur la zone"
      ],
      "c": 0,
      "e": "La pente, la courbure (profil et planaire) et le TWI, dérivés du MNT, sont des prédicteurs classiques de susceptibilité aux mouvements de terrain, souvent combinés à la lithologie et à l'occupation du sol dans des modèles statistiques."
    },
    {
      "uid": "fr-17-056",
      "q": "La rétrodiffusion radar (backscatter) d'un sol nu est fortement influencée par sa constante diélectrique, ce qui permet d'estimer :",
      "opts": [
        "La texture granulométrique du sol de façon directe et unique",
        "La température de surface du sol au moment de l'acquisition",
        "La composition minéralogique précise des argiles présentes",
        "L'humidité volumique du sol, l'eau ayant une constante diélectrique très supérieure à celle du sol sec"
      ],
      "c": 3,
      "e": "L'eau liquide a une constante diélectrique élevée (~80) comparée aux minéraux secs (~3-5) ; la rétrodiffusion radar augmente donc avec l'humidité du sol, principe exploité par les algorithmes d'humidité des sols dérivés du SAR (ex. Sentinel-1)."
    },
    {
      "uid": "fr-17-057",
      "q": "La qualité du géoréférencement d'une image, réalisée à partir de points de contrôle au sol (GCP), est quantifiée par :",
      "opts": [
        "Le nombre total de bandes spectrales disponibles sur l'image traitée",
        "L'erreur quadratique moyenne (RMSE) entre positions prédites et réelles des GCP",
        "La résolution radiométrique du capteur utilisé lors de l'acquisition",
        "La fréquence de revisite du satellite au-dessus de la zone étudiée"
      ],
      "c": 1,
      "e": "Le RMSE calculé sur les résidus des GCP après transformation géométrique quantifie la précision de recalage ; un RMSE inférieur à un pixel est généralement visé pour un géoréférencement de qualité."
    },
    {
      "uid": "fr-17-058",
      "q": "L'intégration de données de télédétection dans un modèle géologique 3D implicite consiste principalement à :",
      "opts": [
        "Fournir des contraintes de surface (contacts, failles cartographiés) pour guider l'interpolation implicite des surfaces en profondeur",
        "Remplacer entièrement les données de forage disponibles pour contraindre la géométrie du modèle",
        "Se limiter aux seules données gravimétriques, à l'exclusion de toute donnée optique ou LiDAR",
        "Habiller uniquement l'aspect visuel du modèle 3D final, sans rôle dans le calcul d'interpolation"
      ],
      "c": 0,
      "e": "Les tracés de contacts et de failles observés en surface (photo-interprétation, MNT) fournissent des contraintes géométriques précieuses pour contraindre l'interpolation implicite des surfaces géologiques en profondeur (logiciels type Leapfrog, GeoModeller)."
    },
    {
      "uid": "fr-17-059",
      "q": "Comparé au LiDAR aéroporté classique, le LiDAR embarqué sur drone (UAV) offre généralement :",
      "opts": [
        "Une couverture spatiale beaucoup plus étendue par vol, pour un coût équivalent",
        "Une pénétration de la végétation strictement impossible, contrairement au LiDAR aéroporté",
        "Une résolution altimétrique systématiquement inférieure à celle du LiDAR aéroporté",
        "Une densité de points au sol plus élevée et une flexibilité accrue, mais une couverture plus limitée par vol"
      ],
      "c": 3,
      "e": "Le LiDAR drone vole plus bas et plus lentement, ce qui augmente la densité de points (plusieurs centaines à milliers de points/m²) et permet une plus grande flexibilité, au prix d'une couverture surfacique réduite par mission comparée à un levé aéroporté classique."
    },
    {
      "uid": "fr-17-060",
      "q": "L'analyse de composantes principales (ACP) en télédétection permet de :",
      "opts": [
        "Classifier automatiquement les images sans données d'entraînement",
        "Corriger les effets topographiques liés au relief accidenté",
        "Fusionner les données LiDAR et les images optiques multispectrales",
        "Réduire la redondance entre bandes spectrales corrélées et extraire les axes de variance maximale"
      ],
      "c": 3,
      "e": "L'ACP compresse l'information multispectrale : les premières composantes concentrent la variance utile et révèlent les variations spectrales majeures."
    },
    {
      "uid": "fr-17-061",
      "q": "L'algorithme Random Forest en classification télédétection est apprécié car :",
      "opts": [
        "Il combine de nombreux arbres de décision, ce qui réduit le surapprentissage par rapport à un arbre isolé",
        "Il demeure l'algorithme de classification le plus rapide de tous en temps de calcul pur",
        "Il ne nécessite aucune donnée d'entraînement labellisée, contrairement aux méthodes supervisées classiques",
        "Il ne fonctionne que sur des données strictement vectorielles, jamais sur des images raster"
      ],
      "c": 0,
      "e": "Random Forest agrège des centaines d'arbres (bagging + sélection aléatoire des variables) pour une robustesse supérieure aux classifieurs simples."
    },
    {
      "uid": "fr-17-062",
      "q": "La technique PSInSAR (Persistent Scatterers InSAR) améliore l'InSAR standard en :",
      "opts": [
        "En augmentant sensiblement la résolution spatiale native offerte par le capteur radar utilisé",
        "En permettant directement et sans traitement supplémentaire la classification minéralogique des surfaces observées",
        "En réduisant très fortement le temps de calcul nécessaire par rapport à un traitement InSAR classique complet",
        "En exploitant des points de cohérence permanente pour suivre la déformation sur de longues séries avec une précision millimétrique"
      ],
      "c": 3,
      "e": "Les PS (coins métalliques, bâtiments, rochers) maintiennent leur signal dans le temps, permettant des vitesses de déformation millimétrique sur 10–20 ans."
    },
    {
      "uid": "fr-17-063",
      "q": "L'analyse de la polarimétrie SAR (PolSAR) permet de :",
      "opts": [
        "Mesurer uniquement la déformation du sol observée entre deux acquisitions successives",
        "Cartographier directement les températures de surface à partir du signal radar",
        "Décomposer le signal rétrodiffusé en mécanismes de diffusion : double rebond, diffusion volumique, surface lisse",
        "Fusionner automatiquement des images optiques et des images radar acquises séparément"
      ],
      "c": 2,
      "e": "La décomposition polarimétriques (Pauli, Freeman-Durden) distingue les cibles artificielles (double rebond) des zones boisées (volumique) et des surfaces lisses."
    },
    {
      "uid": "fr-17-064",
      "q": "Le Deep Learning (CNN) appliqué à la télédétection permet :",
      "opts": [
        "La classification à grande échelle et la détection d'objets, avec de meilleures performances que les méthodes classiques",
        "Uniquement la correction atmosphérique automatique et systématique de toutes les images acquises",
        "La génération de modèles numériques de terrain à partir d'images optiques exclusivement, sans autre donnée",
        "La suppression complète du besoin de toute donnée d'entraînement annotée par des experts"
      ],
      "c": 0,
      "e": "Les CNN (U-Net, ResNet) dominent maintenant la segmentation sémantique et la détection d'objets en télédétection, surpassant SVM et RF sur grands datasets."
    },
    {
      "uid": "fr-17-065",
      "q": "La technique de data fusion SAR-optique est avantageuse car :",
      "opts": [
        "Le SAR remplace totalement l'optique dans toutes les applications de télédétection",
        "La fusion n'est réellement utile que pour cartographier les milieux strictement urbains",
        "Elle combine l'information structurale du SAR (rugosité, humidité) avec l'information spectrale de l'optique",
        "La fusion ne peut jamais être réalisée sans données LiDAR complémentaires disponibles"
      ],
      "c": 2,
      "e": "La complémentarité SAR (pénétration nuages, géométrie 3D) et optique (discrimination spectrale) améliore la cartographie d'occupation du sol et de l'humidité."
    },
    {
      "uid": "fr-17-066",
      "q": "L'estimation de la biomasse forestière par télédétection utilise principalement :",
      "opts": [
        "Le SAR en bande L (ALOS-PALSAR) pour pénétrer la canopée, le LiDAR pour la hauteur et le multispectral pour l'indice foliaire",
        "Uniquement les images optiques classiques acquises dans le seul domaine du visible",
        "Uniquement les données thermiques de température de surface, sans autre capteur",
        "Le SWIR seul, utilisé pour estimer la teneur en eau contenue dans les feuilles de la canopée"
      ],
      "c": 0,
      "e": "La bande L pénètre la canopée et est sensible à la biomasse ; le LiDAR mesure la hauteur et la structure ; leur combinaison améliore les estimations."
    },
    {
      "uid": "fr-17-067",
      "q": "La cohérence InSAR (γ) mesure :",
      "opts": [
        "La déformation totale du sol mesurée directement entre deux passages successifs du satellite",
        "La résolution spatiale maximale que peut atteindre le capteur radar embarqué",
        "La similarité de phase entre deux acquisitions SAR — une faible cohérence trahit un changement de surface",
        "La température de surface radiométrique mesurée dans la bande micro-onde utilisée"
      ],
      "c": 2,
      "e": "γ varie de 0 (décorrélé) à 1 (parfaitement cohérent). La décorrélation temporelle sur végétation limite l'InSAR en zone tropicale."
    }
  ],
  "4": [
    {
      "uid": "fr-17-068",
      "q": "La méthode SBAS (Small Baseline Subset) en InSAR multi-temporelle se distingue de l'approche PSInSAR classique en :",
      "opts": [
        "Nécessitant exclusivement des cibles ponctuelles métalliques stables sur toute la période d'observation étudiée",
        "Exploitant des sous-ensembles d'interférogrammes à faible baseline, adaptés aux zones à cohérence partielle",
        "Se limitant systématiquement à une seule paire d'images SAR acquises à deux dates",
        "Remplaçant totalement l'analyse de phase interférométrique par une analyse de l'amplitude rétrodiffusée"
      ],
      "c": 1,
      "e": "SBAS combine des interférogrammes à faibles baselines (spatiale et temporelle) pour limiter la décorrélation, permettant de suivre la déformation sur des surfaces distribuées et non uniquement des diffuseurs ponctuels comme en PSInSAR classique."
    },
    {
      "uid": "fr-17-069",
      "q": "Les algorithmes N-FINDR et Pixel Purity Index (PPI), utilisés en traitement hyperspectral, ont pour objectif de :",
      "opts": [
        "Corriger automatiquement les effets atmosphériques résiduels sur l'ensemble des bandes spectrales",
        "Calculer précisément la résolution radiométrique optimale du capteur hyperspectral utilisé",
        "Reclasser toutes les bandes spectrales par ordre de longueur d'onde croissante",
        "Identifier les pixels les plus « purs » de l'image, représentant les spectres des endmembers"
      ],
      "c": 3,
      "e": "N-FINDR recherche le simplexe de volume maximal dans l'espace spectral (les sommets correspondant aux endmembers), tandis que le PPI projette les spectres sur des vecteurs aléatoires pour repérer les pixels extrêmes, candidats endmembers."
    },
    {
      "uid": "fr-17-070",
      "q": "Par rapport aux réseaux convolutifs (CNN) classiques, les architectures de type Transformer (ex. Vision Transformer) appliquées à la segmentation sémantique d'images satellites présentent l'intérêt de :",
      "opts": [
        "Capturer des dépendances spatiales à longue portée via des mécanismes d'auto-attention, complétant les filtres convolutifs locaux",
        "Se limiter obligatoirement à des images en niveaux de gris, sans traitement multispectral possible",
        "Ne nécessiter aucune donnée d'entraînement annotée, contrairement aux CNN",
        "Fonctionner uniquement sur des séries temporelles SAR, jamais sur de l'imagerie optique"
      ],
      "c": 0,
      "e": "Le mécanisme d'auto-attention des Transformers relie chaque portion de l'image à l'ensemble du contexte global, contrairement au champ récepteur local des convolutions, ce qui améliore la segmentation de structures étendues."
    },
    {
      "uid": "fr-17-071",
      "q": "Contrairement à un LiDAR discret (multi-échos), un système LiDAR à forme d'onde complète (full-waveform) enregistre :",
      "opts": [
        "Uniquement le tout premier écho laser reçu, sans aucune information sur les échos suivants",
        "Exclusivement des données radar complémentaires enregistrées en plus du signal laser émis",
        "La totalité du signal rétrodiffusé en continu, pour caractériser la structure verticale complète de la cible",
        "Une seule mesure de distance moyenne intégrée sur toute l'empreinte au sol du faisceau"
      ],
      "c": 2,
      "e": "Le full-waveform échantillonne l'intensité rétrodiffusée en continu (souvent à l'échelle de la nanoseconde), au lieu de ne détecter que quelques échos discrets, offrant une description plus fine de la structure verticale (strates de canopée, sursol complexe)."
    },
    {
      "uid": "fr-17-072",
      "q": "La tomographie SAR (TomoSAR) exploite de multiples acquisitions à baselines différentes pour :",
      "opts": [
        "Mesurer uniquement la vitesse de déplacement horizontal en surface d'un glacier",
        "Reconstruire la répartition verticale des diffuseurs au sein d'une cellule de résolution radar",
        "Remplacer entièrement les besoins en données optiques multispectrales sur la même zone",
        "Calculer directement la température de surface du sol à partir de la phase radar"
      ],
      "c": 1,
      "e": "En combinant plusieurs baselines, la tomographie SAR reconstruit un profil 3D de la réflectivité au sein d'une cellule de résolution, utile par exemple pour estimer la structure verticale de la canopée forestière."
    },
    {
      "uid": "fr-17-073",
      "q": "La correction topographique (ou correction d'illumination), appliquée aux images optiques acquises en relief accidenté, vise à :",
      "opts": [
        "Remplacer entièrement la correction atmosphérique standard appliquée sur ces terrains accidentés",
        "Corriger uniquement les erreurs de géoréférencement directement liées au relief local",
        "Améliorer artificiellement la résolution radiométrique native du capteur utilisé sur site",
        "Supprimer les variations de réflectance apparente liées à l'éclairement solaire selon l'orientation des versants"
      ],
      "c": 3,
      "e": "Sur terrain accidenté, deux versants de même nature mais d'orientation différente reçoivent un éclairement solaire différent (effet d'ombrage topographique) ; des modèles (ex. C-correction, Minnaert) normalisent cet effet à partir d'un MNT pour homogénéiser la réflectance apparente entre versants."
    },
    {
      "uid": "fr-17-074",
      "q": "Dans les modèles de machine learning appliqués à la cartographie géologique prédictive, la quantification de l'incertitude (ex. par forêts aléatoires probabilistes ou approches bayésiennes) sert principalement à :",
      "opts": [
        "Fournir, en plus de la classe prédite, une mesure de confiance guidant la validation terrain",
        "Améliorer artificiellement la résolution spatiale des cartes géologiques produites par le modèle",
        "Remplacer entièrement le besoin de données d'entraînement collectées sur le terrain",
        "Réduire systématiquement à zéro le taux d'erreur global du modèle final"
      ],
      "c": 0,
      "e": "L'estimation d'incertitude (probabilités de classe, intervalles de confiance) permet de distinguer les zones bien contraintes des zones ambiguës, orientant les campagnes de vérification terrain vers les secteurs les moins fiables."
    },
    {
      "uid": "fr-17-075",
      "q": "La cartographie numérique des sols (digital soil mapping) utilise des variables auxiliaires dérivées de la télédétection et du MNT (indices spectraux, pente, courbure) pour :",
      "opts": [
        "Remplacer intégralement les analyses de laboratoire sur échantillons de sol prélevés sur le terrain",
        "Cartographier exclusivement la seule profondeur du substratum rocheux sous-jacent aux sols",
        "Prédire spatialement des propriétés du sol (texture, matière organique) via des modèles statistiques calibrés terrain",
        "Mesurer directement, sans aucun calibrage terrain, la composition chimique exacte des sols"
      ],
      "c": 2,
      "e": "Le digital soil mapping (approche SCORPAN) combine covariables environnementales (télédétection, MNT, climat) et points d'observation terrain dans des modèles prédictifs (krigeage avec dérive externe, random forest) pour cartographier spatialement les propriétés des sols."
    },
    {
      "uid": "fr-17-076",
      "q": "Le suivi de la dégradation du pergélisol par télédétection multi-capteurs combine typiquement :",
      "opts": [
        "L'InSAR pour le tassement du sol, l'optique multi-temporel pour la végétation, et les MNT pour la morphologie",
        "Uniquement des mesures ponctuelles de température de l'air enregistrées par des stations météorologiques au sol",
        "Exclusivement des carottages glaciaires profonds prélevés manuellement in situ sur le terrain",
        "La seule photographie aérienne historique en noir et blanc, sans données récentes"
      ],
      "c": 0,
      "e": "Le suivi combine l'InSAR (subsidence liée à la fonte de la glace de sol), les séries optiques (changements de végétation, thermokarst, lacs thermokarstiques) et les MNT multi-dates (évolution de la morphologie de surface)."
    },
    {
      "uid": "fr-17-077",
      "q": "La décomposition polarimétrique à quatre composantes de Yamaguchi, qui étend la décomposition de Freeman-Durden, ajoute un mécanisme de diffusion supplémentaire correspondant à :",
      "opts": [
        "La diffusion thermique directement émise par les surfaces artificielles chauffées",
        "La réflexion spéculaire pure caractéristique des plans d'eau parfaitement calmes",
        "L'absorption atmosphérique du signal radar causée par la vapeur d'eau",
        "La diffusion hélicitaire (helix scattering), propre aux zones urbaines à réflexion asymétrique"
      ],
      "c": 3,
      "e": "Yamaguchi ajoute la composante « helix » aux trois mécanismes de Freeman-Durden (surface, double rebond, volumique) pour mieux modéliser les zones où la symétrie de réflexion azimutale n'est pas vérifiée, comme les milieux urbains denses."
    },
    {
      "uid": "fr-17-078",
      "q": "Le concept de digital twin de la surface terrestre combine :",
      "opts": [
        "Des données satellitaires multi-sources, des modèles physiques et l'IA, pour une représentation continue et actualisée du territoire",
        "Uniquement des données LiDAR acquises par voie aéroportée, sans intégration d'autres sources satellitaires",
        "Des images satellites historiques archivées, sans aucune actualisation ni intégration de modèles",
        "Des modèles géologiques 3D figés, établis une fois pour toutes et jamais mis à jour"
      ],
      "c": 0,
      "e": "Le jumeau numérique terrestre (ex. Destination Earth de l'UE) intègre temps réel, historique et modèles prédictifs pour le monitoring environnemental."
    },
    {
      "uid": "fr-17-079",
      "q": "La théorie du transfert radiatif (RTM) est utilisée en télédétection pour :",
      "opts": [
        "Modéliser l'interaction rayonnement-atmosphère-surface, pour développer des algorithmes de correction et de retrieval",
        "Calculer avec précision les paramètres orbitaux et la géométrie de visée des satellites",
        "Définir a priori les bandes spectrales optimales à intégrer lors de la conception des capteurs",
        "Géoréférencer les images radar après leur acquisition et leur traitement initial"
      ],
      "c": 0,
      "e": "Les RTM (MODTRAN, 6S, PROSAIL pour la végétation) permettent de simuler les observations satellitaires et d'inverser les modèles pour retrouver les paramètres de surface."
    },
    {
      "uid": "fr-17-080",
      "q": "Le Machine Learning en cartographie géologique automatisée (ex. USGS Earth MRI) utilise :",
      "opts": [
        "Uniquement des images optiques multispectrales classiques, sans aucune autre source de données",
        "Des modèles statistiques univariés simples, appliqués sans aucun apprentissage automatique",
        "Des réseaux de neurones entraînés sur des données géophysiques, géochimiques et satellitaires pour prédire les minéralisations",
        "Uniquement des données issues de forages géologiques réalisés directement sur le terrain"
      ],
      "c": 2,
      "e": "L'Earth Mapping Resources Initiative (Earth MRI) combine hyperspectral, magnétique, géochimique et LiDAR avec du ML pour cartographier les minéraux critiques aux USA."
    }
  ]
};

QDB_EN[17] = {
  "0": [
    {
      "tid": 17,
      "lvl": 0,
      "idx": 0,
      "uid": "en-17-001",
      "q": "The spatial resolution of a satellite sensor is:",
      "opts": [
        "The frequency at which the satellite passes back over the same site (temporal resolution)",
        "The number of spectral bands recorded simultaneously by the sensor",
        "The precision of image georeferencing after geometric correction",
        "The size of the smallest object detectable on the ground, i.e., the pixel size"
      ],
      "c": 3,
      "e": "Spatial resolution determines the level of detail: Sentinel-2 = 10 m, SPOT = 1.5 m, Pléiades = 0.5 m."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 1,
      "uid": "en-17-002",
      "q": "The NDVI index is calculated as:",
      "opts": [
        "(NIR − Red) / (NIR + Red)",
        "(Red − NIR) / (Red + NIR)",
        "(NIR − Green) / (NIR + Green)",
        "(Blue − Red) / (Blue + Red)"
      ],
      "c": 0,
      "e": "NDVI exploits red-band absorption by chlorophyll and the strong near-infrared reflectance of healthy vegetation."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 2,
      "uid": "en-17-003",
      "q": "The UTM/WGS84 projection is used because:",
      "opts": [
        "It preserves surface area worldwide within a single continuous system, without division into zones",
        "It locally preserves angles and areas with minimal distortion within each 6° zone",
        "It represents the terrestrial sphere with no distortion whatsoever, regardless of the area considered",
        "It is the only cartographic projection compatible with consumer-grade GPS receivers"
      ],
      "c": 1,
      "e": "UTM divides the world into 60 6°-wide zones, minimizing distortion within each band through a conformal projection."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 3,
      "uid": "en-17-004",
      "q": "Synthetic aperture radar (SAR) has the advantage of:",
      "opts": [
        "Operating day and night and through cloud cover, thanks to microwave wavelengths",
        "Offering spectral resolution superior to that of conventional multispectral optical sensors",
        "Requiring far less transmission power than passive optical sensors",
        "Being entirely insensitive to ionospheric disturbances when crossing the atmosphere"
      ],
      "c": 0,
      "e": "Microwaves (C, L, X bands) penetrate clouds and operate independently of sunlight."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 4,
      "uid": "en-17-005",
      "q": "In a GIS, a shapefile (.shp) is a data format that is:",
      "opts": [
        "Raster, i.e., a regular grid of pixels each carrying a value",
        "A georeferenced LiDAR point cloud, with no associated attribute structure",
        "A standalone relational database, with no geometric component",
        "Vector: geometric entities (points, lines, polygons) associated with attributes"
      ],
      "c": 3,
      "e": "A shapefile stores vector geometric entities and their associated attributes (Esri format)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 5,
      "uid": "en-17-006",
      "q": "The thermal (thermal infrared) spectral band of a satellite measures:",
      "opts": [
        "Vegetation reflectance in the visible and near-infrared domain",
        "Soil moisture content measured by passive microwaves",
        "Thermal radiation emitted by the land surface, yielding its temperature (LST)",
        "Absorption of atmospheric CO₂ within the air column traversed"
      ],
      "c": 2,
      "e": "TIR (~8–14 µm) measures the thermal emission of surfaces to map land surface temperature (LST)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 6,
      "uid": "en-17-007",
      "q": "SAR interferometry (InSAR) is used in geology to:",
      "opts": [
        "Map vegetation cover from the texture of the radar signal",
        "Measure the surface temperature of lakes and inland water bodies",
        "Detect groundwater table depth below the surface",
        "Measure millimeter-scale surface deformation linked to subsidence, earthquakes, or volcanoes"
      ],
      "c": 3,
      "e": "The phase difference between two SAR images allows ground displacement to be measured at the millimeter scale."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 7,
      "uid": "en-17-008",
      "q": "Airborne LiDAR produces:",
      "opts": [
        "Multispectral images acquired passively in the visible and near-infrared",
        "Surface temperature maps derived from emitted thermal radiation",
        "A 3D point cloud from which highly precise digital terrain and surface models (DTM, DSM) are generated",
        "Magnetic susceptibility maps useful for subsurface prospecting"
      ],
      "c": 2,
      "e": "LiDAR measures the return time of laser pulses to create high-precision elevation models (~10–20 cm)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 8,
      "uid": "en-17-009",
      "q": "The difference between raster and vector data in a GIS is:",
      "opts": [
        "Raster is always geometrically more precise than the corresponding vector data",
        "Vector data can only represent point data, never lines or polygons",
        "Raster is a grid of cells each carrying a value; vector represents discrete geometric entities",
        "Raster and vector refer to the same type of data, differing only by the software used"
      ],
      "c": 2,
      "e": "Raster suits continuous data (DTM, satellite imagery); vector suits discrete entities (roads, faults, land parcels)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 9,
      "uid": "en-17-010",
      "q": "The RGB color composite of a Landsat satellite image often uses:",
      "opts": [
        "NIR-Red-Green (false color), which highlights healthy vegetation in bright red",
        "Blue-Green-Red, a natural-color composite close to human perception",
        "Thermal-NIR-Red, used for surface energy balance studies",
        "SWIR-NIR-Red, reserved exclusively for geological applications"
      ],
      "c": 0,
      "e": "The 4-3-2 composite (NIR-Red-Green) is standard for vegetation analysis, where healthy plants appear bright red."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 10,
      "uid": "en-17-011",
      "q": "Atmospheric correction of a satellite image is necessary in order to:",
      "opts": [
        "Correct geometric distortion caused by relief and viewing angle",
        "Convert measured radiance into surface reflectance by removing atmospheric effects",
        "Artificially improve the sensor's spatial resolution",
        "Merge raster and vector data for the same territory"
      ],
      "c": 1,
      "e": "Without atmospheric correction (Rayleigh scattering, water-vapor absorption), spectral values do not represent true surface reflectance."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 11,
      "uid": "en-17-012",
      "q": "The MNDWI index is used to:",
      "opts": [
        "Measure forest biomass from the leaf area index",
        "Map clay minerals from their SWIR absorption bands",
        "Detect recently burned areas by their spectral signature",
        "Detect water bodies by combining the green and SWIR bands: (Green−SWIR)/(Green+SWIR)"
      ],
      "c": 3,
      "e": "MNDWI amplifies the water signal and suppresses noise from built-up areas, useful for mapping floods and wetlands."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 12,
      "uid": "en-17-013",
      "q": "Supervised classification in remote sensing requires:",
      "opts": [
        "Only raw spectral data analyzed automatically, with no human intervention",
        "Training areas representative of each class, defined by the user, to calibrate the algorithm",
        "A digital terrain model previously corrected and resampled to the image resolution",
        "A single global radiometric correction applied uniformly across the whole image"
      ],
      "c": 1,
      "e": "Supervised classification (maximum likelihood, SVM, Random Forest) learns from labeled training pixels."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 13,
      "uid": "en-17-014",
      "q": "A satellite's temporal resolution controls:",
      "opts": [
        "The frequency with which a given location is re-imaged, i.e., the revisit interval",
        "The ground size of pixels recorded by the sensor",
        "The total number of spectral bands of the sensor",
        "The maximum geographic coverage achieved by a single acquisition"
      ],
      "c": 0,
      "e": "Sentinel-2 revisits about every 5 days (2 satellites), Landsat every 16 days. Crucial for monitoring temporal phenomena."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 14,
      "uid": "en-17-015",
      "q": "SWIR (1.5–2.5 µm) is particularly useful in geology for:",
      "opts": [
        "Measuring surface temperature from thermal radiation emitted by the ground",
        "Discriminating clay, hydrothermal, and carbonate minerals through their characteristic absorption bands",
        "Detecting chlorophyllous vegetation through its strong near-infrared reflectance",
        "Mapping the extent of water bodies through their very low spectral reflectance"
      ],
      "c": 1,
      "e": "Clays (kaolinite, smectite), carbonates, and hydrothermal minerals have diagnostic SWIR signatures."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 15,
      "uid": "en-17-016",
      "q": "Principal component analysis (PCA) in remote sensing is used to:",
      "opts": [
        "Automatically classify images without training data",
        "Correct topographic effects related to rugged relief",
        "Fuse LiDAR data with multispectral optical imagery",
        "Reduce redundancy among correlated spectral bands and extract the axes of maximum variance"
      ],
      "c": 3,
      "e": "PCA compresses multispectral information: the first components concentrate the useful variance and reveal the major spectral variations."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 16,
      "uid": "en-17-017",
      "q": "Orthorectification of a satellite image uses:",
      "opts": [
        "Only the parallax displacement measured between two successive image acquisitions",
        "Only atmospheric correction applied directly to the raw acquired image",
        "An artificial increase in the sensor's onboard radiometric integration time",
        "A DTM and ground control points to correct distortions caused by relief and acquisition geometry"
      ],
      "c": 3,
      "e": "Orthorectification corrects distortions caused by relief and acquisition geometry to produce an orthorectified image."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 17,
      "uid": "en-17-018",
      "q": "Change detection in a GIS compares:",
      "opts": [
        "Images acquired by two entirely different satellites",
        "Two images of the same area taken at different dates, to identify changes on the ground",
        "Current vegetation with historically mapped land use",
        "Raster and vector data acquired on the same date"
      ],
      "c": 1,
      "e": "Change detection (subtraction, ratioing, NDVI differencing) is crucial for monitoring land use, landslides, and floods."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 18,
      "uid": "en-17-019",
      "q": "The radiometric resolution of a sensor (8-bit, 12-bit) determines:",
      "opts": [
        "The ground size of the pixels projected by the acquiring sensor",
        "The number of distinguishable gray levels (256 or 4096) and sensitivity to fine contrasts",
        "The total number of spectral bands recorded by the sensor",
        "The geometric precision of the final image's georeferencing"
      ],
      "c": 1,
      "e": "An 8-bit sensor distinguishes 256 levels; a 12-bit sensor distinguishes 4096. Crucial for detecting subtle spectral variations."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 19,
      "uid": "en-17-020",
      "q": "The pansharpening fusion method combines:",
      "opts": [
        "A high-spatial-resolution panchromatic image with a lower-resolution multispectral image",
        "Two SAR radar images acquired with different polarizations over the same area",
        "Altimetric LiDAR data combined with separate thermal surface data",
        "Optical images from two different satellites but of identical resolution"
      ],
      "c": 0,
      "e": "Examples: Brovey, IHS, Gram-Schmidt. This yields multispectral data at panchromatic resolution (e.g., SPOT: 1.5 m PAN + 6 m MS)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 20,
      "uid": "en-17-021",
      "q": "Hyperspectral spectroscopy differs from multispectral imaging in that it offers:",
      "opts": [
        "Better spatial resolution, allowing smaller objects to be distinguished",
        "Hundreds of contiguous bands, allowing minerals to be identified from their full reflectance spectrum",
        "Better temporal resolution thanks to more frequent revisits",
        "The use of active sensors such as synthetic aperture radar"
      ],
      "c": 1,
      "e": "Hyperspectral sensors (AVIRIS, PRISMA, DESIS) acquire continuous spectra (~5 nm resolution), enabling fine-scale mineralogical mapping."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 21,
      "uid": "en-17-022",
      "q": "The Random Forest algorithm is popular for remote sensing classification because:",
      "opts": [
        "It combines many decision trees, which reduces overfitting compared to a single tree",
        "It remains the single fastest classification algorithm in pure computation time",
        "It requires no labeled training data at all, unlike classical supervised methods",
        "It works only on strictly vector data, never on raster images"
      ],
      "c": 0,
      "e": "Random Forest aggregates hundreds of trees (bagging + random variable selection) for robustness superior to simple classifiers."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 22,
      "uid": "en-17-023",
      "q": "InSAR coherence (γ) measures:",
      "opts": [
        "The total ground deformation measured directly between two successive satellite passes",
        "The maximum spatial resolution achievable by the onboard radar sensor",
        "The phase similarity between two SAR acquisitions — low coherence betrays a surface change",
        "The radiometric surface temperature measured in the microwave band used"
      ],
      "c": 2,
      "e": "γ ranges from 0 (decorrelated) to 1 (perfectly coherent). Temporal decorrelation over vegetation limits InSAR use in tropical zones."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 23,
      "uid": "en-17-024",
      "q": "A DSM differs from a DTM in that:",
      "opts": [
        "The DSM is always more accurate in elevation than the DTM",
        "The DTM is produced exclusively from LiDAR data",
        "The DSM uses radar data, the DTM uses optical data only",
        "The DSM includes buildings and vegetation; the DTM represents only the bare ground beneath these features"
      ],
      "c": 3,
      "e": "The DSM (LiDAR first return) includes everything above ground level; the DTM (last return + filtering) retains only the ground topography."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 24,
      "uid": "en-17-025",
      "q": "The SAVI index was introduced because:",
      "opts": [
        "NDVI does not work correctly over snow-covered surfaces",
        "NDVI overestimates vegetation on sparsely covered soil — SAVI adds a soil-brightness correction factor L",
        "NDVI is invalid in the thermal infrared domain",
        "NDVI systematically confuses vegetation with water surfaces"
      ],
      "c": 1,
      "e": "On bare soil, NDVI is biased by soil reflectance. SAVI (standard L=0.5) corrects for this effect in arid areas."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 25,
      "uid": "en-17-026",
      "q": "The PSInSAR (Persistent Scatterers InSAR) technique improves on standard InSAR by:",
      "opts": [
        "Substantially increasing the native spatial resolution offered by the radar sensor used",
        "Directly enabling mineralogical classification of observed surfaces with no further processing",
        "Greatly reducing the computation time needed compared to a full conventional InSAR processing chain",
        "Exploiting points of permanent coherence to track deformation over long time series with millimeter precision"
      ],
      "c": 3,
      "e": "Persistent scatterers (metal corners, buildings, rocks) maintain their signal over time, enabling millimeter-scale deformation-rate monitoring over 10–20 years."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 26,
      "uid": "en-17-027",
      "q": "The DEM derived from SRTM has a resolution of:",
      "opts": [
        "~30 m horizontally, with a vertical accuracy of about 6 m (LE90)",
        "1 m horizontally, comparable to an airborne LiDAR survey",
        "~90 m horizontally only, with no associated vertical accuracy data",
        "100 m horizontally, with a stated vertical accuracy of 1 m"
      ],
      "c": 0,
      "e": "SRTM (2000 mission) covers 56°S–60°N at 1 arc-second (~30 m). The version initially released outside the US had 3 arc-sec (~90 m) resolution."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 27,
      "uid": "en-17-028",
      "q": "Geological mapping by remote sensing in arid areas is facilitated by:",
      "opts": [
        "The presence of dense vegetation serving as a lithological indicator",
        "The absence of vegetation, which directly exposes outcrops and allows mineralogical discrimination via SWIR",
        "Low cloud cover, the only truly favorable condition",
        "The systematic proximity of coastal areas and their sediments"
      ],
      "c": 1,
      "e": "In desert areas, outcrops are directly visible and VNIR/SWIR spectral signatures allow lithological mapping."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 28,
      "uid": "en-17-029",
      "q": "SAR polarimetry analysis (PolSAR) makes it possible to:",
      "opts": [
        "Measure only the ground deformation observed between two successive radar acquisitions",
        "Directly map surface temperature from the raw backscattered radar signal",
        "Decompose the backscattered signal into scattering mechanisms: double-bounce, volume, and surface scattering",
        "Automatically fuse optical and radar images that were acquired separately over time"
      ],
      "c": 2,
      "e": "Polarimetric decomposition (Pauli, Freeman-Durden) distinguishes man-made targets (double-bounce) from forested areas (volume scattering) and smooth surfaces."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 29,
      "uid": "en-17-030",
      "q": "Time-series analysis in remote sensing makes it possible to:",
      "opts": [
        "Detect phenological changes, disturbances (fires, deforestation), and trends over several decades",
        "Artificially improve, after the fact, the native spatial resolution of the sensors used",
        "Only correct atmospheric effects present in an image acquired on a single date",
        "Classify different soil types from a single image acquired at one point in time"
      ],
      "c": 0,
      "e": "Time series (Landsat since 1972, MODIS since 2000) reveal trends in vegetation, snow cover, and land surface temperature."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 30,
      "uid": "en-17-031",
      "q": "Deep learning (CNN) applied to remote sensing enables:",
      "opts": [
        "Large-scale classification and object detection, with better performance than classical methods",
        "Only automatic and systematic atmospheric correction of all acquired images",
        "Generation of digital terrain models from optical images exclusively, with no other data",
        "The complete elimination of any need for expert-annotated training data"
      ],
      "c": 0,
      "e": "CNNs (U-Net, ResNet) now dominate semantic segmentation and object detection in remote sensing, outperforming SVM and RF on large datasets."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 31,
      "uid": "en-17-032",
      "q": "The concept of a digital twin of the Earth's surface combines:",
      "opts": [
        "Multi-source satellite data, physical models, and AI, for a continuous, up-to-date representation of the territory",
        "Only airborne LiDAR data, with no integration of other satellite sources",
        "Archived historical satellite images, with no updating or model integration whatsoever",
        "Static 3D geological models, established once and for all and never updated"
      ],
      "c": 0,
      "e": "The Earth's digital twin (e.g., the EU's Destination Earth) integrates real-time, historical, and predictive models for environmental monitoring."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 32,
      "uid": "en-17-033",
      "q": "Absolute calibration of satellite sensors is critical because:",
      "opts": [
        "Calibration affects only the sensor's spatial resolution, never its radiometry",
        "Atmospheric correction algorithms automatically compensate for any radiometric error",
        "Radiometric errors of a few percent can bias multi-temporal and multi-sensor comparisons",
        "Calibration is only necessary for thermal sensors, not for optical ones"
      ],
      "c": 2,
      "e": "Comparisons between sensors (Landsat 7–8–9, Sentinel-2) require harmonized calibration (e.g., the Landsat-Sentinel harmonization protocol)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 33,
      "uid": "en-17-034",
      "q": "Radiative transfer theory (RTM) is used in remote sensing to:",
      "opts": [
        "Model radiation-atmosphere-surface interaction, for developing correction and retrieval algorithms",
        "Precisely calculate satellite orbital parameters and viewing geometry",
        "Define the optimal spectral bands to include a priori when designing sensors",
        "Georeference radar images after their acquisition and initial processing"
      ],
      "c": 0,
      "e": "RTMs (MODTRAN, 6S, PROSAIL for vegetation) simulate satellite observations and allow model inversion to retrieve surface parameters."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 34,
      "uid": "en-17-035",
      "q": "The FAIR concept applied to remote sensing data implies:",
      "opts": [
        "Making open geospatial data available with standardized metadata to facilitate reuse",
        "Deliberately and systematically restricting access to commercial paid data only",
        "Maximally compressing raster data to reduce storage volume",
        "Exclusive and systematic use of closed proprietary file formats"
      ],
      "c": 0,
      "e": "FAIR data are indexed, accessible via API, in standardized formats (GeoTIFF, NetCDF) with complete metadata."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 35,
      "uid": "en-17-036",
      "q": "The Sentinel constellation (Copernicus Programme) is unique because:",
      "opts": [
        "It is the only fully commercial satellite constellation",
        "It is accessible only to European research institutions",
        "It provides open and free data, with systematic global coverage in both optical and radar",
        "It entirely replaces the whole Landsat satellite series"
      ],
      "c": 2,
      "e": "Copernicus (ESA/EU) offers Sentinel-1 (SAR), 2 (optical), 3 (altimetry/LST), and 5P (atmosphere), all with free open access."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 36,
      "uid": "en-17-037",
      "q": "Estimating forest biomass by remote sensing mainly uses:",
      "opts": [
        "L-band SAR (ALOS-PALSAR) to penetrate the canopy, LiDAR for height, and multispectral imagery for the leaf area index",
        "Only conventional optical images acquired solely in the visible domain",
        "Only thermal surface-temperature data, with no other sensor",
        "SWIR alone, used to estimate the water content held in the canopy's leaves"
      ],
      "c": 0,
      "e": "L-band penetrates the canopy and is sensitive to biomass; LiDAR measures height and structure; their combination improves estimates."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 37,
      "uid": "en-17-038",
      "q": "SAR-optical data fusion is advantageous because:",
      "opts": [
        "SAR entirely replaces optical imagery in all remote sensing applications",
        "Fusion is truly useful only for mapping strictly urban environments",
        "It combines the structural information of SAR (roughness, moisture) with the spectral information of optical imagery",
        "Fusion can never be performed without complementary LiDAR data"
      ],
      "c": 2,
      "e": "The complementarity of SAR (cloud penetration, 3D geometry) and optical imagery (spectral discrimination) improves land-cover and soil-moisture mapping."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 38,
      "uid": "en-17-039",
      "q": "Estimating flooded areas by SAR relies on:",
      "opts": [
        "The characteristic blue color of water, directly visible on a natural-color optical image",
        "The surface water temperature, measured in the thermal infrared domain",
        "The low specular backscatter of calm water surfaces, distinct from dry land, detectable even under clouds",
        "The systematic presence of floating aquatic vegetation detected at the surface"
      ],
      "c": 2,
      "e": "Smooth water shows near-zero SAR backscatter (specular reflection) — ideal for mapping floods under cloud cover (Sentinel-1, C-band)."
    },
    {
      "tid": 17,
      "lvl": 0,
      "idx": 39,
      "uid": "en-17-040",
      "q": "Machine learning in automated geological mapping (e.g., USGS Earth MRI) uses:",
      "opts": [
        "Only conventional multispectral optical images, with no other data source",
        "Simple univariate statistical models, applied without any machine learning",
        "Neural networks trained on geophysical, geochemical, and satellite data to predict mineralization",
        "Only data from geological boreholes drilled directly in the field"
      ],
      "c": 2,
      "e": "The Earth Mapping Resources Initiative (Earth MRI) combines hyperspectral, magnetic, geochemical, and LiDAR data with ML to map critical minerals in the USA."
    }
  ],
  "1": [
    {
      "uid": "en-17-041",
      "q": "The electromagnetic radiation used by passive optical sensors originates mainly from:",
      "opts": [
        "The reflection of solar radiation by the Earth's surface",
        "Direct emission from the sensor itself toward the observed surface",
        "Radio waves emitted by ground stations",
        "Emission from the Earth's magnetic field detected by the satellite"
      ],
      "c": 0,
      "e": "A passive optical sensor measures solar radiation reflected by surfaces, unlike an active sensor, which emits its own signal."
    },
    {
      "uid": "en-17-042",
      "q": "What distinguishes an active sensor from a passive sensor in remote sensing?",
      "opts": [
        "An active sensor can only operate during the day and never after dusk, unlike a passive sensor",
        "A passive sensor is always mounted on a satellite, whereas an active sensor is only mounted on an aircraft",
        "An active sensor emits its own signal and measures the return, unlike a passive sensor",
        "An active sensor measures only surface temperature, while a passive sensor measures only visible color"
      ],
      "c": 2,
      "e": "Radar and LiDAR are active sensors (they emit a wave and measure the return); optical cameras are passive."
    },
    {
      "uid": "en-17-043",
      "q": "On a topographic map, contour lines connect:",
      "opts": [
        "Points of equal ground temperature",
        "Points of the same rock type",
        "Points of equal slope",
        "Points of equal elevation"
      ],
      "c": 3,
      "e": "A contour line (isohypse) connects all points of equal elevation, making it possible to represent relief in two dimensions."
    },
    {
      "uid": "en-17-044",
      "q": "A map scale of 1:25,000 means that:",
      "opts": [
        "The map covers an area of 25,000 km²",
        "1 cm on the map corresponds to 25,000 cm (250 m) on the ground",
        "1 km on the map corresponds to 25,000 m on the ground",
        "The map was last updated 25,000 days ago"
      ],
      "c": 1,
      "e": "A scale of 1:25,000 is a reduction ratio: 1 unit on the map represents 25,000 identical units on the ground, i.e. 250 m for every 1 cm."
    },
    {
      "uid": "en-17-045",
      "q": "The electromagnetic spectrum used in remote sensing extends, in order of increasing wavelength, as follows:",
      "opts": [
        "Ultraviolet, visible, infrared, microwave",
        "Infrared, visible, ultraviolet, microwave",
        "Microwave, visible, ultraviolet, infrared",
        "Visible, ultraviolet, infrared, microwave"
      ],
      "c": 0,
      "e": "In order of increasing wavelength: ultraviolet, visible, infrared (near, mid, thermal), then microwave."
    },
    {
      "uid": "en-17-046",
      "q": "A satellite in a sun-synchronous polar orbit, like those used for Earth observation, is characterized by:",
      "opts": [
        "A fixed position permanently above the same point on the equator",
        "An orbit that never passes over the Earth's poles",
        "Repeated passes over each location always at the same local solar time",
        "A fixed altitude of 36,000 km, as with geostationary weather satellites"
      ],
      "c": 2,
      "e": "A sun-synchronous orbit maintains a constant angle with respect to the Sun, ensuring comparable illumination conditions on each pass."
    },
    {
      "uid": "en-17-047",
      "q": "The GPS (GNSS) system determines a ground position by measuring:",
      "opts": [
        "The reflection of a radar signal emitted directly from the ground receiver",
        "The color of the ground as observed by an onboard optical sensor",
        "The local variation of the Earth's magnetic field, continuously measured at the ground",
        "The travel time of signals emitted by several satellites, used to triangulate the position"
      ],
      "c": 3,
      "e": "The GPS receiver calculates its position by triangulation, based on the propagation time of signals received from at least 4 satellites."
    },
    {
      "uid": "en-17-048",
      "q": "A pixel of a digital satellite image represents:",
      "opts": [
        "A fixed unit of length imposed by the image's export format",
        "The smallest unit of information in the image, associated with a radiometric value on the ground",
        "An urban area automatically recognized by an image classification algorithm",
        "The digitized outline of a geological object traced on the topographic map"
      ],
      "c": 1,
      "e": "The pixel (\"picture element\") is the basic unit of a digital image; its ground size defines the sensor's spatial resolution."
    },
    {
      "uid": "en-17-049",
      "q": "In an aerial photograph, stereoscopic vision of relief is obtained through:",
      "opts": [
        "Digital enlargement of a single existing aerial photograph, without further processing",
        "The high radiometric resolution of the film used at the time of image capture",
        "The comparison of two overlapping photographs taken from different angles (parallax effect)",
        "The natural color alone of the objects photographed on a single image"
      ],
      "c": 2,
      "e": "Two partially overlapping photographs, each viewed by one eye, recreate a three-dimensional view (stereoscopic parallax), similar to human binocular vision."
    },
    {
      "uid": "en-17-050",
      "q": "In GIS, the position of a point on the Earth's surface is most often located by:",
      "opts": [
        "Its latitude and longitude, angles measured from the equator and the Greenwich meridian",
        "Its spatial resolution and temporal resolution, set by the sensor used",
        "Its height and width expressed as a number of pixels on screen",
        "The wavelength and frequency of the electromagnetic signal received by the sensor"
      ],
      "c": 0,
      "e": "Latitude (angle relative to the equator) and longitude (angle relative to the Greenwich meridian) locate a point on the Earth's surface."
    }
  ],
  "2": [
    {
      "uid": "en-17-051",
      "q": "The MSI sensor on Sentinel-2 notably acquires the blue, green, red, and near-infrared bands at a spatial resolution of:",
      "opts": [
        "60 m",
        "20 m",
        "10 m",
        "5 m"
      ],
      "c": 2,
      "e": "The blue (B2), green (B3), red (B4), and NIR (B8) bands of Sentinel-2 are acquired at 10 m; six red-edge/SWIR bands are at 20 m, and three atmospheric bands are at 60 m."
    },
    {
      "uid": "en-17-052",
      "q": "In geodesy, the geoid is defined as:",
      "opts": [
        "The equipotential surface of the Earth's gravity field, close to mean sea level",
        "A mathematical ellipsoid of revolution globally approximating the shape of the Earth",
        "The map projection system used for the UTM kilometric grid",
        "The actual topographic surface of the terrain, including all visible relief"
      ],
      "c": 0,
      "e": "The geoid is an irregular physical surface defined by gravity, used as the reference for elevations, distinct from the mathematical ellipsoid (WGS84) used for horizontal coordinates."
    },
    {
      "uid": "en-17-053",
      "q": "A geodetic datum (e.g., WGS84, NTF) defines:",
      "opts": [
        "Only the spatial resolution of satellite images acquired over the area concerned",
        "The exact number of spectral bands available on a given sensor",
        "The orbital revisit frequency of a satellite over the same area",
        "The reference ellipsoid and its anchoring relative to the center of the Earth"
      ],
      "c": 3,
      "e": "The datum fixes the reference ellipsoid and its geocentric or local anchoring; data not aligned to the same datum can show offsets of several tens to hundreds of meters."
    },
    {
      "uid": "en-17-054",
      "q": "In vector GIS, topology describes:",
      "opts": [
        "The pixel size associated with each geometric feature digitized in the GIS software",
        "The spatial relationships between features, such as adjacency and connectivity, beyond simple coordinates",
        "The map projection system chosen for displaying the map on screen or in print",
        "The radiometric resolution of the sensors used to originally digitize the features"
      ],
      "c": 1,
      "e": "Topology ensures, for example, that two adjacent polygons share exactly the same boundary, or that a road network is connected, which a simple list of coordinates does not guarantee."
    },
    {
      "uid": "en-17-055",
      "q": "When resampling a raster image, the nearest neighbor method:",
      "opts": [
        "Computes a weighted average of the 16 nearest neighboring pixels of the target pixel",
        "Interpolates a smoothed value from the 4 nearest surrounding pixels",
        "Assigns each pixel the exact value of the nearest source pixel, without interpolation",
        "Necessarily requires an associated digital elevation model to work correctly"
      ],
      "c": 2,
      "e": "Nearest neighbor does not create new values (unlike bilinear or cubic resampling), which is preferable for categorical data (classification, land cover)."
    },
    {
      "uid": "en-17-056",
      "q": "Spatial interpolation by kriging, used for example to generate a DEM from elevation points, differs from IDW (inverse distance weighting) in that it:",
      "opts": [
        "Relies on a statistical variogram model of spatial variance to weight neighbors",
        "Completely ignores the spatial autocorrelation present in the measured data set",
        "Can only ever be applied to point data acquired specifically by airborne LiDAR",
        "Only works on already existing raster grids, never on scattered point data"
      ],
      "c": 0,
      "e": "Kriging is a geostatistical method that uses a variogram to estimate spatial autocorrelation, providing an optimal estimate and a measure of uncertainty, unlike the purely deterministic IDW."
    },
    {
      "uid": "en-17-057",
      "q": "To enable stereoscopic restitution of aerial photographs, the usual longitudinal overlap between two successive photographs is on the order of:",
      "opts": [
        "about 5%",
        "always 100%",
        "about 20%",
        "about 60%"
      ],
      "c": 3,
      "e": "A longitudinal overlap of about 60% (and a lateral overlap of about 20-30%) ensures a sufficient stereoscopic overlap zone between successive photographs for relief restitution."
    },
    {
      "uid": "en-17-058",
      "q": "In GIS spatial analysis, a buffer operation around a river makes it possible to:",
      "opts": [
        "Automatically classify land cover within a band close to the watercourse",
        "Generate a polygon at a constant distance around the feature, to delineate a regulatory zone",
        "Automatically correct the topological geometry of a poorly digitized river",
        "Convert the river's vector data into equivalent raster data"
      ],
      "c": 1,
      "e": "A buffer creates a zone of influence of defined width around a feature (point, line, polygon), commonly used to delineate regulatory zones (e.g., buffer strips along watercourses)."
    },
    {
      "uid": "en-17-059",
      "q": "Digitizing a paper geological map consists of:",
      "opts": [
        "Acquiring new satellite data to replace the existing map",
        "Correcting only the printing errors found on the paper document",
        "Converting the mapped boundaries (contacts, faults) into georeferenced vector features",
        "Transforming a scanned raster image into a digital elevation model"
      ],
      "c": 2,
      "e": "Digitization converts the traced lines of a scanned map into georeferenced vector objects (geological contacts, faults) that can be analyzed and cross-referenced with other GIS layers."
    },
    {
      "uid": "en-17-060",
      "q": "Georeferencing a scanned map in GIS software consists of:",
      "opts": [
        "Modifying the native radiometric resolution of the scanned image before its integration",
        "Automatically applying a standard atmospheric correction to the scanned image",
        "Reclassifying all the colors of the image according to a standardized color palette",
        "Assigning it a coordinate system by aligning it to known control points"
      ],
      "c": 3,
      "e": "Georeferencing associates image pixels with known ground coordinates via control points, allowing its integration into a GIS coordinate system."
    }
  ],
  "3": [
    {
      "uid": "en-17-061",
      "q": "The Structure-from-Motion (SfM) technique, used to process drone photographs, makes it possible to reconstruct a 3D point cloud by:",
      "opts": [
        "Directly measuring the round-trip travel time of a laser beam reflected off the surface",
        "Combining two radar images acquired on different dates over the same area",
        "Matching corresponding points between overlapping photographs, to jointly reconstruct the scene and camera positions",
        "Applying a standard atmospheric correction to the optical images before their final assembly"
      ],
      "c": 2,
      "e": "SfM (e.g., Agisoft Metashape, Pix4D software) detects and matches feature points between images to simultaneously solve for the 3D geometry of the scene and the camera parameters."
    },
    {
      "uid": "en-17-062",
      "q": "Filtering a LiDAR point cloud to separate \"ground\" points from \"vegetation/building\" points typically relies on:",
      "opts": [
        "Local geometry algorithms (e.g., progressive TIN) identifying a continuous ground surface",
        "The precise wavelength of the laser beam used during airborne acquisition",
        "The point density per square meter recorded during the flyover alone",
        "The standard atmospheric correction applied to the laser return signal"
      ],
      "c": 0,
      "e": "Algorithms such as progressive TIN densification or morphological filters iteratively identify the points forming a plausible continuous ground surface, separated from elevated objects (buildings, canopy)."
    },
    {
      "uid": "en-17-063",
      "q": "Speckle, a characteristic noise of SAR radar images, is usually reduced by:",
      "opts": [
        "A simple standard atmospheric correction applied directly to the raw radar image",
        "Systematically increasing the carrier frequency of the radar sensor used",
        "Simply resampling the image to a higher radiometric resolution",
        "Applying adaptive filters (e.g., Lee, Frost) that exploit the local statistics of the signal"
      ],
      "c": 3,
      "e": "Speckle results from coherent interference between elementary scatterers within a radar pixel; adaptive filters (Lee, Frost, Gamma-MAP) exploiting local statistics reduce this multiplicative noise, involving a trade-off between resolution and smoothing."
    },
    {
      "uid": "en-17-064",
      "q": "Linear spectral unmixing in hyperspectral remote sensing assumes that:",
      "opts": [
        "Each pixel of the image can only contain a single type of pure material",
        "The spectrum of each pixel is a linear combination of a few pure spectra (endmembers) that it contains",
        "The radar signal entirely replaces the spectral information of the optical image in the calculation",
        "Endmembers must necessarily be measured in the laboratory before any image processing"
      ],
      "c": 1,
      "e": "The linear mixing model estimates the areal fractions of pure materials (endmembers) composing each \"mixed\" pixel, useful for mapping minerals at sub-pixel proportions."
    },
    {
      "uid": "en-17-065",
      "q": "Object-based image analysis (OBIA), compared to pixel-by-pixel classification, offers the advantage of:",
      "opts": [
        "Being limited exclusively to satellite images with very low spatial resolution",
        "Systematically ignoring the texture information present in the processed image",
        "Segmenting the image into homogeneous objects before classification, exploiting shape, texture, and context",
        "Necessarily requiring SAR radar data in addition to optical data"
      ],
      "c": 2,
      "e": "OBIA first groups pixels into objects (segmentation), then classifies these objects based on spectral, textural, geometric, and contextual criteria, reducing the \"salt and pepper\" effect of pixel-by-pixel classification on very high resolution images."
    },
    {
      "uid": "en-17-066",
      "q": "For landslide susceptibility mapping from a DEM, the commonly used derived geomorphometric parameters include:",
      "opts": [
        "Slope, terrain curvature, and the topographic wetness index (TWI)",
        "Only the radiometric resolution of the sensor that acquired the associated optical data",
        "Only the absolute elevation of the terrain, without any other derived parameter",
        "The temporal resolution of the satellite images available over the area"
      ],
      "c": 0,
      "e": "Slope, curvature (profile and planform), and TWI, derived from the DEM, are classic predictors of landslide susceptibility, often combined with lithology and land cover in statistical models."
    },
    {
      "uid": "en-17-067",
      "q": "The radar backscatter of bare soil is strongly influenced by its dielectric constant, which makes it possible to estimate:",
      "opts": [
        "Soil grain-size texture directly and uniquely, with no other possible estimate",
        "The soil surface temperature recorded precisely at the time of acquisition",
        "The precise mineralogical composition of the clay minerals present in the soil",
        "Volumetric soil moisture, since water raises the dielectric constant sharply"
      ],
      "c": 3,
      "e": "Liquid water has a high dielectric constant (~80) compared to dry minerals (~3-5); radar backscatter therefore increases with soil moisture, a principle exploited by SAR-derived soil moisture algorithms (e.g., Sentinel-1)."
    },
    {
      "uid": "en-17-068",
      "q": "The quality of an image's georeferencing, performed using ground control points (GCPs), is quantified by:",
      "opts": [
        "The total number of spectral bands available in the processed image",
        "The root mean square error (RMSE) between the predicted and actual positions of the GCPs",
        "The radiometric resolution of the sensor used during acquisition",
        "The revisit frequency of the satellite over the study area"
      ],
      "c": 1,
      "e": "The RMSE calculated on the GCP residuals after geometric transformation quantifies the registration accuracy; an RMSE of less than one pixel is generally targeted for high-quality georeferencing."
    },
    {
      "uid": "en-17-069",
      "q": "The integration of remote sensing data into an implicit 3D geological model mainly consists of:",
      "opts": [
        "Providing surface constraints (mapped contacts, faults) to guide the implicit interpolation of subsurface surfaces",
        "Entirely replacing available borehole data to constrain the model's geometry",
        "Being limited solely to gravimetric data, excluding any optical or LiDAR data",
        "Only dressing the visual appearance of the final 3D model, with no role in the interpolation calculation"
      ],
      "c": 0,
      "e": "Surface traces of contacts and faults (photo-interpretation, DEM) provide valuable geometric constraints for constraining the implicit interpolation of geological surfaces at depth (software such as Leapfrog, GeoModeller)."
    },
    {
      "uid": "en-17-070",
      "q": "Compared to conventional airborne LiDAR, drone-mounted (UAV) LiDAR generally offers:",
      "opts": [
        "Much greater spatial coverage per flight, at an equivalent cost",
        "Vegetation penetration that is strictly impossible, unlike airborne LiDAR",
        "An elevation resolution systematically lower than that of airborne LiDAR",
        "A higher ground point density and increased flexibility, but more limited coverage per flight"
      ],
      "c": 3,
      "e": "Drone LiDAR flies lower and more slowly, which increases point density (several hundred to several thousand points/m²) and allows for greater flexibility, at the cost of reduced areal coverage per mission compared to a conventional airborne survey."
    }
  ],
  "4": [
    {
      "uid": "en-17-071",
      "q": "The SBAS (Small Baseline Subset) method in multi-temporal InSAR differs from the classic PSInSAR approach in that it:",
      "opts": [
        "Requires exclusively stable metallic point targets throughout the entire observation period studied",
        "Exploits subsets of interferograms with small baselines, suited to areas of partial coherence",
        "Is systematically limited to a single pair of SAR images acquired on two dates",
        "Entirely replaces interferometric phase analysis with an analysis of the backscattered amplitude"
      ],
      "c": 1,
      "e": "SBAS combines interferograms with small baselines (spatial and temporal) to limit decorrelation, making it possible to monitor deformation over distributed surfaces and not only point scatterers as in classic PSInSAR."
    },
    {
      "uid": "en-17-072",
      "q": "The N-FINDR and Pixel Purity Index (PPI) algorithms, used in hyperspectral processing, aim to:",
      "opts": [
        "Automatically correct residual atmospheric effects across all spectral bands",
        "Precisely calculate the optimal radiometric resolution of the hyperspectral sensor used",
        "Reclassify all spectral bands in order of increasing wavelength",
        "Identify the \"purest\" pixels in the image, representing the endmember spectra"
      ],
      "c": 3,
      "e": "N-FINDR searches for the maximum-volume simplex in spectral space (its vertices corresponding to the endmembers), while PPI projects the spectra onto random vectors to identify extreme pixels, which are candidate endmembers."
    },
    {
      "uid": "en-17-073",
      "q": "Compared to classic convolutional neural networks (CNNs), Transformer-type architectures (e.g., Vision Transformer) applied to the semantic segmentation of satellite images offer the advantage of:",
      "opts": [
        "Capturing long-range spatial dependencies via self-attention, complementing local filters",
        "Being necessarily limited to grayscale images, with no multispectral processing possible",
        "Requiring no annotated training data at all to be used, unlike CNNs generally",
        "Working only on SAR radar time series, and never on any optical imagery"
      ],
      "c": 0,
      "e": "The self-attention mechanism of Transformers relates each portion of the image to the entire global context, unlike the local receptive field of convolutions, which improves the segmentation of extended structures."
    },
    {
      "uid": "en-17-074",
      "q": "Unlike a discrete-return (multi-echo) LiDAR, a full-waveform LiDAR system records:",
      "opts": [
        "Only the very first laser echo received, with no information on subsequent echoes",
        "Exclusively supplementary radar data recorded in addition to the emitted laser signal",
        "The entire backscattered signal continuously, to characterize the complete vertical structure of the target",
        "A single average distance measurement integrated over the entire ground footprint of the beam"
      ],
      "c": 2,
      "e": "Full-waveform LiDAR samples the backscattered intensity continuously (often at the nanosecond scale), instead of detecting only a few discrete echoes, providing a finer description of vertical structure (canopy layers, complex understory)."
    },
    {
      "uid": "en-17-075",
      "q": "SAR tomography (TomoSAR) exploits multiple acquisitions with different baselines to:",
      "opts": [
        "Measure only the horizontal surface displacement velocity of a glacier",
        "Reconstruct the vertical distribution of scatterers within a radar resolution cell",
        "Entirely replace the need for multispectral optical data over the same area",
        "Directly calculate the ground surface temperature from the radar phase"
      ],
      "c": 1,
      "e": "By combining multiple baselines, SAR tomography reconstructs a 3D reflectivity profile within a resolution cell, useful for example for estimating the vertical structure of the forest canopy."
    },
    {
      "uid": "en-17-076",
      "q": "Topographic correction (or illumination correction), applied to optical images acquired over rugged terrain, aims to:",
      "opts": [
        "Entirely replace the standard atmospheric correction applied over this rugged terrain",
        "Correct only the georeferencing errors directly related to local relief",
        "Artificially improve the native radiometric resolution of the sensor used on site",
        "Remove the variations in apparent reflectance related to solar illumination depending on slope orientation"
      ],
      "c": 3,
      "e": "On rugged terrain, two slopes of the same nature but with different orientations receive different solar illumination (topographic shading effect); models (e.g., C-correction, Minnaert) normalize this effect using a DEM to homogenize apparent reflectance between slopes."
    },
    {
      "uid": "en-17-077",
      "q": "In machine learning models applied to predictive geological mapping, uncertainty quantification (e.g., via probabilistic random forests or Bayesian approaches) mainly serves to:",
      "opts": [
        "Provide, in addition to the predicted class, a confidence measure guiding field validation",
        "Artificially improve the spatial resolution of the geological maps produced by the model",
        "Entirely replace the need for training data collected in the field",
        "Systematically reduce the overall error rate of the final model to zero"
      ],
      "c": 0,
      "e": "Uncertainty estimation (class probabilities, confidence intervals) makes it possible to distinguish well-constrained areas from ambiguous ones, directing field verification campaigns toward the least reliable sectors."
    },
    {
      "uid": "en-17-078",
      "q": "Digital soil mapping uses auxiliary variables derived from remote sensing and the DEM (spectral indices, slope, curvature) to:",
      "opts": [
        "Entirely replace laboratory analyses of soil samples collected in the field",
        "Exclusively map the depth of the bedrock underlying the soils",
        "Spatially predict soil properties (texture, organic matter) via statistical models calibrated with field data",
        "Directly measure, without any field calibration, the exact chemical composition of the soils"
      ],
      "c": 2,
      "e": "Digital soil mapping (SCORPAN approach) combines environmental covariates (remote sensing, DEM, climate) and field observation points in predictive models (kriging with external drift, random forest) to spatially map soil properties."
    },
    {
      "uid": "en-17-079",
      "q": "Monitoring permafrost degradation using multi-sensor remote sensing typically combines:",
      "opts": [
        "InSAR for ground subsidence, multi-temporal optical imagery for vegetation, and DEMs for morphology",
        "Only point measurements of air temperature recorded by ground weather stations",
        "Exclusively deep ice cores collected manually in situ in the field",
        "Only historical black-and-white aerial photography, with no recent data"
      ],
      "c": 0,
      "e": "Monitoring combines InSAR (subsidence linked to ground ice melt), optical time series (vegetation changes, thermokarst, thermokarst lakes), and multi-date DEMs (evolution of surface morphology)."
    },
    {
      "uid": "en-17-080",
      "q": "The Yamaguchi four-component polarimetric decomposition, which extends the Freeman-Durden decomposition, adds an additional scattering mechanism corresponding to:",
      "opts": [
        "Thermal emission directly radiated by heated artificial surfaces",
        "The pure specular reflection characteristic of perfectly calm water bodies",
        "Atmospheric absorption of the radar signal caused by water vapor",
        "Helix scattering, characteristic of urban areas with asymmetric reflection"
      ],
      "c": 3,
      "e": "Yamaguchi adds the \"helix\" component to the three Freeman-Durden mechanisms (surface, double-bounce, volume) to better model areas where azimuthal reflection symmetry does not hold, such as dense urban environments."
    }
  ]
};
