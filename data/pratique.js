// Par thème et par langue : objectif, matériel, méthode, exemple, limite.
const PRACTICAL_GUIDES = [
  {
    fr: ["Distinguer quartz et calcite", "Loupe ×10, pointe en acier de dureté connue et plaquette de verre.", "Chercher des plans de clivage à la loupe. Sur une zone fraîche, comparer la dureté au verre puis essuyer la trace.", "Une rayure persistante sur le verre et une cassure en coquille orientent vers le quartz. Trois clivages obliques suggèrent la calcite.", "Un dépôt de poudre peut imiter une rayure. Vérifier le sillon à la loupe."],
    en: ["Tell quartz from calcite", "10× lens, steel point of known hardness and glass plate.", "Look for cleavage planes. Test a fresh surface against glass and wipe the mark.", "A persistent scratch and shell-like fracture suggest quartz. Three oblique cleavages suggest calcite.", "Powder can look like a scratch. Check for a groove with the lens."]
  },
  {
    fr: ["Reconnaître deux générations de cristaux", "Lame mince de roche volcanique et microscope polarisant à platine tournante.", "En lumière polarisée non analysée, repérer les contours. Croiser les polariseurs et tourner la platine pour observer les extinctions.", "De grands feldspaths maclés dans une pâte à petits cristaux définissent une texture porphyrique, compatible avec plusieurs étapes de cristallisation.", "Une coupe excentrée réduit la taille apparente. Comparer plusieurs champs avant de conclure."],
    en: ["Recognize two crystal populations", "Volcanic thin section and polarizing microscope with a rotating stage.", "Trace outlines in plane-polarized light. Cross the polarizers and rotate the stage to observe extinction.", "Large twinned feldspars in a fine groundmass define a porphyritic texture consistent with multiple crystallization stages.", "Off-centre sections look smaller. Compare several fields."]
  },
  {
    fr: ["Évaluer le potentiel d’une roche mère", "Analyseur de carbone organique et appareil de pyrolyse Rock-Eval.", "Comparer le carbone organique total (COT) et les hydrocarbures libérés par pyrolyse (S2) sur des échantillons de même profondeur.", "Pour S2 = 6 mg/g de roche et COT = 2 %, l’indice d’hydrogène vaut 100 × 6 / 2 = 300 mg d’hydrocarbures par gramme de COT.", "La maturation peut réduire S2. Confronter l’indice à la température du pic S2 et à la pétrographie organique."],
    en: ["Assess source-rock potential", "Organic carbon analyzer and Rock-Eval pyrolysis instrument.", "Compare total organic carbon (TOC) and pyrolysis yield (S2) at matching depths.", "For S2 of 6 mg/g rock and 2% TOC, hydrogen index is 100 × 6 / 2 = 300 mg hydrocarbons per gram of TOC.", "Maturation can lower S2. Check peak S2 temperature and organic petrography."]
  },
  {
    fr: ["Suivre la productivité d’un puits", "Manomètre de fond, débitmètre et enregistreur synchronisé.", "Comparer la pression moyenne du réservoir à la pression de fond en débit stabilisé, au même niveau de référence.", "À 60 m³/j pour une différence de 15 bar, l’indice de productivité vaut 4 m³/j/bar.", "Un écoulement multiphasique peut rendre la relation non linéaire. Éviter d’extrapoler un seul point."],
    en: ["Track well productivity", "Downhole pressure gauge, flow meter and synchronized logger.", "Compare average reservoir pressure with stabilized flowing bottomhole pressure at the same datum.", "At 60 m³/day for a 15 bar drawdown, productivity is 4 m³/day/bar.", "Multiphase flow can make the relationship nonlinear. Avoid extrapolating one point."]
  },
  {
    fr: ["Corréler deux coupes", "Mètre ruban, boussole-clinomètre, carnet et sachets numérotés.", "Mesurer perpendiculairement aux bancs, décrire les contacts et reporter les fossiles sur deux colonnes à la même échelle.", "Un niveau de cendres de signature identique peut servir de repère même si les bancs voisins changent d’épaisseur.", "Deux bancs de même couleur peuvent avoir des âges différents. Vérifier la signature des cendres et rechercher un remaniement."],
    en: ["Correlate two sections", "Tape, compass-clinometer, notebook and numbered bags.", "Measure normal to bedding, describe contacts and plot fossils on two logs at the same scale.", "An ash bed with a matching fingerprint can tie the sections even if adjacent beds change thickness.", "Matching colours may span different ages. Check ash composition and signs of reworking."]
  },
  {
    fr: ["Calculer un gradient hydraulique", "Sonde piézométrique, repères nivelés et plan des puits.", "Sur deux puits du même aquifère, soustraire la profondeur de l’eau à la cote du repère. Relever les niveaux à la même date.", "Des charges de 102 et 100 m sur 400 m donnent un gradient de 0,005 le long du profil.", "Deux puits donnent une composante du gradient. Ajouter un troisième point hors du profil pour estimer sa direction en plan."],
    en: ["Calculate hydraulic gradient", "Water-level tape, surveyed reference points and well map.", "For two wells in one aquifer, subtract depth to water from reference elevation. Measure on the same date.", "Heads of 102 and 100 m over 400 m give a gradient of 0.005 along the profile.", "Two wells give one component. Add a third point off the line to estimate direction in plan."]
  },
  {
    fr: ["Comparer des assemblages fossiles", "Loupe binoculaire, tamis, plateau quadrillé et collection de référence.", "Comparer la même fraction granulométrique de deux prélèvements. Identifier et compter selon la même règle dans chaque case.", "30 foraminifères d’un taxon sur 150 représentent 20 % de l’assemblage compté.", "La dissolution élimine certaines coquilles. Examiner leur état avant d’attribuer l’écart à un changement de milieu."],
    en: ["Compare fossil assemblages", "Stereo microscope, sieves, gridded tray and reference collection.", "Use the same size fraction for both samples. Identify and count with the same rule in each grid cell.", "30 specimens of one foraminiferal taxon out of 150 represent 20% of the count.", "Dissolution removes some shells. Check preservation before inferring environmental change."]
  },
  {
    fr: ["Comparer stockage et circulation des fluides", "Carotte cylindrique, pied à coulisse, porosimètre à hélium et perméamètre.", "Comparer le volume accessible au gaz au volume extérieur. Mesurer séparément le débit sous un gradient de pression connu.", "12 cm³ de pores accessibles dans 60 cm³ de roche donnent 20 % de porosité accessible. Des seuils étroits peuvent pourtant freiner le débit.", "Comparer des éprouvettes de même orientation et sous une contrainte de confinement comparable."],
    en: ["Compare storage and fluid flow", "Core plug, calipers, helium porosimeter and permeameter.", "Compare gas-accessible pore volume with bulk volume. Measure flow separately under a known pressure gradient.", "12 cm³ accessible pores in 60 cm³ rock gives 20% accessible porosity. Narrow throats may still restrict flow.", "Compare plugs with matching orientation and similar confining stress."]
  },
  {
    fr: ["Estimer une vitesse sismique", "Géophones, sismographe multivoie et relevé des distances à la source.", "Pointer les premières arrivées, tracer le temps en fonction de la distance et isoler une branche rectiligne.", "Sur une même branche, 30 m supplémentaires en 0,015 s donnent 2 000 m/s de vitesse apparente.", "Un pendage peut modifier la pente. Comparer les profils obtenus dans les deux sens."],
    en: ["Estimate seismic velocity", "Geophones, multichannel seismograph and surveyed source offsets.", "Pick first arrivals, plot time against distance and isolate a straight segment.", "On one branch, 30 extra metres in 0.015 s gives an apparent velocity of 2,000 m/s.", "Dip can change the slope. Compare forward and reverse profiles."]
  },
  {
    fr: ["Mesurer la convergence d’une galerie", "Station totale, prismes de suivi et repères stables contrôlés.", "Comparer la distance entre deux cibles fixées sur les parois opposées à plusieurs dates, depuis une station autorisée.", "Une portée qui passe de 5,000 à 4,994 m indique 6 mm de fermeture apparente.", "Contrôler la stabilité des cibles et l’incertitude instrumentale. Les seuils d’alerte dépendent du site."],
    en: ["Measure tunnel convergence", "Total station, monitoring prisms and verified stable benchmarks.", "From an authorized station, compare distances between opposite wall targets over time.", "A span decreasing from 5.000 to 4.994 m indicates 6 mm apparent closure.", "Check target stability and instrument uncertainty. Alert thresholds are site-specific."]
  },
  {
    fr: ["Relever l’orientation d’un banc", "Boussole-clinomètre, plaquette plane et canevas stéréographique.", "Poser la plaquette sur le banc. Mesurer l’azimut de la plus grande pente descendante puis son inclinaison.", "En convention direction de pendage / angle, 120°/35° décrit un plan qui plonge de 35° vers l’est-sud-est.", "Préciser le nord de référence et éloigner les objets métalliques. La direction du banc est perpendiculaire au pendage."],
    en: ["Measure bedding orientation", "Compass-clinometer, flat board and stereonet.", "Place the board against bedding. Measure the azimuth of steepest descent, then its inclination.", "In dip direction / dip notation, 120°/35° means a plane dipping 35° east-southeast.", "Specify the north reference and keep metal away. Strike is perpendicular to dip direction."]
  },
  {
    fr: ["Décrire un sable par tamisage", "Colonne de tamis, fond collecteur, balance et tamiseuse.", "Peser le sable sec, puis chaque fraction retenue. Comparer la somme des masses à la masse initiale.", "Sur 200 g, 70 g passent à 0,5 mm et restent sur 0,25 mm. Cette classe représente 35 % de la masse.", "Des agrégats humides faussent le classement vers les gros grains. Vérifier la dispersion et les pertes."],
    en: ["Describe sand by sieving", "Sieve stack, collecting pan, balance and sieve shaker.", "Weigh dry sand and each retained fraction. Compare their total with starting mass.", "Of 200 g, 70 g pass 0.5 mm and remain on 0.25 mm. This class accounts for 35% by mass.", "Moist aggregates bias results toward coarse sizes. Check dispersion and losses."]
  },
  {
    fr: ["Contrôler une anomalie métallique", "Analyseur de fluorescence X portable, étalon certifié et échantillons témoins.", "Comparer les résultats obtenus par un opérateur habilité sur des surfaces représentatives, puis vérifier un étalon de matrice proche.", "Une teneur de 2 500 mg/kg de cuivre correspond à 0,25 % en masse. Confirmer l’anomalie par analyse en laboratoire.", "L’humidité et la taille des grains influencent le signal. Une mesure ponctuelle ne décrit pas tout le gisement."],
    en: ["Check a metal anomaly", "Portable X-ray fluorescence analyzer, certified standard and control samples.", "Compare readings collected by a trained operator on representative surfaces. Check a matrix-matched standard.", "2,500 mg/kg copper equals 0.25% by mass. Confirm the anomaly in a laboratory.", "Moisture and grain size affect the signal. One spot cannot represent a deposit."]
  },
  {
    fr: ["Estimer le tassement d’une argile", "Œdomètre, bague rigide, pierres poreuses et capteur de déplacement.", "Suivre la hauteur de l’éprouvette sous des paliers de charge verticale avec drainage et déformation latérale bloquée.", "Une réduction de 0,4 mm sur une hauteur initiale de 20 mm donne 2 % de déformation verticale.", "Le remaniement modifie la compressibilité. Pour passer au terrain, considérer l’épaisseur, le drainage et les contraintes initiales."],
    en: ["Estimate clay settlement", "Oedometer, rigid ring, porous stones and displacement sensor.", "Track specimen height during vertical load steps with drainage and lateral strain restrained.", "A 0.4 mm reduction from 20 mm initial height gives 2% vertical strain.", "Disturbance alters compressibility. Field estimates require layer thickness, drainage and initial stress."]
  },
  {
    fr: ["Mesurer la profondeur du fond marin", "Sondeur acoustique, profil de célérité du son, centrale de mouvement et GNSS.", "Chronométrer l’aller-retour de l’écho et corriger la position du capteur et les mouvements du navire.", "À la verticale, pour une célérité constante de 1 500 m/s et 0,08 s aller-retour, le fond est à 60 m sous le capteur.", "Pour obtenir une cote marine, tenir compte de l’immersion du capteur et du niveau d’eau rapporté au zéro choisi."],
    en: ["Measure seabed depth", "Echo sounder, sound-speed profile, motion sensor and GNSS.", "Time the echo round trip and correct for sensor position and vessel motion.", "For a vertical beam at constant 1,500 m/s and 0.08 s round trip, the bottom is 60 m below the sensor.", "Chart depths require transducer draft and water level relative to the chosen datum."]
  },
  {
    fr: ["Repérer une zone de glissement", "Tube inclinométrique, sonde biaxiale et piézomètre.", "Comparer les profils de déplacement à plusieurs dates depuis une base stable, puis rapprocher les mesures des niveaux d’eau.", "Une variation concentrée vers 8 m de profondeur lors de plusieurs campagnes suggère une zone de cisaillement.", "Vérifier la stabilité du pied du tube. Une corrélation avec les pluies ne permet pas de dater une rupture future."],
    en: ["Locate a sliding zone", "Inclinometer casing, biaxial probe and piezometer.", "Compare displacement profiles over time from a stable base and relate them to water levels.", "Repeated changes concentrated near 8 m depth suggest a shear zone.", "Check casing base stability. Correlation with rainfall cannot predict a failure date."]
  },
  {
    fr: ["Vérifier le pH d’une eau", "pH-mètre, électrode combinée, sonde de température et solutions tampons.", "Étalonner avec deux tampons encadrant la valeur attendue. Rincer entre les mesures et attendre la stabilisation.", "À pH 6, l’activité des ions hydrogène est dix fois celle d’une eau à pH 7.", "Les échanges de CO₂ avec l’air modifient le pH. Consigner la température et mesurer rapidement sur place."],
    en: ["Check water pH", "pH meter, combination electrode, temperature probe and buffers.", "Calibrate with two buffers bracketing the expected reading. Rinse between readings and wait for stability.", "At pH 6, hydrogen ion activity is ten times that at pH 7.", "Air exchange can alter dissolved CO₂ and pH. Record temperature and measure promptly on site."]
  },
  {
    fr: ["Cartographier la végétation", "Image multispectrale en réflectance de surface, masque de nuages et calculatrice raster de QGIS.", "Aligner les pixels rouge et proche infrarouge (PIR). Calculer (PIR − rouge) / (PIR + rouge) en excluant les dénominateurs nuls.", "Avec 0,50 en PIR et 0,10 en rouge, le NDVI vaut environ 0,67, compatible avec une végétation active.", "Comparer des saisons similaires. Ombres, sols nus et pixels mixtes modifient le résultat."],
    en: ["Map vegetation", "Multispectral surface reflectance image, cloud mask and QGIS raster calculator.", "Align red and near-infrared (NIR) pixels. Calculate (NIR − red) / (NIR + red), excluding zero denominators.", "NIR of 0.50 and red of 0.10 give NDVI around 0.67, consistent with active vegetation.", "Compare similar seasons. Shadows, bare soil and mixed pixels affect results."]
  },
  {
    fr: ["Interpréter une archive climatique", "Carotte marine, loupe binoculaire, spectromètre de masse isotopique et étalons.", "Sélectionner la même espèce de foraminifère à différentes profondeurs. Comparer le δ¹⁸O des coquilles sur une échelle d’âge commune.", "Une hausse du δ¹⁸O benthique peut traduire un refroidissement des eaux profondes ou une augmentation du volume de glace.", "Croiser le signal avec un indicateur thermique indépendant, comme le rapport Mg/Ca calibré, et contrôler la conservation des coquilles."],
    en: ["Interpret a climate archive", "Marine core, stereo microscope, isotope ratio mass spectrometer and standards.", "Pick the same foraminiferal species at different depths. Compare shell δ¹⁸O on a common age scale.", "Higher benthic δ¹⁸O may reflect colder deep water or increased ice volume.", "Use an independent temperature proxy such as calibrated Mg/Ca and check shell preservation."]
  },
  {
    fr: ["Comparer l’âge relatif de deux surfaces", "Images orbitales orthorectifiées, SIG et outil de mesure des diamètres.", "Délimiter des unités homogènes et compter les cratères au-dessus du même diamètre minimal par unité de surface.", "40 cratères sur 200 km² donnent 0,2 cratère/km². À conditions comparables, une densité plus élevée suggère une surface plus ancienne.", "Écarter les cratères secondaires et vérifier la résolution. Un âge absolu demande une chronologie calibrée pour cet astre."],
    en: ["Compare relative surface ages", "Orthorectified orbital images, GIS and diameter tool.", "Outline uniform units and count craters per area above the same minimum diameter.", "40 craters over 200 km² gives 0.2 craters/km². Under similar conditions a higher density suggests an older surface.", "Screen secondary craters and check resolution. Absolute ages need a chronology calibrated for that body."]
  },
  {
    fr: ["Documenter un affleurement à distance", "Carte hors ligne, récepteur GNSS, jumelles, appareil photo et carnet.", "Depuis un emplacement stable autorisé, noter la position de l’observateur, l’azimut de visée et les identifiants des photos. Relier panorama et détail.", "Si le front est inaccessible, distinguer sur la carte la station mesurée et le contact géologique interprété à distance.", "La précision du GNSS concerne la station. Signaler l’incertitude du contact et renoncer au relevé si l’accès est dangereux."],
    en: ["Document an outcrop remotely", "Offline map, GNSS receiver, binoculars, camera and notebook.", "From a stable permitted viewpoint record observer position, viewing azimuth and photo IDs. Link overview and detail images.", "For an inaccessible face, map the measured station separately from the remotely interpreted contact.", "GNSS accuracy applies to the station. Mark contact uncertainty and abandon the survey if access is unsafe."]
  },
  {
    fr: ["Relire une carte géologique ancienne", "Carte numérisée avec sa légende, carte actuelle et géoréférenceur de QGIS.", "Associer plusieurs repères durables répartis sur la carte, puis contrôler le recalage sur des points indépendants. Comparer les légendes d’époque.", "Si plusieurs limites se décalent ensemble près d’un bord, tester une déformation du papier avant de conclure à une nouvelle interprétation.", "Les noms des formations et les conventions de couleur changent. Vérifier la notice, la date et l’échelle de chaque édition."],
    en: ["Revisit a historical geological map", "Scanned map with legend, modern map and QGIS georeferencer.", "Match persistent landmarks across the sheet and check alignment at independent points. Compare original legends.", "If several boundaries shift together near an edge, check for paper distortion before inferring reinterpretation.", "Formation names and colour conventions change. Check notes, date and scale for each edition."]
  }
];

const EQUIPMENT_DETAILS = {
  1: {
    fr: [
      ["Choisir l’observation", "Une loupe révèle les grains d’une roche grenue. Une lame mince d’environ 30 µm au microscope polarisant permet de comparer relief, clivages, macles et propriétés optiques des minéraux."],
      ["Passer de LPNA à LPA", "En lumière polarisée non analysée (LPNA), observer couleur, relief et pléochroïsme. Avec l’analyseur croisé (LPA), examiner les teintes d’interférence et l’extinction pendant la rotation de la platine."],
      ["Lire les indices", "Un grain incolore, à faible relief, sans clivage et présentant une extinction parfois ondulante est compatible avec du quartz. Des bandes alternant clair et sombre en LPA suggèrent des macles polysynthétiques de plagioclase."],
      ["Éviter une confusion", "La teinte d’interférence dépend de l’épaisseur, de l’orientation et de la biréfringence. Observer plusieurs grains et plusieurs critères avant d’attribuer un nom."]
    ],
    en: [
      ["Choose the observation", "A hand lens reveals grains in coarse-grained rock. A roughly 30 µm thin section under a polarizing microscope allows comparison of relief, cleavage, twinning and optical properties."],
      ["Switch between PPL and XPL", "In plane-polarized light (PPL), examine colour, relief and pleochroism. Under crossed polars (XPL), examine interference colours and extinction while rotating the stage."],
      ["Read the clues", "A colourless grain with low relief, no cleavage and sometimes undulose extinction is consistent with quartz. Alternating bright and dark bands in XPL suggest polysynthetic plagioclase twins."],
      ["Avoid a common confusion", "Interference colour depends on thickness, orientation and birefringence. Observe multiple grains and criteria before assigning a name."]
    ]
  },
  5: {
    fr: [
      ["Choisir l’instrument", "Une sonde électrique à ruban mesure ponctuellement la profondeur de l’eau sous un repère. Un capteur de pression enregistre les variations dans le temps. Un nivellement ou un levé GNSS adapté rattache les repères à un même référentiel altimétrique."],
      ["Transformer la lecture", "Si le repère est à 108,40 m et l’eau à 6,25 m sous ce repère, la charge est 102,15 m. Noter le repère utilisé, la date et l’état du pompage."],
      ["Contrôler un enregistreur", "Vérifier la profondeur d’installation et comparer le résultat avec une mesure manuelle. Pour un capteur absolu, corriger la pression atmosphérique. Convertir la pression en hauteur avec une densité d’eau adaptée."],
      ["Interpréter l’incertitude", "Avec une incertitude de ±2 cm sur chaque charge, l’erreur maximale sur leur différence est ±4 cm. Sur 400 m, cela représente ±0,0001 sur le gradient, en négligeant l’erreur de distance."]
    ],
    en: [
      ["Choose the instrument", "An electric water-level tape measures depth below a reference point at a particular time. A pressure logger records changes over time. Levelling or a suitable GNSS survey ties reference points to one elevation datum."],
      ["Convert the reading", "If the reference elevation is 108.40 m and water is 6.25 m below it, hydraulic head is 102.15 m. Record the reference point, time and pumping conditions."],
      ["Check a logger", "Verify installation depth and compare against a manual measurement. Correct an absolute pressure sensor for atmospheric pressure. Convert pressure to water height using appropriate density."],
      ["Interpret uncertainty", "With ±2 cm uncertainty in each head, the maximum difference error is ±4 cm. Over 400 m this contributes ±0.0001 to gradient, neglecting distance error."]
    ]
  },
  13: {
    fr: [
      ["Choisir l’essai", "L’œdomètre mesure la compressibilité et la consolidation sous chargement vertical avec déformation latérale bloquée. Un essai triaxial examine la résistance au cisaillement avec des conditions de drainage définies."],
      ["Préparer la lecture", "Mesurer la hauteur initiale et consigner les charges, déplacements et durées. Une éprouvette de 20 mm qui perd 0,4 mm présente 2 % de déformation verticale. Vérifier la déformation propre de l’appareil."],
      ["Lire une courbe temporelle", "À chaque palier, tracer le déplacement en fonction du temps. Avec une méthode d’interprétation appropriée, le temps caractéristique renseigne sur la vitesse de consolidation et le coefficient cv."],
      ["Passer au terrain", "À titre illustratif, 2 % de déformation uniforme sur 3 m donnent 6 cm de tassement. Ce transfert suppose des conditions de contraintes comparables. L’hétérogénéité, l’historique des charges et les chemins de drainage doivent être évalués."]
    ],
    en: [
      ["Choose the test", "An oedometer measures compressibility and consolidation under vertical loading with lateral strain restrained. A triaxial test examines shear strength under specified drainage conditions."],
      ["Prepare the reading", "Measure initial height and record loads, displacements and durations. A 20 mm specimen losing 0.4 mm has 2% vertical strain. Check apparatus deformation."],
      ["Read a time curve", "At each load step, plot displacement against time. With an appropriate interpretation method, characteristic time informs consolidation rate and coefficient cv."],
      ["Scale to the field", "For illustration, uniform 2% strain over 3 m gives 6 cm settlement. This transfer assumes comparable stress conditions. Heterogeneity, loading history and drainage paths require assessment."]
    ]
  },
  "8": {
    "fr": [
      [
        "Choisir la méthode",
        "Une ligne de géophones enregistre les vibrations du sol pour la réfraction sismique. Une tomographie électrique utilise des électrodes et un résistivimètre pour examiner les contrastes de résistivité. Choisir selon la propriété recherchée et les conditions du terrain."
      ],
      [
        "Vérifier l’acquisition",
        "Pour la sismique, vérifier le couplage des géophones, les distances et la synchronisation du déclenchement. Répéter des tirs et comparer les profils dans les deux sens pour évaluer la qualité des premières arrivées."
      ],
      [
        "Lire une pente",
        "Sur une branche rectiligne du graphe temps-distance, 0,020 s pour 40 m supplémentaires donnent une vitesse apparente de 2 000 m/s. Le calcul utilise une différence entre deux points de la même branche."
      ],
      [
        "Contrôler l’interprétation",
        "Un changement de vitesse peut traduire la lithologie, la fracturation ou la saturation. Confronter les modèles aux observations géologiques et aux sondages disponibles. Une couche lente sous une couche rapide peut être mal détectée en réfraction."
      ]
    ],
    "en": [
      [
        "Choose a method",
        "A geophone array records ground vibrations for seismic refraction. Electrical tomography uses electrodes and a resistivity meter to investigate resistivity contrasts. Choose according to the target property and ground conditions."
      ],
      [
        "Check acquisition",
        "For seismic work, check geophone coupling, distances and trigger timing. Repeat shots and compare forward and reverse profiles to assess first-arrival quality."
      ],
      [
        "Read a slope",
        "On a straight time-distance branch, an extra 40 m over 0.020 s gives an apparent velocity of 2,000 m/s. Use differences between two points on the same branch."
      ],
      [
        "Check interpretation",
        "Velocity changes can reflect lithology, fractures or saturation. Compare models against geological observations and available boreholes. Refraction may poorly detect a low-velocity layer below a faster one."
      ]
    ]
  },
  "16": {
    "fr": [
      [
        "Choisir la mesure",
        "Un pH-mètre mesure une activité ionique via une électrode étalonnée. Un conductimètre mesure la capacité de l’eau à conduire le courant. Pour quantifier des éléments traces, le laboratoire peut employer une ICP-MS avec une préparation adaptée."
      ],
      [
        "Préparer les contrôles",
        "Étalonner le pH-mètre avec des tampons encadrant la valeur attendue et vérifier la stabilité. Pour les analyses chimiques, inclure des blancs, des duplicatas et un matériau de référence adapté à la matrice."
      ],
      [
        "Lire une dilution",
        "Si une solution diluée dix fois contient 12 µg/L de cuivre, la concentration dans la solution initiale est 120 µg/L, sous réserve d’une correction de blanc appropriée. Pour une roche, intégrer aussi la masse prélevée et le volume de mise en solution."
      ],
      [
        "Interpréter une faible teneur",
        "Une valeur sous la limite de quantification doit être signalée comme telle. Examiner les limites de détection et de quantification, les blancs et la récupération des étalons avant de comparer deux faibles concentrations."
      ]
    ],
    "en": [
      [
        "Choose the measurement",
        "A calibrated pH electrode responds to ion activity. A conductivity meter measures the ability of water to conduct current. For trace-element quantification, laboratories may use ICP-MS with suitable sample preparation."
      ],
      [
        "Prepare controls",
        "Calibrate the pH meter with bracketing buffers and check stability. For chemical analysis, include blanks, duplicates and a matrix-appropriate reference material."
      ],
      [
        "Read a dilution",
        "If a tenfold diluted solution contains 12 µg/L copper, the original solution contains 120 µg/L, subject to appropriate blank correction. For rock samples, also account for sample mass and final solution volume."
      ],
      [
        "Interpret low concentrations",
        "Flag results below the quantification limit accordingly. Review detection and quantification limits, blanks and standard recovery before comparing two low concentrations."
      ]
    ]
  },
  "17": {
    "fr": [
      [
        "Choisir le capteur",
        "Une image optique multispectrale compare la réflectance dans plusieurs bandes. Un radar mesure une réponse sensible à la géométrie, à la rugosité et à l’humidité. Le lidar mesure des distances pour reconstruire la géométrie des surfaces."
      ],
      [
        "Préparer les images",
        "Utiliser des données calibrées, appliquer les facteurs d’échelle du produit et vérifier le système de coordonnées. Aligner les bandes et masquer nuages et ombres avant de calculer des indices optiques."
      ],
      [
        "Lire un indice",
        "Avec une réflectance de 0,40 en proche infrarouge et de 0,20 en rouge, le NDVI vaut (0,40 − 0,20) / (0,40 + 0,20) = 0,33 environ. Vérifier les valeurs manquantes et les dénominateurs nuls."
      ],
      [
        "Contrôler une carte",
        "Évaluer une classification sur des points indépendants des données d’apprentissage. Examiner les erreurs par classe et les décalages de position. La taille du pixel renseigne sur l’échantillonnage spatial, tandis que la précision de la carte demande une validation."
      ]
    ],
    "en": [
      [
        "Choose a sensor",
        "Multispectral optical imagery compares reflectance across bands. Radar response depends on geometry, roughness and moisture. Lidar measures distances to reconstruct surface geometry."
      ],
      [
        "Prepare imagery",
        "Use calibrated data, apply product scale factors and verify the coordinate system. Align bands and mask clouds and shadows before calculating optical indices."
      ],
      [
        "Read an index",
        "With near-infrared reflectance of 0.40 and red reflectance of 0.20, NDVI is (0.40 − 0.20) / (0.40 + 0.20), approximately 0.33. Check missing values and zero denominators."
      ],
      [
        "Validate a map",
        "Evaluate classification with points independent of training data. Examine errors by class and positional offsets. Pixel size describes spatial sampling, while map accuracy requires validation."
      ]
    ]
  },
  "0": {
    "fr": [
      [
        "Choisir les tests",
        "Une loupe ×10 montre les faces, le clivage et les inclusions visibles. Des pointes de dureté et une plaquette de verre permettent des comparaisons de rayure. Une porcelaine non émaillée révèle le trait de certains minéraux."
      ],
      [
        "Lire une rayure",
        "Tester une surface fraîche, essuyer la poudre puis vérifier le sillon à la loupe. Un minéral qui raye la calcite mais est rayé par la fluorine a une dureté comprise entre 3 et 4 sur l’échelle de Mohs."
      ],
      [
        "Distinguer couleur et trait",
        "La couleur concerne l’échantillon massif. Le trait est la couleur de sa poudre. Une hématite noire ou grise peut ainsi donner un trait brun rouge. La porcelaine convient surtout aux minéraux plus tendres que la plaque."
      ],
      [
        "Confirmer au laboratoire",
        "La diffraction des rayons X permet d’identifier des phases cristallines. La préparation, les orientations préférentielles et les mélanges influencent le diffractogramme. Combiner les pics caractéristiques et la composition chimique plutôt qu’un seul pic."
      ]
    ],
    "en": [
      [
        "Choose tests",
        "A 10× lens reveals faces, cleavage and visible inclusions. Hardness picks and a glass plate support scratch comparisons. Unglazed porcelain reveals the streak of some minerals."
      ],
      [
        "Read a scratch",
        "Test a fresh surface, wipe off powder and check the groove with a lens. A mineral scratching calcite but scratched by fluorite has Mohs hardness between 3 and 4."
      ],
      [
        "Distinguish colour and streak",
        "Colour describes the bulk specimen. Streak is the colour of its powder. Black or grey hematite can leave a reddish-brown streak. Porcelain works mainly for minerals softer than the plate."
      ],
      [
        "Confirm in the laboratory",
        "X-ray diffraction identifies crystalline phases. Preparation, preferred orientation and mixtures affect the diffractogram. Combine characteristic peaks and chemical composition rather than relying on one peak."
      ]
    ]
  },
  "11": {
    "fr": [
      [
        "Choisir la granulométrie",
        "Le tamisage convient aux grains pouvant être séparés par des mailles. Pour les fractions fines, la sédimentation ou la diffraction laser apportent des distributions dépendant de leurs hypothèses physiques. Choisir selon la taille attendue et la question posée."
      ],
      [
        "Contrôler le tamisage",
        "Sécher et peser selon un protocole compatible avec le matériau. Peser chaque fraction retenue et le fond collecteur. Pour 200 g initiaux et 198 g retrouvés, la perte vaut 1 %. Rechercher sa cause avant de comparer des échantillons."
      ],
      [
        "Lire une distribution",
        "Si 30 % de la masse passe à 0,25 mm et 70 % passe à 0,50 mm, le diamètre médian se trouve entre ces deux mailles. Une estimation plus précise exige une interpolation explicitée ou davantage de mesures."
      ],
      [
        "Comparer les méthodes",
        "Un diamètre laser correspond à un diamètre équivalent issu d’un modèle optique. Un diamètre de sédimentation dépend de la vitesse de chute et des hypothèses de forme et de densité. Les résultats peuvent donc différer pour des particules argileuses en feuillets."
      ]
    ],
    "en": [
      [
        "Choose grain-size analysis",
        "Sieving suits grains separable by mesh openings. For fine fractions, settling methods or laser diffraction provide distributions based on their physical assumptions. Choose according to expected size and the investigation objective."
      ],
      [
        "Check sieving",
        "Dry and weigh using a material-appropriate protocol. Weigh each retained fraction and the collecting pan. Starting with 200 g and recovering 198 g gives 1% loss. Investigate before comparing samples."
      ],
      [
        "Read a distribution",
        "If 30% by mass passes 0.25 mm and 70% passes 0.50 mm, median diameter lies between those openings. A more precise estimate requires explicit interpolation or additional measurements."
      ],
      [
        "Compare methods",
        "Laser diameter is an equivalent diameter derived from an optical model. Settling diameter depends on fall velocity and assumptions about shape and density. Results can therefore differ for platy clay particles."
      ]
    ]
  },
  "12": {
    "fr": [
      [
        "Choisir une analyse",
        "Une XRF portable fournit rapidement des teneurs élémentaires sur le terrain. Une analyse en laboratoire après préparation représentative permet de contrôler les résultats. Le choix dépend des éléments ciblés, de la matrice et des limites de quantification."
      ],
      [
        "Préserver la représentativité",
        "Documenter l’emplacement, le volume prélevé et la méthode d’échantillonnage. Réduire et homogénéiser l’échantillon selon le protocole. Une mesure sur un cristal riche en métal peut dépasser fortement la teneur moyenne de la roche."
      ],
      [
        "Vérifier une teneur",
        "Une teneur de 0,8 % de cuivre représente 8 kg de cuivre contenu par tonne de roche. Avec une récupération métallurgique hypothétique de 85 %, cela donne 6,8 kg récupérés. Distinguer les hypothèses du calcul et les performances réellement mesurées."
      ],
      [
        "Contrôler la qualité",
        "Insérer des blancs pour suivre les contaminations, des matériaux de référence pour vérifier la justesse et des duplicatas pour apprécier la répétabilité. Examiner les résultats avant d’interpoler les teneurs dans un modèle de gisement."
      ]
    ],
    "en": [
      [
        "Choose an analysis",
        "Portable XRF rapidly measures elemental concentrations in the field. Laboratory analysis after representative preparation provides a check. Selection depends on target elements, matrix and quantification limits."
      ],
      [
        "Preserve representativeness",
        "Document location, sampled volume and sampling method. Reduce and homogenize material according to the protocol. A reading on a metal-rich crystal can greatly exceed average rock grade."
      ],
      [
        "Check a grade",
        "A copper grade of 0.8% represents 8 kg contained copper per tonne of rock. At a hypothetical metallurgical recovery of 85%, recovered copper is 6.8 kg. Distinguish calculation assumptions from measured performance."
      ],
      [
        "Check quality",
        "Insert blanks to monitor contamination, reference materials to check accuracy and duplicates to assess repeatability. Review these results before interpolating grades into a deposit model."
      ]
    ]
  },
  "10": {
    "fr": [
      [
        "Choisir le relevé",
        "Une boussole-clinomètre mesure l’orientation d’un plan ou d’une ligne. Une station totale, un scanner laser ou une acquisition photogrammétrique peuvent documenter une géométrie plus vaste, à condition de disposer de repères de contrôle."
      ],
      [
        "Noter une convention",
        "En notation direction de pendage / pendage, 120°/35° décrit une surface inclinée de 35° vers l’azimut 120°. Sa direction horizontale, ou direction du banc, est 030°–210°. Consigner le nord utilisé et la correction éventuelle de déclinaison."
      ],
      [
        "Contrôler la mesure",
        "Poser une plaquette sur une surface représentative et mesurer plusieurs fois. Éloigner le matériel métallique et comparer les lectures. Une différence locale peut traduire la rugosité, un pli ou une perturbation magnétique."
      ],
      [
        "Passer à l’interprétation",
        "Reporter les plans et les linéations sur un canevas stéréographique avec une convention de projection explicitée. Des stries donnent une direction de glissement. Le sens nécessite des indicateurs cinématiques complémentaires."
      ]
    ],
    "en": [
      [
        "Choose a survey",
        "A compass-clinometer measures plane or line orientation. A total station, laser scanner or photogrammetric survey can document larger geometries when suitable control points are available."
      ],
      [
        "Record a convention",
        "In dip direction / dip notation, 120°/35° describes a surface inclined 35° toward azimuth 120°. Its horizontal strike is 030°–210°. Record the north reference and any declination correction."
      ],
      [
        "Check the measurement",
        "Place a flat board against a representative surface and repeat readings. Keep metal away and compare results. Local differences may reflect roughness, folding or magnetic interference."
      ],
      [
        "Interpret the survey",
        "Plot planes and lineations on a stereonet using an explicit projection convention. Striations give a slip direction. Movement sense requires additional kinematic indicators."
      ]
    ]
  },
  "15": {
    "fr": [
      [
        "Choisir les capteurs",
        "Un extensomètre suit l’ouverture entre deux points. Une station totale ou un GNSS de suivi mesure des positions. Un inclinomètre localise des déplacements en profondeur. Associer les capteurs à un modèle géologique du mouvement."
      ],
      [
        "Calculer une vitesse moyenne",
        "Un repère passant de 12 à 18 mm de déplacement en trois jours présente une vitesse moyenne de 2 mm/j sur cet intervalle. Conserver les dates, les unités et le référentiel commun avant de comparer plusieurs séries."
      ],
      [
        "Contrôler une accélération apparente",
        "Vérifier la stabilité des repères, la précision, les changements d’instrument et la fréquence des acquisitions. Une vitesse calculée sur un intervalle court peut amplifier le bruit. Croiser les déplacements avec les pressions d’eau et les observations de terrain."
      ],
      [
        "Relier mesure et décision",
        "Les seuils d’alerte et les actions associées sont définis pour le site par les responsables compétents. Une interprétation prend en compte l’évolution, les mécanismes possibles et l’exposition des personnes et des infrastructures."
      ]
    ],
    "en": [
      [
        "Choose sensors",
        "An extensometer tracks separation between two points. Monitoring total stations or GNSS measure positions. Inclinometers locate displacement at depth. Match sensors to a geological model of movement."
      ],
      [
        "Calculate average velocity",
        "A marker moving from 12 to 18 mm displacement over three days has an average velocity of 2 mm/day for that interval. Keep dates, units and a common reference frame before comparing time series."
      ],
      [
        "Check apparent acceleration",
        "Verify reference stability, precision, instrument changes and acquisition frequency. Velocities calculated over short intervals can amplify noise. Compare displacement with water pressures and field observations."
      ],
      [
        "Link measurements to decisions",
        "Alert thresholds and associated actions are defined for the site by competent responsible personnel. Interpretation considers trends, possible mechanisms and exposure of people and infrastructure."
      ]
    ]
  },
  "20": {
    "fr": [
      [
        "Préparer la collecte",
        "Associer carte hors ligne, récepteur GNSS, carnet, appareil photo et matériel adapté aux observations prévues. Prévoir des identifiants uniques pour relier station, photographie, mesure et prélèvement autorisé."
      ],
      [
        "Lire une position",
        "Noter les coordonnées avec leur système de référence et le type de hauteur utilisé. Une hauteur GNSS ellipsoïdale demande un modèle de géoïde approprié pour être convertie en altitude orthométrique. Vérifier les unités et la qualité annoncée du positionnement."
      ],
      [
        "Documenter un échantillon",
        "Consigner la lithologie, le contexte, l’altération et l’orientation si elle intervient dans l’analyse. Photographier l’emplacement puis le détail avec une échelle dans le plan observé. Marquer l’orientation avant le prélèvement lorsque le protocole le demande."
      ],
      [
        "Contrôler au retour",
        "Vérifier la correspondance des étiquettes, du carnet et des photographies avant de préparer les analyses. Sauvegarder les données, conserver les fichiers originaux et signaler les positions interprétées à distance ainsi que leur incertitude."
      ]
    ],
    "en": [
      [
        "Prepare collection",
        "Combine an offline map, GNSS receiver, notebook, camera and equipment suited to planned observations. Use unique identifiers linking station, photograph, measurement and authorized sample."
      ],
      [
        "Read a position",
        "Record coordinates with their reference system and height type. A GNSS ellipsoidal height requires an appropriate geoid model for conversion to orthometric elevation. Check units and reported positioning quality."
      ],
      [
        "Document a sample",
        "Record lithology, context, alteration and orientation where relevant to analysis. Photograph the location and then detail with a scale in the observed plane. Mark orientation before sampling when required by the protocol."
      ],
      [
        "Check after fieldwork",
        "Verify labels against notes and photographs before analytical preparation. Back up data, keep original files and flag remotely interpreted locations and their uncertainty."
      ]
    ]
  },
  "14": {
    "fr": [
      [
        "Choisir les instruments",
        "Un sondeur multifaisceaux cartographie la bathymétrie. Une sonde CTD mesure conductivité, température et pression pour décrire la colonne d’eau. Un carottier prélève les sédiments du fond. Choisir selon la géométrie ou le matériau à étudier."
      ],
      [
        "Corriger une profondeur",
        "Pour une célérité constante de 1 500 m/s et un temps aller-retour vertical de 0,10 s, la distance sous le capteur est 75 m. La cote finale demande les corrections de niveau d’eau, d’immersion et de mouvement du navire."
      ],
      [
        "Vérifier la célérité",
        "La célérité varie avec température, salinité et pression. Un profil de célérité aide à corriger la réfraction des faisceaux obliques. Des recouvrements entre lignes permettent de repérer des décalages et de contrôler la cohérence du levé."
      ],
      [
        "Lire une carotte",
        "Consigner la profondeur récupérée, le taux de récupération et les perturbations. Décrire les contacts, structures et granulométries avant de sous-échantillonner. Une longueur récupérée inférieure à la pénétration peut traduire pertes ou déformation."
      ]
    ],
    "en": [
      [
        "Choose instruments",
        "A multibeam echo sounder maps bathymetry. A CTD measures conductivity, temperature and pressure to describe the water column. A corer samples seabed sediment. Choose according to the geometry or material of interest."
      ],
      [
        "Correct a depth",
        "At constant sound speed of 1,500 m/s and vertical two-way time of 0.10 s, the distance below the transducer is 75 m. Final elevations require corrections for water level, transducer draft and vessel motion."
      ],
      [
        "Check sound speed",
        "Sound speed varies with temperature, salinity and pressure. A sound-speed profile supports refraction correction for oblique beams. Overlapping survey lines help identify offsets and assess survey consistency."
      ],
      [
        "Read a core",
        "Record penetration, recovery and disturbance. Describe contacts, structures and grain sizes before subsampling. A recovered length shorter than penetration may reflect loss or deformation."
      ]
    ]
  },
  "18": {
    "fr": [
      [
        "Choisir une archive",
        "Une carotte marine, un spéléothème ou une carotte de glace enregistre des processus différents. Choisir les prélèvements selon la période, la résolution temporelle et la conservation des indicateurs recherchés."
      ],
      [
        "Mesurer un indicateur",
        "Un spectromètre de masse isotopique mesure des rapports comme ¹⁸O/¹⁶O. Le résultat δ¹⁸O s’exprime en ‰ par rapport à un étalon spécifié. Contrôler dérive instrumentale, répétabilité et préparation à l’aide de matériaux de référence."
      ],
      [
        "Construire la chronologie",
        "Relier les profondeurs à des repères datés et expliciter l’interpolation. Deux repères séparés de 100 cm et de 10 000 ans donnent une accumulation moyenne de 0,01 cm/an. Cette moyenne peut masquer des variations ou des hiatus."
      ],
      [
        "Interpréter plusieurs signaux",
        "Le δ¹⁸O des carbonates dépend notamment de la température et de la composition isotopique de l’eau. Croiser un indicateur thermique indépendant et les observations sédimentaires. Évaluer l’incertitude chronologique avant de comparer deux archives."
      ]
    ],
    "en": [
      [
        "Choose an archive",
        "Marine cores, speleothems and ice cores record different processes. Choose samples according to time interval, temporal resolution and preservation of the target proxies."
      ],
      [
        "Measure a proxy",
        "An isotope ratio mass spectrometer measures ratios such as ¹⁸O/¹⁶O. Report δ¹⁸O in ‰ relative to a specified standard. Check instrumental drift, repeatability and preparation with reference materials."
      ],
      [
        "Build chronology",
        "Tie depth to dated markers and specify interpolation. Markers separated by 100 cm and 10,000 years give mean accumulation of 0.01 cm/year. This average can mask variation or hiatuses."
      ],
      [
        "Combine signals",
        "Carbonate δ¹⁸O depends notably on temperature and water isotope composition. Combine an independent temperature proxy and sedimentary observations. Assess chronological uncertainty before comparing archives."
      ]
    ]
  },
  "19": {
    "fr": [
      [
        "Choisir les observations",
        "Les caméras orbitales décrivent les formes de surface. Un altimètre mesure le relief. Les spectromètres examinent les signatures spectrales et peuvent contraindre la composition. Les analyses d’un rover fournissent des mesures locales complémentaires."
      ],
      [
        "Mesurer une forme",
        "Sur une image orthorectifiée à 5 m par pixel, un diamètre de 40 pixels correspond à environ 200 m. Vérifier la projection, la résolution effective et la délimitation du bord avant de comparer des cratères."
      ],
      [
        "Lire un spectre",
        "Des absorptions infrarouges peuvent indiquer certaines familles de minéraux. Comparer les bandes à des références et tenir compte du mélange des matériaux, de la poussière, de l’éclairage et de la qualité du signal."
      ],
      [
        "Estimer un âge de surface",
        "Compter les cratères par unité de surface au-dessus d’un diamètre minimal commun. Examiner les cratères secondaires et les épisodes de resurfaçage. Une conversion en âge absolu nécessite une chronologie calibrée pour l’astre étudié."
      ]
    ],
    "en": [
      [
        "Choose observations",
        "Orbital cameras describe surface forms. Altimeters measure relief. Spectrometers examine spectral signatures and can constrain composition. Rover analyses provide complementary local measurements."
      ],
      [
        "Measure a feature",
        "On an orthorectified image with 5 m pixels, a 40-pixel diameter corresponds to about 200 m. Check projection, effective resolution and rim delineation before comparing craters."
      ],
      [
        "Read a spectrum",
        "Infrared absorption features can indicate mineral families. Compare bands with references and account for material mixing, dust, illumination and signal quality."
      ],
      [
        "Estimate surface age",
        "Count craters per area above a common minimum diameter. Examine secondary craters and resurfacing episodes. Converting to absolute age requires a chronology calibrated for the body being studied."
      ]
    ]
  },
  "4": {
    "fr": [
      [
        "Préparer un relevé de coupe",
        "Utiliser un mètre ruban ou une perche de Jacob, une boussole-clinomètre, un carnet et des photographies repérées. Choisir un parcours permettant de reconnaître les limites de banc et les interruptions de l’affleurement."
      ],
      [
        "Corriger une épaisseur",
        "Pour deux limites planes parallèles, si une ligne de mesure de 10 m forme un angle de 30° avec le plan du banc, l’épaisseur vraie est 10 × sin(30°) = 5 m. Décrire la géométrie utilisée et relever les variations de pendage."
      ],
      [
        "Corréler plusieurs indices",
        "Reporter lithologie, structures, fossiles et repères datés sur une colonne commune. Un lit de cendres caractérisé peut fournir un repère de corrélation. Vérifier son caractère primaire et les éventuels remaniements."
      ],
      [
        "Évaluer la résolution",
        "Une première ou dernière occurrence fossile peut être affectée par l’échantillonnage, le milieu et la conservation. Comparer plusieurs taxons et les contraintes indépendantes avant d’attribuer un âge précis à une limite."
      ]
    ],
    "en": [
      [
        "Prepare a measured section",
        "Use a tape or Jacob staff, compass-clinometer, notebook and referenced photographs. Choose a route exposing bed boundaries and gaps in exposure."
      ],
      [
        "Correct thickness",
        "For parallel planar boundaries, a 10 m measurement line making 30° with bedding gives true thickness of 10 × sin(30°) = 5 m. Describe the geometry used and record dip changes."
      ],
      [
        "Correlate several clues",
        "Plot lithology, structures, fossils and dated markers on a common log. A characterized ash bed can provide a correlation marker. Check for primary deposition and reworking."
      ],
      [
        "Assess resolution",
        "A fossil first or last occurrence can be affected by sampling, environment and preservation. Compare multiple taxa and independent constraints before assigning a precise boundary age."
      ]
    ]
  },
  "6": {
    "fr": [
      [
        "Choisir la préparation",
        "Une loupe binoculaire facilite le tri de petits fossiles et l’observation des détails. Le tamisage peut concentrer certaines fractions. Choisir une préparation adaptée à la matrice et à la fragilité des spécimens, après documentation de l’échantillon initial."
      ],
      [
        "Décrire avant d’identifier",
        "Noter taille, symétrie, nombre de valves ou de loges, ornementation et état de conservation. Photographier plusieurs faces avec une échelle dans le même plan. Comparer à une collection ou à des descriptions de référence."
      ],
      [
        "Comparer des comptages",
        "Dans une fraction préparée identiquement, 24 spécimens d’un taxon sur 120 représentent 20 % du comptage. Consigner le nombre total, les fragments exclus et la règle de comptage pour permettre une comparaison reproductible."
      ],
      [
        "Reconnaître les biais",
        "Tri hydraulique, dissolution et remaniement peuvent modifier un assemblage. Des fossiles plus anciens peuvent être redéposés dans un sédiment plus récent. Confronter la conservation, la matrice et les autres éléments de l’assemblage."
      ]
    ],
    "en": [
      [
        "Choose preparation",
        "A stereo microscope supports picking small fossils and observing detail. Sieving can concentrate selected fractions. Match preparation to matrix and specimen fragility after documenting the original sample."
      ],
      [
        "Describe before identifying",
        "Record size, symmetry, valve or chamber count, ornament and preservation. Photograph multiple views with a scale in the same plane. Compare with reference collections or descriptions."
      ],
      [
        "Compare counts",
        "In an identically prepared fraction, 24 specimens of one taxon out of 120 represent 20% of the count. Record total count, excluded fragments and counting rules for reproducible comparison."
      ],
      [
        "Recognize bias",
        "Hydraulic sorting, dissolution and reworking can alter an assemblage. Older fossils can be redeposited in younger sediment. Compare preservation, matrix and other assemblage components."
      ]
    ]
  },
  "21": {
    "fr": [
      [
        "Choisir les documents",
        "Rassembler la carte, sa légende, sa notice et la date d’édition. Rechercher aussi les carnets, coupes et descriptions originales. Identifier l’auteur, le contexte de production et les modifications entre éditions."
      ],
      [
        "Numériser et référencer",
        "Conserver une numérisation lisible et ses métadonnées. Avec le géoréférenceur d’un SIG, utiliser des repères durables répartis sur la feuille et préciser le système de coordonnées de destination."
      ],
      [
        "Contrôler le recalage",
        "Examiner les résidus sur les points utilisés puis vérifier des points indépendants. Un faible résidu sur les seuls points de calage peut masquer une déformation ailleurs. La déformation du papier et les levés anciens limitent la précision."
      ],
      [
        "Comparer des interprétations",
        "Relier les anciennes unités aux définitions de leur époque et comparer les observations décrites. Une limite déplacée peut refléter un nouveau levé, un changement de classification ou un recalage cartographique différent. Documenter les sources pour chaque conclusion."
      ]
    ],
    "en": [
      [
        "Choose documents",
        "Collect the map, legend, accompanying notes and edition date. Seek original notebooks, sections and descriptions. Identify authorship, production context and changes between editions."
      ],
      [
        "Digitize and reference",
        "Keep a readable scan and its metadata. In a GIS georeferencer, use persistent landmarks distributed across the sheet and specify the destination coordinate system."
      ],
      [
        "Check alignment",
        "Inspect residuals at control points and test independent points. Low residuals at fitted points can conceal distortion elsewhere. Paper deformation and historical surveying limit accuracy."
      ],
      [
        "Compare interpretations",
        "Relate historical units to their contemporary definitions and compare the reported observations. A shifted boundary can reflect a new survey, changed classification or different map alignment. Document sources for each conclusion."
      ]
    ]
  },
  "2": {
    "fr": [
      [
        "Croiser les observations",
        "Les descriptions de carottes et déblais renseignent sur la lithologie. Les diagraphies gamma, résistivité, densité et neutron apportent des réponses physiques complémentaires. Relier ces mesures aux profondeurs et aux observations pétrographiques."
      ],
      [
        "Mesurer une roche mère",
        "La pyrolyse Rock-Eval et le carbone organique total décrivent quantité, potentiel et maturité de la matière organique. Vérifier les unités et les corrections instrumentales avec des matériaux de référence."
      ],
      [
        "Lire un indice",
        "Pour S2 = 4 mg d’hydrocarbures/g de roche et COT = 2 %, l’indice d’hydrogène vaut 100 × 4 / 2 = 200 mg/g de COT. Confronter la valeur à la maturité et au contexte de dépôt."
      ],
      [
        "Interpréter une anomalie",
        "Une forte résistivité peut refléter les fluides, une faible porosité ou une lithologie particulière. Un gamma élevé peut avoir plusieurs origines minéralogiques. Caler les interprétations sur les prélèvements et comparer plusieurs outils."
      ]
    ],
    "en": [
      [
        "Combine observations",
        "Core and cuttings descriptions constrain lithology. Gamma-ray, resistivity, density and neutron logs provide complementary physical responses. Tie measurements to depth and petrographic observations."
      ],
      [
        "Measure source rock",
        "Rock-Eval pyrolysis and total organic carbon describe organic matter quantity, potential and maturity. Check units and instrumental corrections with reference materials."
      ],
      [
        "Read an index",
        "For S2 of 4 mg hydrocarbons/g rock and 2% TOC, hydrogen index is 100 × 4 / 2 = 200 mg/g TOC. Compare with maturity and depositional setting."
      ],
      [
        "Interpret an anomaly",
        "High resistivity may reflect fluids, low porosity or a particular lithology. High gamma response can have several mineralogical causes. Calibrate interpretation against samples and compare multiple tools."
      ]
    ]
  },
  "3": {
    "fr": [
      [
        "Choisir les mesures",
        "Associer pression de fond, débit et propriétés des fluides pour suivre le comportement d’un puits. Un séparateur de test aide à mesurer les phases produites. Les essais PVT caractérisent les propriétés des fluides aux conditions pertinentes."
      ],
      [
        "Comparer des références",
        "Préciser les conditions de référence des volumes et le niveau de référence des pressions. Un volume mesuré au réservoir et un volume de surface nécessitent une conversion adaptée avant comparaison."
      ],
      [
        "Calculer une productivité",
        "Pour une pression moyenne de réservoir de 250 bar, une pression de fond en débit de 230 bar et 80 m³/j, l’indice de productivité vaut 80 / (250 − 230) = 4 m³/j/bar, dans les conditions de l’essai."
      ],
      [
        "Contrôler le calage",
        "Comparer simultanément les historiques de pression et de production. Plusieurs modèles peuvent reproduire les mêmes observations. Évaluer les incertitudes sur les fluides, les limites du réservoir et les propriétés de la roche avant de prévoir un débit."
      ]
    ],
    "en": [
      [
        "Choose measurements",
        "Combine bottomhole pressure, flow rate and fluid properties to track well behaviour. A test separator helps measure produced phases. PVT tests characterize fluids at relevant conditions."
      ],
      [
        "Compare reference conditions",
        "Specify reference conditions for volumes and reference datum for pressures. Reservoir and surface volumes require an appropriate conversion before comparison."
      ],
      [
        "Calculate productivity",
        "For average reservoir pressure of 250 bar, flowing bottomhole pressure of 230 bar and 80 m³/day, productivity index is 80 / (250 − 230) = 4 m³/day/bar under test conditions."
      ],
      [
        "Check history matching",
        "Compare pressure and production histories together. Several models may reproduce the same observations. Assess uncertainties in fluids, boundaries and rock properties before forecasting rates."
      ]
    ]
  },
  "7": {
    "fr": [
      [
        "Choisir les essais sur carotte",
        "Un porosimètre à hélium estime le volume de pores accessibles au gaz. Un perméamètre mesure la capacité d’écoulement. Des mesures capillaires renseignent sur les restrictions d’accès aux pores. Documenter l’orientation et la préparation des éprouvettes."
      ],
      [
        "Lire une porosité",
        "Pour 15 cm³ de pores accessibles dans une éprouvette de volume extérieur 75 cm³, la porosité accessible vaut 20 %. La présence de pores isolés et la méthode utilisée influencent la comparaison avec une porosité totale."
      ],
      [
        "Contrôler la perméabilité",
        "Consigner le fluide, la température, le gradient de pression et la contrainte de confinement. Les mesures au gaz peuvent nécessiter une correction de glissement. La fracturation et l’orientation des prélèvements affectent les résultats."
      ],
      [
        "Changer d’échelle",
        "Comparer carottes, diagraphies et essais de puits. Une petite éprouvette peut manquer une fracture ou une hétérogénéité importante. Les règles de changement d’échelle doivent représenter les chemins d’écoulement et le volume étudié."
      ]
    ],
    "en": [
      [
        "Choose core tests",
        "Helium porosimetry estimates gas-accessible pore volume. Permeametry measures flow capacity. Capillary measurements constrain pore-entry restrictions. Document plug orientation and preparation."
      ],
      [
        "Read porosity",
        "With 15 cm³ accessible pore volume in a 75 cm³ bulk specimen, accessible porosity is 20%. Isolated pores and measurement method affect comparison with total porosity."
      ],
      [
        "Check permeability",
        "Record fluid, temperature, pressure gradient and confining stress. Gas measurements may need slip correction. Fracturing and sampling orientation affect results."
      ],
      [
        "Change scale",
        "Compare cores, logs and well tests. A small plug may miss important fractures or heterogeneity. Upscaling rules must represent flow paths and the volume studied."
      ]
    ]
  },
  "9": {
    "fr": [
      [
        "Choisir le suivi",
        "Une station totale et des prismes suivent la convergence de galeries. Des extensomètres renseignent sur les déplacements internes du massif. Des capteurs de vibration documentent les sollicitations. Adapter implantation et fréquence au modèle géotechnique du site."
      ],
      [
        "Lire un déplacement",
        "Une distance entre deux cibles passant de 4,000 à 3,994 m indique 6 mm de fermeture apparente. Vérifier les repères et l’incertitude instrumentale avant de relier cette variation au comportement du massif."
      ],
      [
        "Relier teneur et tonnage",
        "Un bloc de 100 m³ et de masse volumique 2,7 t/m³ représente 270 t de roche. À une teneur moyenne hypothétique de 1 % en métal, il contient 2,7 t de métal. La récupération et les pertes interviennent ensuite dans l’estimation de la production."
      ],
      [
        "Contrôler les décisions",
        "Confronter mesures de terrain, cartographie des discontinuités et calculs géotechniques. Les seuils de surveillance, le soutènement et les conditions d’accès sont définis par les responsables compétents selon les conditions du site."
      ]
    ],
    "en": [
      [
        "Choose monitoring",
        "Total stations and prisms track tunnel convergence. Extensometers constrain internal rock-mass displacement. Vibration sensors document loading. Adapt installation and sampling frequency to the site geotechnical model."
      ],
      [
        "Read displacement",
        "A target spacing decreasing from 4.000 to 3.994 m indicates 6 mm apparent closure. Check reference stability and instrument uncertainty before relating this change to rock-mass behaviour."
      ],
      [
        "Link grade and tonnage",
        "A 100 m³ block with density 2.7 t/m³ represents 270 t rock. At a hypothetical average metal grade of 1%, it contains 2.7 t metal. Recovery and losses subsequently affect production estimates."
      ],
      [
        "Check decisions",
        "Combine field measurements, discontinuity mapping and geotechnical calculations. Monitoring thresholds, support and access conditions are defined by competent personnel for site conditions."
      ]
    ]
  }
};
