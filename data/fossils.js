var FOSSILS = [
  {
    "n": "Trilobite",
    "traits": ["segments"],
    "cat": "invertebres",
    "peri": "Cambrien–Permien (538–252 Ma)",
    "zone": "Paléozoïque mondial",
    "desc": "Arthropode marin à exosquelette calcifié, trois lobes longitudinaux. Fossile guide majeur du Paléozoïque par sa diversité et abondance.",
    "img": "🦞"
  },
  {
    "n": "Ammonite",
    "traits": ["coil", "chambers"],
    "cat": "cephalopodes",
    "peri": "Dévonien–Crétacé (419–66 Ma)",
    "zone": "Mésozoïque mondial",
    "desc": "Céphalopode à coquille cloisonnée enroulée. Évolution très rapide → excellent fossile guide du Mésozoïque. Disparu lors de l'extinction K-Pg.",
    "img": "🐚"
  },
  {
    "n": "Bélemnite",
    "traits": ["cone"],
    "cat": "cephalopodes",
    "peri": "Trias–Crétacé (252–66 Ma)",
    "zone": "Mésozoïque marin",
    "desc": "Céphalopode apparenté aux pieuvres, ne laissant que le rostre (garde-boue calcaire) fossilisé. Abondant dans le Jurassique et Crétacé.",
    "img": "🦑"
  },
  {
    "n": "Nautile",
    "traits": ["coil", "chambers"],
    "cat": "cephalopodes",
    "peri": "Trias–présent (~240 Ma–actuel)",
    "zone": "Mondial",
    "desc": "Seul céphalopode à coquille externe vivant encore. L'ordre des Nautilida (auquel appartient Nautilus) apparaît au Trias (~240 Ma) après l'extinction Permo-Trias ; les nautiloïdes au sens large (autres ordres, ex. Orthocerida) existent depuis le Cambrien-Ordovicien. Morphologie peu changée depuis le Trias — souvent cité comme contre-exemple au modèle de la Reine Rouge.",
    "img": "🐚"
  },
  {
    "n": "Graptolite",
    "traits": ["colony"],
    "cat": "invertebres",
    "peri": "Ordovicien–Carbonifère (485–323 Ma)",
    "zone": "Paléozoïque pélagique",
    "desc": "Colonie de ptéroblastes flottants ou fixés. Évolution très rapide → fossile guide de premier choix pour l'Ordovicien et Silurien.",
    "img": "🪸"
  },
  {
    "n": "Crinoïde",
    "traits": ["segments", "radial"],
    "cat": "echinodermes",
    "peri": "Ordovicien–présent (485 Ma–actuel)",
    "zone": "Mondial marin",
    "desc": "Échinoderme fixé (lis de mer). Tiges articulées abondantes dans les calcaires du Jurassique. Les articles de tige = fossiles très courants.",
    "img": "⭐"
  },
  {
    "n": "Brachiopode",
    "traits": ["valves"],
    "cat": "invertebres",
    "peri": "Cambrien–présent (538 Ma–actuel)",
    "zone": "Mondial",
    "desc": "Organisme à deux valves inégales (≠ bivalve). Dominait les fonds marins du Paléozoïque. Décimé par l'extinction du Permien (-96%).",
    "img": "🐚"
  },
  {
    "n": "Bivalve",
    "traits": ["valves"],
    "cat": "invertebres",
    "peri": "Cambrien–présent (538 Ma–actuel)",
    "zone": "Mondial marin/lacustre",
    "desc": "Mollusque à deux valves symétriques. Rudistes = bivalves récifaux géants du Crétacé, excellents fossiles guides de cette période.",
    "img": "🦪"
  },
  {
    "n": "Gastéropode",
    "traits": ["coil"],
    "cat": "invertebres",
    "peri": "Cambrien–présent (538 Ma–actuel)",
    "zone": "Mondial",
    "desc": "Mollusque à coquille enroulée spiralée. Diversité extrême ; peu utilisé comme fossile guide mais utile pour la paléoécologie.",
    "img": "🐌"
  },
  {
    "n": "Échinide irrégulier",
    "traits": ["radial"],
    "cat": "echinodermes",
    "peri": "Jurassique–présent (175 Ma–actuel)",
    "zone": "Marin mondial",
    "desc": "Oursin aplati (spatangue, micraster) à symétrie bilatérale secondaire. Fossile guide du Crétacé supérieur (Micraster dans la craie).",
    "img": "⭐"
  },
  {
    "n": "Corail rugueux",
    "traits": ["cone", "radial", "colony"],
    "cat": "invertebres",
    "peri": "Ordovicien–Permien (485–252 Ma)",
    "zone": "Paléozoïque marin",
    "desc": "Corail solitaire ou colonial à cloisons rayonnantes avec une symétrie tétramère. Caractéristique du Paléozoïque, disparu lors de l'extinction Permien.",
    "img": "🪸"
  },
  {
    "n": "Corail scléractiniaire",
    "traits": ["radial", "colony"],
    "cat": "invertebres",
    "peri": "Trias moyen–Actuel (~240 Ma–actuel)",
    "zone": "Mondial",
    "desc": "Coraux modernes à symétrie hexamère, apparus au Trias moyen (~240 Ma, ex. Anisien) après l'extinction Permo-Trias. Ont progressivement remplacé les coraux rugueux et tabulés disparus. Construisent les récifs actuels.",
    "img": "🪸"
  },
  {
    "n": "Fusuline",
    "traits": ["chambers", "micro"],
    "cat": "foraminiferes",
    "peri": "Carbonifère–Permien (323–252 Ma)",
    "zone": "Paléozoïque marin chaud",
    "desc": "Grand foraminifère à coquille fusiforme calcaire. Fossile guide de précision pour le Carbonifère supérieur et Permien. Disparu lors de l'extinction Permien.",
    "img": "🔬"
  },
  {
    "n": "Nummulite",
    "traits": ["coil", "chambers", "micro"],
    "cat": "foraminiferes",
    "peri": "Paléocène–Oligocène (65–28 Ma)",
    "zone": "Téthys, eaux chaudes",
    "desc": "Grand foraminifère lenticulaire (jusqu'à 15 cm). Bâtisseur des calcaires nummulitiques (pyramides d'Égypte). Fossile guide de l'Éocène.",
    "img": "🔬"
  },
  {
    "n": "Foraminifère planctonique",
    "traits": ["chambers", "micro"],
    "cat": "foraminiferes",
    "peri": "Jurassique–présent",
    "zone": "Mondial pélagique",
    "desc": "Organisme unicellulaire à coquille calcaire. Biostratigraphie et paléoclimatologie (δ¹⁸O, Mg/Ca). Indispensable à l'exploration pétrolière.",
    "img": "🔬"
  },
  {
    "n": "Ichthyosaure",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Trias–Crétacé (252–90 Ma)",
    "zone": "Mers du Mésozoïque",
    "desc": "Reptile marin convergent avec les dauphins actuels (adaptation secondaire). Vivipare direct, fossiles de femelles avec embryons connus.",
    "img": "🦎"
  },
  {
    "n": "Plésiosaure",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Trias–Crétacé (252–66 Ma)",
    "zone": "Mers du Mésozoïque",
    "desc": "Reptile marin à long cou (plesiosauria) ou à grande tête (pliosaurida). Disparu lors de l'extinction K-Pg. N'est pas le monstre du Loch Ness.",
    "img": "🦎"
  },
  {
    "n": "Mosasaure",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Crétacé sup. (~98–66 Ma)",
    "zone": "Mers du Crétacé mondiales",
    "desc": "Reptile marin squamate (non un dinosaure), apparu au Cénomanien-Turonien (~98 Ma) et prédateur apex des mers du Crétacé terminal. Proche des varans et serpents actuels. Les fossiles de Maastricht (1770) ont contribué à l'établissement du concept d'extinction. Disparu lors de l'événement K-Pg.",
    "img": "🦎"
  },
  {
    "n": "Dinosaure (Iguanodon)",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Crétacé inf. (140–100 Ma)",
    "zone": "Europe, Amérique du Nord",
    "desc": "Ornithopode herbivore bipède. Deuxième dinosaure décrit scientifiquement : dents découvertes par Gideon Mantell en 1822, description et nom formel publiés en 1825 (après Megalosaurus, décrit par Buckland en 1824). Gisements de Bernissart (Belgique) fameux.",
    "img": "🦕"
  },
  {
    "n": "Poisson cuirassé (Dévonien)",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Dévonien (419–359 Ma)",
    "zone": "Mondial",
    "desc": "Poissons à mâchoires avec une armure osseuse (placodermes). Dunkleosteus (6 m, Frasnien ~382–372 Ma) = prédateur apex des mers dévoniennes. Le groupe s'éteint entièrement à la fin du Dévonien (359 Ma, crise de Hangenberg).",
    "img": "🐟"
  },
  {
    "n": "Cœlacanthe",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Dévonien–présent (400 Ma–actuel)",
    "zone": "Mondial",
    "desc": "Poisson à nageoires lobées (Sarcoptérygiens). Considéré disparu depuis 65 Ma jusqu'à la découverte d'une espèce vivante en 1938 (taxon lazare par excellence).",
    "img": "🐟"
  },
  {
    "n": "Lépidodendrion",
    "traits": ["plant"],
    "cat": "vegetaux",
    "peri": "Carbonifère (350–300 Ma)",
    "zone": "Forêts houillères mondiales",
    "desc": "Arbre-club géant (jusqu'à 30 m) à base des forêts carbonifères à l'origine du charbon. Reconnaissable à ses cicatrices foliaires en écailles.",
    "img": "🌿"
  },
  {
    "n": "Glossopteris",
    "traits": ["plant"],
    "cat": "vegetaux",
    "peri": "Permien (298–252 Ma)",
    "zone": "Gondwana",
    "desc": "Fougère à graines (ptéridosperme) caractéristique du Gondwana (Afrique, Inde, Australie, Antarctique). Preuve clé de la dérive des continents pour Wegener.",
    "img": "🌿"
  },
  {
    "n": "Sigillaire",
    "traits": ["plant"],
    "cat": "vegetaux",
    "peri": "Carbonifère (350–299 Ma)",
    "zone": "Forêts houillères",
    "desc": "Plante à tronc vertical avec des cicatrices foliaires hexagonales régulières (comme un sceau). Co-dominait les forêts carbonifères avec Lépidodendron.",
    "img": "🌿"
  },
  {
    "n": "Skolithos",
    "traits": ["trace"],
    "cat": "ichnofossiles",
    "peri": "Cambrien–présent",
    "zone": "Environnements littoraux",
    "desc": "Terrier vertical simple dans des sédiments sableux. Indicateur d'un environnement littoral à forte énergie (zone intertidale). Ichnofaciès de Skolithos.",
    "img": "🐛"
  },
  {
    "n": "Zoophycos",
    "traits": ["trace"],
    "cat": "ichnofossiles",
    "peri": "Ordovicien–présent",
    "zone": "Plateaux continentaux",
    "desc": "Trace spiralée complexe dans des sédiments fins. Indicateur d'un environnement de plateau à énergie modérée. Ichnofaciès de Zoophycos.",
    "img": "🐛"
  },
  {
    "n": "Nereites",
    "traits": ["trace"],
    "cat": "ichnofossiles",
    "peri": "Cambrien–présent",
    "zone": "Fonds abyssaux",
    "desc": "Trace méandriforme complexe dans des turbidites distales. Indicateur d'eaux profondes et froides (abyssal). Ichnofaciès de Nereites.",
    "img": "🐛"
  },
  {
    "n": "Stromatolite",
    "traits": ["layers"],
    "cat": "precambrien",
    "peri": "Archéen–présent (3,7 Ga–actuel)",
    "zone": "Mondial",
    "desc": "Structure laminée formée par des tapis microbiens (cyanobactéries). Responsables de l'oxygénation de l'atmosphère. Vivants actuellement à Shark Bay (Australie).",
    "img": "🪨"
  },
  {
    "n": "Dickinsonia",
    "traits": ["segments"],
    "cat": "precambrien",
    "peri": "Édiacarien (571–541 Ma)",
    "zone": "Faune d'Édiacara",
    "desc": "Un des premiers organismes multicellulaires complexes. Corps aplati segmenté bilatéral sans analogues vivants. Matière organique préservée analysée en 2018 (stérols).",
    "img": "🐛"
  },
  {
    "n": "Charnia",
    "traits": ["plant"],
    "cat": "precambrien",
    "peri": "Édiacarien (571–541 Ma)",
    "zone": "Faune d'Édiacara",
    "desc": "Organisme frondiforme fixé au fond marin, sans organes ni bouche reconnaissables. Un des premiers fossiles précambriens indiscutables ; empreinte découverte en 1957 par Roger Mason (Charnwood Forest, Leicestershire) et décrite scientifiquement par Trevor Ford en 1958.",
    "img": "🌿"
  },
  {
    "n": "Chitinozoaire",
    "traits": ["micro"],
    "cat": "invertebres",
    "peri": "Ordovicien–Dévonien (485–359 Ma)",
    "zone": "Paléozoïque marin",
    "desc": "Microfossile organique à paroi chitineuse en forme de flacon. Fossile guide de précision pour l'Ordovicien-Silurien, particulièrement utile en subsurface pétrolière.",
    "img": "🔬"
  },
  {
    "n": "Acritarche",
    "traits": ["micro"],
    "cat": "algues",
    "peri": "Précambrien–présent (1,8 Ga–actuel)",
    "zone": "Mondial",
    "desc": "Microfossile organique à paroi résistante, probablement kystes d'algues. Les plus anciens fossiles eucaryotes (~1,8 Ga). Utilisés en biostratigraphie du Paléozoïque.",
    "img": "🔬"
  },
  {
    "n": "Cocolithe",
    "traits": ["micro"],
    "cat": "algues",
    "peri": "Jurassique–Actuel (~200 Ma–actuel)",
    "zone": "Océans mondiaux",
    "desc": "Plaquette calcaire microscopique de coccolithophore (algue dorée). Composante principale de la craie du Crétacé. Biostratigraphie et paléocéanographie.",
    "img": "🔬"
  },
  {
    "n": "Pollen / Spore",
    "traits": ["micro"],
    "cat": "vegetaux",
    "peri": "Dévonien–présent",
    "zone": "Continental et marin",
    "desc": "Microfossile végétal résistant à la sporopollenine. Palynologie = biostratigraphie continentale, reconstitution de la végétation passée et du paléoclimat.",
    "img": "🌿"
  },
  {
    "n": "Ostracodes",
    "traits": ["valves", "micro"],
    "cat": "invertebres",
    "peri": "Cambrien–présent (538 Ma–actuel)",
    "zone": "Marin et continental",
    "desc": "Crustacé microscopique à deux valves calcaires. Utile en biostratigraphie du Paléozoïque, paléoécologie (eau douce ou marine), paléoclimatologie.",
    "img": "🔬"
  },
  {
    "n": "Conodonte",
    "traits": ["micro"],
    "cat": "vertebres",
    "peri": "Cambrien–Trias (538–201 Ma)",
    "zone": "Marin mondial",
    "desc": "Dent phosphatique d'un animal vermiforme sans autre reste connu. Fossile guide de précision exceptionnel pour le Paléozoïque. Maturité thermique mesurable par couleur.",
    "img": "🔬"
  },
  {
    "n": "Radiolaire",
    "traits": ["micro"],
    "cat": "invertebres",
    "peri": "Cambrien–présent (538 Ma–actuel)",
    "zone": "Océan ouvert",
    "desc": "Protiste à squelette siliceux élaboré. Forme les cherts et radiolarites dans les séquences océaniques. Sédimente sous la CCD (là où le carbonate se dissout).",
    "img": "🔬"
  },
  {
    "n": "Diatomée",
    "traits": ["micro"],
    "cat": "algues",
    "peri": "Jurassique–présent (200 Ma–actuel)",
    "zone": "Océans et lacs",
    "desc": "Algue microscopique à squelette siliceux (frustule). Forme les diatomites. Indicateurs paléoclimatiques et paléoenvironnementaux de premier ordre.",
    "img": "🔬"
  },
  {
    "n": "Tétrapodes (empreintes)",
    "traits": ["trace"],
    "cat": "vertebres",
    "peri": "Dévonien moy.–présent (395 Ma–actuel)",
    "zone": "Continental",
    "desc": "Premières traces de vertébrés sortant de l'eau. Empreintes de Zachelmie (Pologne, ~395 Ma, Eifélien) repoussent la sortie des eaux de 18 Ma avant Tiktaalik.",
    "img": "🦎"
  },
  {
    "n": "Mammifère (dent)",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Trias sup.–présent (225 Ma–actuel)",
    "zone": "Continental mondial",
    "desc": "Les premières dents de mammifères (tricuspides) sont les fossiles de cette lignée au Trias. La morphologie dentaire = outil taxonomique majeur en paléontologie des mammifères.",
    "img": "🦷"
  },
  {
    "n": "Ptérosaure",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Trias–Crétacé (228–66 Ma)",
    "zone": "Continental/côtier",
    "desc": "Premier vertébré volant (reptile ailé, non dinosaure). Envergure de 25 cm (Nemicolopterus) à 10 m (Quetzalcoatlus). Disparu lors de l'extinction K-Pg.",
    "img": "🦅"
  },
  {
    "n": "Corail tabulé",
    "traits": ["colony"],
    "cat": "invertebres",
    "peri": "Ordovicien–Permien (485–252 Ma)",
    "zone": "Paléozoïque marin, récifs peu profonds",
    "desc": "Corail colonial à corallites polygonaux jointifs, cloisons radiaires réduites ou absentes. Bâtisseur majeur des récifs siluro-dévoniens aux côtés des stromatoporoïdes. Disparu lors de l'extinction Permo-Trias.",
    "img": "🪸"
  },
  {
    "n": "Bryozoaire",
    "traits": ["colony"],
    "cat": "invertebres",
    "peri": "Ordovicien-Actuel",
    "zone": "Mers mondiales",
    "desc": "Invertebres filtreurs coloniaux en reseaux arborescents. Fossile guide du Carbonifere.",
    "img": "🪸"
  },
  {
    "n": "Oursin regulier",
    "traits": ["radial"],
    "cat": "echinodermes",
    "peri": "Ordovicien-Actuel",
    "zone": "Mers tropicales",
    "desc": "Echinoderme a symetrie pentaradiee, test calcaire avec ambulacres reguliers.",
    "img": "🦔"
  },
  {
    "n": "Goniatite",
    "traits": ["coil", "chambers"],
    "cat": "cephalopodes",
    "peri": "Devonien-Permien 419-252 Ma",
    "zone": "Paleozoique mondial",
    "desc": "Ammonoide primitif a sutures simples en dents de scie. Guide du Carbonifere.",
    "img": "🐚"
  },
  {
    "n": "Ceratite",
    "traits": ["coil", "chambers"],
    "cat": "cephalopodes",
    "peri": "Trias 252-201 Ma",
    "zone": "Tethys Panthalassa",
    "desc": "Ammonoide a sutures ceratoïdes intermediaires. Caracteristique du Trias.",
    "img": "🐚"
  },
  {
    "n": "Orthoceratite",
    "traits": ["chambers", "cone"],
    "cat": "cephalopodes",
    "peri": "Ordovicien-Trias 485-252 Ma",
    "zone": "Mers paleozoiques",
    "desc": "Nautiloide a coquille droite, atteignant 3m. Predateur dominant ordovicien.",
    "img": "📏"
  },
  {
    "n": "Rudiste",
    "traits": ["valves", "cone"],
    "cat": "invertebres",
    "peri": "Jurassique-Cretace 165-66 Ma",
    "zone": "Tethys mesozoique",
    "desc": "Bivalve constructeur de recifs cretaces a coquille tres asymetrique.",
    "img": "🐚"
  },
  {
    "n": "Stromatoporoide",
    "traits": ["layers"],
    "cat": "invertebres",
    "peri": "Ordovicien-Devonien",
    "zone": "Mers epicontinentales",
    "desc": "Eponge calcaire dominante dans les recifs du Silurien-Devonien.",
    "img": "🪨"
  },
  {
    "n": "Rhynchonelle",
    "traits": ["valves", "radial"],
    "cat": "invertebres",
    "peri": "Ordovicien-Actuel",
    "zone": "Mers mondiales",
    "desc": "Brachiopode articule a cotes rayonnantes. Fossile guide mesozoique.",
    "img": "🪨"
  },
  {
    "n": "Terebratule",
    "traits": ["valves"],
    "cat": "invertebres",
    "peri": "Trias-Actuel",
    "zone": "Mers mondiales",
    "desc": "Brachiopode articule a coquille lisse, abondant dans les calcaires du Jurassique.",
    "img": "🪨"
  },
  {
    "n": "Cetace fossile",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Eocene-Actuel 55 Ma",
    "zone": "Mers mondiales",
    "desc": "Evolution depuis mammiferes terrestres : Pakicetus, Ambulocetus, Rodhocetus.",
    "img": "🐋"
  },
  {
    "n": "Hominide fossile",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Pliocene-Pleistocene 7-0.01 Ma",
    "zone": "Afrique Eurasie",
    "desc": "Australopitheques et genre Homo : evolution documentee par os et outils lithiques.",
    "img": "💀"
  },
  {
    "n": "Hominide fossile",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Miocène sup.–Pléistocène (7–0,01 Ma)",
    "zone": "Afrique Eurasie",
    "desc": "Sahelanthropus (~7 Ma, Miocène sup.), Australopithèques et genre Homo : évolution documentée par ossements et outils lithiques.",
    "img": "💀"
  },
  {
    "n": "Proboscidien fossile",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Éocène–Actuel (55–0 Ma)",
    "zone": "Ameriques Eurasie Afrique",
    "desc": "Mammouth laineux, Mastodon, Deinotherium : radiation et extinction quaternaire ; la lignée survit aujourd'hui avec les éléphants actuels (Loxodonta, Elephas).",
    "img": "🦣"
  },
  {
    "n": "Thalassinoides",
    "traits": ["trace", "colony"],
    "cat": "ichnofossiles",
    "peri": "Trias–Actuel",
    "zone": "Mers mondiales",
    "desc": "Réseau de galeries de crustacés fouisseurs (ex. thalassinidés). Connu dès le Trias, très commun du Jurassique à l'Actuel. Ichnofossile caractéristique du faciès Glossifungites.",
    "img": "🪱"
  },
  {
    "n": "Ginkgo fossile",
    "traits": ["plant"],
    "cat": "vegetaux",
    "peri": "Permien-Actuel 290 Ma",
    "zone": "Zones temperees",
    "desc": "Fossile vivant dont les feuilles bilobees sont reconnues depuis le Permien.",
    "img": "🍃"
  },
  {
    "n": "Nanofossile calcaire",
    "traits": ["micro"],
    "cat": "algues",
    "peri": "Trias sup.-Actuel 220 Ma",
    "zone": "Oceans pelagiques",
    "desc": "Coccolithes microscopiques qui constituent la craie. Biostratigraphie fine Mesozoique.",
    "img": "🔬"
  },
  {
    "n": "Ediacara (Spriggina)",
    "traits": ["segments"],
    "cat": "precambrien",
    "peri": "Ediacarien 635-538 Ma",
    "zone": "Australie Russie Namibie",
    "desc": "Organisme multicellulaire ediacarien a morphologie bilaterale. Parmi les premiers animaux complexes. Ni coquille ni squelette mineralise.",
    "img": "🌊"
  },
  {
    "n": "Vendobiontes",
    "traits": ["plant"],
    "cat": "precambrien",
    "peri": "Ediacarien 580-538 Ma",
    "zone": "Mondial",
    "desc": "Organismes multicellulaires en fronde ou en disque, sans symetrie bilaterale claire. Probablement echinodermes primitifs ou groupe disparu sans descendance.",
    "img": "🌿"
  },
  {
    "n": "Microfossile precambrien",
    "traits": ["micro"],
    "cat": "precambrien",
    "peri": "Archeen-Proterozoique 3500-538 Ma",
    "zone": "Mondial",
    "desc": "Bacteries fossilisees (cherts d Apex, Australie, 3.5 Ga), algues filamenteuses. Plus anciens fossiles reconnus.",
    "img": "🔬"
  },
  {
    "n": "Microfossile precambrien",
    "traits": ["micro"],
    "cat": "precambrien",
    "peri": "Archeen-Proterozoique 3500-538 Ma",
    "zone": "Mondial",
    "desc": "Structures putatives interprétées comme bactéries fossilisées (cherts d'Apex, Pilbara, Australie, ~3,46 Ga) — interprétation biologique aujourd'hui contestée (origine possiblement abiotique, Brasier et al. 2002 ; réexamens Raman/FIB 2015-2018). Des stromatolithes de la Dresser Formation (Pilbara, ~3,48 Ga) constituent une preuve de vie ancienne plus largement acceptée par la communauté.",
    "img": "🔬"
  },
  {
    "n": "Elphidium",
    "traits": ["coil", "chambers", "micro"],
    "cat": "foraminiferes",
    "peri": "Oligocene-Actuel",
    "zone": "Plateaux continentaux mers epipelagiques",
    "desc": "Foraminifere benthique enroule marin. Indicateur de faible profondeur (0-200m). Abondant dans les vases cotieres actuelles.",
    "img": "🔬"
  },
  {
    "n": "Spiroplectammina",
    "traits": ["chambers", "micro"],
    "cat": "foraminiferes",
    "peri": "Jurassique-Actuel",
    "zone": "Environnements bathyaux",
    "desc": "Foraminifere benthique agglutine biserial. Indicateur de milieux profonds anoxiques. Tres utile en stratigraphie du Jurassique.",
    "img": "🔬"
  },
  {
    "n": "Requin fossile (dent)",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Devonien-Actuel 400 Ma",
    "zone": "Mers mondiales",
    "desc": "Dents de requins fossiles (Carcharodon, Otodus) : les fossiles les plus courants des mers mesozoiques et cenozoiques. Les dents se detachent et sont tres resistantes.",
    "img": "🦷"
  },
  {
    "n": "Crocodilien fossile",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Trias-Actuel 230 Ma",
    "zone": "Mers et continents mondiales",
    "desc": "Archosaures aquatiques presents depuis le Trias. Teleosaurides marins du Jurassique, Sarcosuchus du Cretace (10m). Fossile vivant conserve depuis 80 Ma.",
    "img": "🐊"
  },
  {
    "n": "Sirénien fossile",
    "traits": ["skeleton"],
    "cat": "vertebres",
    "peri": "Eocene-Actuel 50 Ma",
    "zone": "Mers tropicales",
    "desc": "Dugongs et lamantins fossiles (Prorastomus, Halitherium). Mammiferes marins herbivores. Extinction en cours - Steller disparue 1768.",
    "img": "🦭"
  },
  {
    "n": "Tentaculite",
    "traits": ["cone", "segments"],
    "cat": "invertebres",
    "peri": "Ordovicien-Devonien 485-359 Ma",
    "zone": "Mers epicontinentales",
    "desc": "Petit invertebres marin a coquille conique annulee, affinites systematiques incertaines. Fossile guide du Silurien et Devonien.",
    "img": "🪱"
  },
  {
    "n": "Tentaculite",
    "traits": ["cone", "segments"],
    "cat": "invertebres",
    "peri": "Silurien–Dévonien (443–359 Ma)",
    "zone": "Mers epicontinentales",
    "desc": "Petit invertébré marin à coquille conique annelée, affinités systématiques incertaines. Fossile guide du Silurien et du Dévonien.",
    "img": "🪱"
  },
  {
    "n": "Hyolithe",
    "traits": ["cone"],
    "cat": "invertebres",
    "peri": "Cambrien-Permien 538-252 Ma",
    "zone": "Mers paleozoiques mondiales",
    "desc": "Organisme marin a coquille conique operculee, affinites lophotrochozoaires. Tres abondant dans le Cambrien inferieur. Eteint a la crise permienne.",
    "img": "🐚"
  },
  {
    "n": "Acritarche",
    "traits": ["micro"],
    "cat": "algues",
    "peri": "Precambrien-Actuel 1700 Ma",
    "zone": "Milieux marins pelagiques",
    "desc": "Kyste organique d algue unicellulaire marine. Outil biostratigraphique majeur du Proterozoique et du Paleozoique inferieur.",
    "img": "🔬"
  },
  {
    "n": "Dinoflagelle fossile",
    "traits": ["micro"],
    "cat": "algues",
    "peri": "Trias-Actuel 230 Ma",
    "zone": "Oceans ouverts et fermes",
    "desc": "Kyste organique de dinoflagelles (dinokyste). Outil biostratigraphique du Mesozoique-Cenozoique. Indicateur des conditions oceaniques (salinite, temperature).",
    "img": "🔬"
  }
];
