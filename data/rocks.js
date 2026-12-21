var ROCKS = [
  {
    "n": "Granite",
    "fam": "Ignée plutonique",
    "min": "Quartz (25-35%) + Feldspath K + Plagioclase + Mica (biotite/muscovite)",
    "usage": "Construction (granit de Bretagne), revêtements, monumentale",
    "gisement": "Massif armoricain, Vosges, Massif central, Écosse"
  },
  {
    "n": "Granodiorite",
    "fam": "Ignée plutonique",
    "min": "Plagioclase dominant + Quartz + Feldspath K + Hornblende + Biotite",
    "usage": "Matériaux de construction, granulats",
    "gisement": "Chaînes orogéniques (Alpes, Andes)"
  },
  {
    "n": "Diorite",
    "fam": "Ignée plutonique",
    "min": "Plagioclase An30-50 + Hornblende + Biotite, peu ou pas de Quartz",
    "usage": "Revêtements décoratifs (\"granit noir\"), granulats",
    "gisement": "Zones de subduction (arcs magmatiques)"
  },
  {
    "n": "Gabbro",
    "fam": "Ignée plutonique",
    "min": "Plagioclase An>50 + Pyroxène (augite) + Olivine possible",
    "usage": "Granulats routiers, revêtements (\"granit noir de Suède\")",
    "gisement": "Fonds océaniques, ophiolites, complexes lités (Bushveld)"
  },
  {
    "n": "Péridotite",
    "fam": "Ignée plutonique",
    "min": "Olivine (>40%) + Pyroxène ± Spinelle ± Grenat",
    "usage": "Source de nickel, chromite, platine (Bushveld)",
    "gisement": "Manteau terrestre, massifs ophiolitiques, kimberlites"
  },
  {
    "n": "Dunite",
    "fam": "Ignée plutonique",
    "min": "Olivine >90%, Chromite accessoire",
    "usage": "Matière première pour réfractaires, chromite",
    "gisement": "Massifs ultramafiques (Oman, Nouvelle-Calédonie)"
  },
  {
    "n": "Syénite",
    "fam": "Ignée plutonique",
    "min": "Feldspath K dominant (>65%), peu de Quartz, Amphibole",
    "usage": "Revêtements décoratifs, sculpture",
    "gisement": "Contextes alcalins (rifts, points chauds)"
  },
  {
    "n": "Monzonite",
    "fam": "Ignée plutonique",
    "min": "Feldspath K ≈ Plagioclase, peu de Quartz, Pyroxène + Amphibole",
    "usage": "Matériaux décoratifs",
    "gisement": "Arcs magmatiques, contextes orogéniques"
  },
  {
    "n": "Anorthosite",
    "fam": "Ignée plutonique",
    "min": "Plagioclase >90% (labradorite), Pyroxène accessoire",
    "usage": "Hautes terres lunaires (référence planétologique), gisements Ti-Fe",
    "gisement": "Boucliers précambriens, hautes terres lunaires"
  },
  {
    "n": "Pegmatite",
    "fam": "Ignée plutonique",
    "min": "Quartz + Feldspath K géants + Micas, Li-Be-REE-Ta possibles",
    "usage": "Lithium (spodumène), Béryl (émeraude), Tantale, Niobium",
    "gisement": "Bretagne, Portugal, Australie (Greenbushes)"
  },
  {
    "n": "Basalte",
    "fam": "Ignée volcanique",
    "min": "Plagioclase An>50 + Pyroxène (augite) + Olivine, fond vitreux",
    "usage": "Granulats, laine de roche (isolant), dalles de sol",
    "gisement": "Dorsales, points chauds (Islande, Hawaï), trapps (Deccan)"
  },
  {
    "n": "Andésite",
    "fam": "Ignée volcanique",
    "min": "Plagioclase + Hornblende + Pyroxène, peu de Quartz",
    "usage": "Granulats, matériaux de construction",
    "gisement": "Arcs volcaniques (Andes, Japon, Cascade)"
  },
  {
    "n": "Rhyolite",
    "fam": "Ignée volcanique",
    "min": "Quartz + Feldspath K + Sanidine, fond vitreux",
    "usage": "Matériaux décoratifs, abrasifs (pierre ponce)",
    "gisement": "Zones continentales actives, caldeiras supervolcans"
  },
  {
    "n": "Obsidienne",
    "fam": "Ignée volcanique",
    "min": "Verre volcanique (SiO₂ 70-75%), pas de cristaux",
    "usage": "Scalpels chirurgicaux (tranchant atomique), art préhistorique",
    "gisement": "Lipari (Italie), Obsidian Cliff (Yellowstone)"
  },
  {
    "n": "Pierre ponce",
    "fam": "Ignée volcanique",
    "min": "Verre volcanique ultra-poreux, SiO₂ élevé",
    "usage": "Abrasif, cosmétique, allègement béton",
    "gisement": "Îles Canaries, Islande, Méditerranée"
  },
  {
    "n": "Trachyte",
    "fam": "Ignée volcanique",
    "min": "Sanidine dominant, peu de Quartz, Amphibole ou Pyroxène",
    "usage": "Matériaux de construction locaux (meulieres)",
    "gisement": "Massif central (Puy-de-Dôme)"
  },
  {
    "n": "Phonolite",
    "fam": "Ignée volcanique",
    "min": "Feldspathoïdes (néphéline, leucite) + Sanidine, pas de Quartz",
    "usage": "Engrais (potasse), revêtements",
    "gisement": "Massif central (Cantal), îles océaniques alcalines"
  },
  {
    "n": "Komatiite",
    "fam": "Ignée volcanique",
    "min": "Olivine + Pyroxène, texture en spinifex, SiO₂<45%",
    "usage": "Gisements de Ni-Cu-PGE associés",
    "gisement": "Principalement archéen (Barberton, Australie de l'Ouest) ; rares exceptions phanérozoïques (Gorgona, Colombie, Crétacé)"
  },
  {
    "n": "Grès",
    "fam": "Sédimentaire",
    "min": "Quartz (60-95%) + Feldspath + Fragments lithiques, ciment siliceux/calcaire",
    "usage": "Construction (grès des Vosges, grès de Fontainebleau), filtration eau",
    "gisement": "Grès des Vosges, Fontainebleau, Colorado (USA)"
  },
  {
    "n": "Arkose",
    "fam": "Sédimentaire",
    "min": ">25% Feldspath + Quartz, peu mature",
    "usage": "Matériaux de construction, étude des paléoenvironnements",
    "gisement": "Piedmonts d'érosion rapide de socles granitiques"
  },
  {
    "n": "Conglomérat",
    "fam": "Sédimentaire",
    "min": "Galets (Quartz, roches diverses) dans matrice sablo-argileuse + ciment",
    "usage": "Granulats, béton (historiquement)",
    "gisement": "Environnements alluviaux, deltas, côtes"
  },
  {
    "n": "Argilite",
    "fam": "Sédimentaire",
    "min": "Smectite, Illite, Kaolinite + Quartz fin, TiO₂",
    "usage": "Céramique, poterie, imperméabilisation (CIGÉO, stockage nucléaire)",
    "gisement": "Bassin de Paris (Callovien-Oxfordien, Bure)"
  },
  {
    "n": "Pélite",
    "fam": "Sédimentaire",
    "min": "Argiles + Quartz fin + Minéraux argileux + Matière organique",
    "usage": "Matière première des schistes argileux, tuiles, briques",
    "gisement": "Partout dans les bassins sédimentaires"
  },
  {
    "n": "Greywacke",
    "fam": "Sédimentaire",
    "min": "Quartz + Feldspath + Fragments lithiques dans matrice fine",
    "usage": "Granulats, étude des environnements turbiditiques",
    "gisement": "Séquences flysch (Alpes, Appalachiens)"
  },
  {
    "n": "Calcaire",
    "fam": "Sédimentaire",
    "min": "Calcite (CaCO₃) >50%, Dolomite, Quartz accessoire",
    "usage": "Ciment, chaux, agriculture, construction (pierre de taille)",
    "gisement": "Champagne, Bourgogne, Jura, Provence"
  },
  {
    "n": "Craie",
    "fam": "Sédimentaire",
    "min": "Calcite microcristalline (coccolithes) + Foraminifères, >95% CaCO₃",
    "usage": "Agriculture (amendement), anciennement peinture blanche",
    "gisement": "Bassin de Paris (Crétacé sup.), falaises d'Étretat"
  },
  {
    "n": "Calcaire récifal",
    "fam": "Sédimentaire",
    "min": "Calcite organogène (coraux, algues, mollusques), haute porosité",
    "usage": "Pierre de taille décorative, réservoir pétrolier (Moyen-Orient)",
    "gisement": "Récifs fossiles du Jurassique (Normandie, Portugal)"
  },
  {
    "n": "Dolomie",
    "fam": "Sédimentaire",
    "min": "Dolomite CaMg(CO₃)₂ >50%, parfois avec Calcite, Quartz",
    "usage": "Réfractaires industriels, fondant sidérurgie, réservoir pétrolier",
    "gisement": "Dolomites (Italie), Jura, Moyen-Orient"
  },
  {
    "n": "Silex",
    "fam": "Sédimentaire",
    "min": "Quartz cryptogranulaire (SiO₂ 97-99%), Calcédoine",
    "usage": "Outil préhistorique, empierrement de routes, allume-feux",
    "gisement": "Craie du Crétacé (Normandie, Sud de l'Angleterre)"
  },
  {
    "n": "Chert",
    "fam": "Sédimentaire",
    "min": "SiO₂ (quartz microcristallin, opale), radiolaires ou diatomées",
    "usage": "Roche indicatrice des environnements océaniques profonds",
    "gisement": "Jura rouge alpin, Apennins, fonds océaniques anciens"
  },
  {
    "n": "Travertin",
    "fam": "Sédimentaire",
    "min": "Calcite poreuse précipitée autour des sources",
    "usage": "Marbre décoratif (Colisée de Rome), revêtements intérieurs",
    "gisement": "Tivoli (Italie), Pamukkale (Turquie), sources thermales"
  },
  {
    "n": "Évaporite / Halite",
    "fam": "Sédimentaire",
    "min": "NaCl (halite) + Gypse + Anhydrite + Sylvite, dépôts d'évaporation",
    "usage": "Sel alimentaire, industrie chimique, stockage souterrain (gaz, pétrole)",
    "gisement": "Bassin de Paris (Trias), Alsace (potasse), Mer Morte"
  },
  {
    "n": "Charbon (houille)",
    "fam": "Sédimentaire",
    "min": "Macéraux : vitrinite + inertinite + liptinite, C>75%",
    "usage": "Énergie, coke sidérurgique, chimie",
    "gisement": "Nord-Pas-de-Calais, Lorraine, Sarre (Carbonifère)"
  },
  {
    "n": "Phosphorite",
    "fam": "Sédimentaire",
    "min": "Fluorapatite + Carbonate + Argile, P₂O₅ >15%",
    "usage": "Engrais (supraphosphate), industrie chimique",
    "gisement": "Maroc (Khouribga), Floride, Tunisie"
  },
  {
    "n": "Marbre",
    "fam": "Métamorphique",
    "min": "Calcite recristallisée + Dolomite, parfois Trémolite, Diopside",
    "usage": "Sculpture, revêtements, architecture (Carrare, Pentelique)",
    "gisement": "Carrare (Italie), Pentelique (Grèce), Vermont (USA)"
  },
  {
    "n": "Quartzite",
    "fam": "Métamorphique",
    "min": "Quartz recristallisé >90%, liant siliceux",
    "usage": "Réfractaires, revêtements extérieurs, granulats haute résistance",
    "gisement": "Bretagne (Armoricain), Massif central, Alpes"
  },
  {
    "n": "Schiste",
    "fam": "Métamorphique",
    "min": "Micas (Muscovite/Biotite) + Quartz + Chlorite, foliation développée",
    "usage": "Ardoise (toiture), dallage, revêtements",
    "gisement": "Ardennes, Anjou (Trélazé), Pays de Galles"
  },
  {
    "n": "Gneiss",
    "fam": "Métamorphique",
    "min": "Quartz + Feldspath + Biotite/Hornblende, alternance de lits clairs/sombres",
    "usage": "Granulats, revêtements, sous-bassement de barrages",
    "gisement": "Massif central, Alpes internes, boucliers précambriens"
  },
  {
    "n": "Amphibolite",
    "fam": "Métamorphique",
    "min": "Hornblende + Plagioclase, parfois Grenat",
    "usage": "Granulats, revêtements noirs décoratifs",
    "gisement": "Socles métamorphiques (Alpes, Massif central)"
  },
  {
    "n": "Micaschiste",
    "fam": "Métamorphique",
    "min": "Muscovite + Biotite + Quartz + Grenat, foliation très prononcée",
    "usage": "Ardoises fines, revêtements",
    "gisement": "Alpes, Massif armoricain, Pyrénées"
  },
  {
    "n": "Éclogite",
    "fam": "Métamorphique",
    "min": "Grenat (pyrope) + Jadéite (pyroxène) + Rutile, pas de Plagioclase",
    "usage": "Témoin de subduction profonde, gîtes de diamants (inclusions)",
    "gisement": "Alpes (Viso), Norvège, subduction fossile"
  },
  {
    "n": "Serpentinite",
    "fam": "Métamorphique",
    "min": "Serpentine (antigorite/chrysotile) + Magnétite, ex-péridotite altérée",
    "usage": "Revêtements (\"vert antique\"), source d'amiante (chrysotile)",
    "gisement": "Ophiolites (Alpes ligures, Oman)"
  },
  {
    "n": "Cornéenne",
    "fam": "Métamorphique",
    "min": "Minéraux variables (andalousite, cordiérite), texture homfelsique, sans foliation",
    "usage": "Granulats (dure), marqueur de l'auréole de contact",
    "gisement": "Auréoles de contact de plutons (Pyrénées, Cornouailles)"
  },
  {
    "n": "Mylonite",
    "fam": "Métamorphique",
    "min": "Grains très fins (dynamiquement recristallisés), foliation tectonique intense",
    "usage": "Indicateur de zones de cisaillement tectonique",
    "gisement": "Zones de failles majeures (San Andreas, zones de chevauchement)"
  }
];
