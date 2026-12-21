function renderBiblio() {
  const el = document.getElementById("biblio-content");
  if (!el) return;
  const _EN = state.lang === "en";

  const BIBLIO_FR = [
    {
      cat: "Géologie générale & planète Terre",
      icon: "🌍",
      refs: [
        {
          type: "📖",
          auteurs: "Allègre C.",
          titre: "Introduction à une histoire naturelle — La Terre à nu",
          ed: "Fayard, 2006",
          note: "Vulgarisation magistrale de la géologie terrestre par un géochimiste de référence.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Press F., Siever R., Grotzinger J., Jordan T.",
          titre: "Understanding Earth",
          ed: "W.H. Freeman, 7e éd. 2014",
          note: "Le manuel de référence mondial en géologie générale — clair, illustré, rigoureux.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Condie K.",
          titre: "Earth as an Evolving Planetary System",
          ed: "Elsevier, 3e éd. 2016",
          note: "Synthèse moderne de la géodynamique terrestre, de la croûte au noyau.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "USGS",
          titre: "Geology of the National Parks",
          ed: "USGS, en ligne",
          note: "Ressource en ligne de référence sur la géologie régionale américaine.",
          lien: "https://www.nps.gov/subjects/geology/index.htm",
        },
        {
          type: "📄",
          auteurs: "Tarbuck E., Lutgens F.",
          titre: "Earth: An Introduction to Physical Geology",
          ed: "Pearson, 13e éd. 2020",
          note: "Ouvrage introductif très pédagogique, avec schémas animés en ligne.",
          lien: "",
        },
      ],
    },
    {
      cat: "Pétrologie & minéralogie",
      icon: "🪨",
      refs: [
        {
          type: "📖",
          auteurs: "Deer W.A., Howie R.A., Zussman J.",
          titre: "An Introduction to the Rock-Forming Minerals",
          ed: "Longman, 3e éd. 2013",
          note: "La bible de la minéralogie des roches — Deer, Howie & Zussman (DHZ).",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Best M.G.",
          titre: "Igneous and Metamorphic Petrology",
          ed: "Blackwell, 2e éd. 2003",
          note: "Référence académique solide sur les roches ignées et métamorphiques.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Le Maître R.W. (éd.)",
          titre: "Igneous Rocks: A Classification and Glossary of Terms (IUGS)",
          ed: "Cambridge UP, 2e éd. 2002",
          note: "Classification officielle IUGS des roches ignées — QAPF et TAS.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Klein C., Dutrow B.",
          titre: "Manual of Mineral Science",
          ed: "Wiley, 23e éd. 2007",
          note: "Manuel de minéralogie de référence, successeur de Dana.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "Mindat.org",
          titre: "Mineralogy Database",
          ed: "en ligne",
          note: "Base de données mondiale des minéraux — propriétés, photos, localités.",
          lien: "https://www.mindat.org",
        },
        {
          type: "🌐",
          auteurs: "Webmineral.com",
          titre: "Mineralogy Database",
          ed: "en ligne",
          note: "Données cristallographiques et propriétés physiques des minéraux.",
          lien: "https://www.webmineral.com",
        },
      ],
    },
    {
      cat: "Géochimie & géochronologie",
      icon: "⚗️",
      refs: [
        {
          type: "📖",
          auteurs: "Faure G., Mensing T.M.",
          titre: "Isotopes: Principles and Applications",
          ed: "Wiley, 3e éd. 2005",
          note: "Référence de géochimie isotopique — datation, traceurs, cosmochimie.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "White W.M.",
          titre: "Geochemistry",
          ed: "Wiley-Blackwell, 2013",
          note: "Manuel de géochimie complet, du manteau aux océans.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Goldschmidt V.M.",
          titre: "Geochemistry",
          ed: "Oxford UP, 1954",
          note: "L'œuvre fondatrice de la géochimie moderne par son fondateur.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "GEOROC",
          titre: "Geochemistry of Rocks of the Oceans and Continents",
          ed: "MPI Mainz, en ligne",
          note: "Base de données géochimiques mondiale des roches volcaniques.",
          lien: "https://georoc.eu",
        },
        {
          type: "📄",
          auteurs: "Steiger R.H., Jäger E.",
          titre:
            "Subcommission on Geochronology: Convention on the use of decay constants",
          ed: "Earth Planet. Sci. Lett. 36, 1977",
          note: "Les constantes de désintégration radioactive de référence internationale.",
          lien: "",
        },
      ],
    },
    {
      cat: "Stratigraphie & paléontologie",
      icon: "⏳",
      refs: [
        {
          type: "📖",
          auteurs: "Gradstein F.M., Ogg J.G., Schmitz M., Ogg G. (éds)",
          titre: "The Geologic Time Scale 2020",
          ed: "Elsevier, 2020",
          note: "La référence absolue de l'échelle des temps géologiques — GTS2020.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Benton M.J.",
          titre: "Vertebrate Palaeontology",
          ed: "Blackwell, 4e éd. 2014",
          note: "Manuel de paléontologie des vertébrés, de référence internationale.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Prothero D.R.",
          titre: "Bringing Fossils to Life",
          ed: "Columbia UP, 3e éd. 2013",
          note: "Introduction complète à la paléontologie des invertébrés et vertébrés.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "ICS — International Commission on Stratigraphy",
          titre: "Chart stratigraphique internationale",
          ed: "en ligne",
          note: "La charte officielle et à jour de l'échelle des temps géologiques.",
          lien: "https://www.stratigraphy.org",
        },
        {
          type: "🌐",
          auteurs: "Paleobiology Database",
          titre: "PBDB — Fossil Occurrences",
          ed: "en ligne",
          note: "Base de données mondiale des occurrences fossiles, librement accessible.",
          lien: "https://paleobiodb.org",
        },
        {
          type: "📄",
          auteurs: "Alroy J. et al.",
          titre:
            "Phanerozoic trends in the global diversity of marine invertebrates",
          ed: "Science 321, 2008",
          note: "Réévaluation quantitative de la biodiversité du Phanérozoïque.",
          lien: "",
        },
      ],
    },
    {
      cat: "Géologie structurale & tectonique",
      icon: "🌋",
      refs: [
        {
          type: "📖",
          auteurs: "Twiss R.J., Moores E.M.",
          titre: "Structural Geology",
          ed: "W.H. Freeman, 2e éd. 2007",
          note: "Le manuel de référence en géologie structurale — de la faille au prisme d'accrétion.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Davis G.H., Reynolds S.J., Kluth C.",
          titre: "Structural Geology of Rocks and Regions",
          ed: "Wiley, 3e éd. 2011",
          note: "Complet et bien illustré, idéal pour la cartographie et les coupes.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Kearey P., Klepeis K., Vine F.",
          titre: "Global Tectonics",
          ed: "Wiley-Blackwell, 3e éd. 2009",
          note: "Tectonique des plaques à l'échelle mondiale — dorsales, subductions, collisions.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Hess H.H.",
          titre: "History of ocean basins",
          ed: "in Petrologic Studies (Engel et al. éds), GSA, 1962",
          note: "L'article fondateur de l'expansion des fonds océaniques.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Vine F.J., Matthews D.H.",
          titre: "Magnetic anomalies over oceanic ridges",
          ed: "Nature 199, 1963",
          note: "La preuve magnétique de l'expansion océanique — révolution de la tectonique.",
          lien: "",
        },
      ],
    },
    {
      cat: "Hydrogéologie & ressources en eau",
      icon: "💧",
      refs: [
        {
          type: "📖",
          auteurs: "Fetter C.W.",
          titre: "Applied Hydrogeology",
          ed: "Pearson, 4e éd. 2001",
          note: "Le manuel de référence mondial en hydrogéologie quantitative.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Marsily G. de",
          titre: "Hydrogéologie quantitative",
          ed: "Masson, 1981",
          note: "La référence française classique — encore très utilisée pour sa rigueur mathématique.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Custodio E., Llamas M.R.",
          titre: "Hidrología Subterránea",
          ed: "Omega, 2e éd. 1983",
          note: "Référence internationale majeure en hydrogéologie, traduite partiellement.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "BRGM",
          titre: "Infoterre — portail de données hydrogéologiques",
          ed: "en ligne",
          note: "Accès aux données du sous-sol français : forages, aquifères, qualité des eaux.",
          lien: "https://infoterre.brgm.fr",
        },
        {
          type: "🌐",
          auteurs: "USGS Water Resources",
          titre: "National Water Information System",
          ed: "en ligne",
          note: "Données hydrologiques américaines en temps réel et historiques.",
          lien: "https://waterdata.usgs.gov",
        },
        {
          type: "📄",
          auteurs: "Theis C.V.",
          titre:
            "The relation between the lowering of the piezometric surface and the rate and duration of discharge of a well",
          ed: "Trans. AGU 16, 1935",
          note: "L'article fondateur de l'hydrogéologie quantitative — méthode de Theis.",
          lien: "",
        },
      ],
    },
    {
      cat: "Géologie pétrolière & réservoirs",
      icon: "🛢",
      refs: [
        {
          type: "📖",
          auteurs: "Selley R.C.",
          titre: "Elements of Petroleum Geology",
          ed: "Elsevier, 3e éd. 2014",
          note: "Introduction complète à la géologie pétrolière — systèmes, réservoirs, pièges.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Miall A.D.",
          titre: "The Geology of Stratigraphic Sequences",
          ed: "Springer, 2e éd. 2010",
          note: "Référence en stratigraphie séquentielle et bassins sédimentaires.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Tissot B.P., Welte D.H.",
          titre: "Petroleum Formation and Occurrence",
          ed: "Springer, 2e éd. 1984",
          note: "La référence classique sur la genèse des hydrocarbures et la maturation organique.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Rider M., Kennedy M.",
          titre: "The Geological Interpretation of Well Logs",
          ed: "Rider-French Consulting, 3e éd. 2011",
          note: "Référence incontournable pour l'interprétation des diagraphies de puits.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Magoon L.B., Dow W.G.",
          titre: "The petroleum system — from source to trap",
          ed: "AAPG Memoir 60, 1994",
          note: "Définition formelle du concept de système pétrolier.",
          lien: "",
        },
      ],
    },
    {
      cat: "Ressources minérales & mines",
      icon: "⛏",
      refs: [
        {
          type: "📖",
          auteurs: "Evans A.M.",
          titre: "Ore Geology and Industrial Minerals",
          ed: "Blackwell, 3e éd. 1993",
          note: "Introduction classique à la géologie économique et aux gisements métallifères.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Pirajno F.",
          titre: "Hydrothermal Mineral Deposits",
          ed: "Springer, 2009",
          note: "Référence complète sur les minéralisations hydrothermales — VMS, porphyres, épithermaux.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Sinclair A.J., Blackwell G.H.",
          titre: "Applied Mineral Inventory Estimation",
          ed: "Cambridge UP, 2002",
          note: "Méthodes d'estimation des ressources minières — géostatistique appliquée.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "USGS Mineral Resources",
          titre: "Mineral Resources Data System (MRDS)",
          ed: "en ligne",
          note: "Base de données mondiale des gisements minéraux.",
          lien: "https://mrdata.usgs.gov",
        },
        {
          type: "📄",
          auteurs: "Kesler S.E., Simon A.C.",
          titre: "Mineral Resources, Economics and the Environment",
          ed: "Cambridge UP, 2e éd. 2015",
          note: "Géologie économique et enjeux environnementaux — incluant les minerais critiques.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "AIE — Agence Internationale de l'Énergie",
          titre: "Critical Minerals Report 2023",
          ed: "IEA, en ligne",
          note: "Rapport annuel sur les minerais critiques pour la transition énergétique.",
          lien: "https://www.iea.org/reports/critical-minerals-market-review-2023",
        },
      ],
    },
    {
      cat: "Géotechnique & risques naturels",
      icon: "⚠️",
      refs: [
        {
          type: "📖",
          auteurs: "Craig R.F.",
          titre: "Craig's Soil Mechanics",
          ed: "CRC Press, 9e éd. 2017",
          note: "Le manuel de mécanique des sols le plus utilisé en ingénierie géotechnique.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Das B.M.",
          titre: "Principles of Geotechnical Engineering",
          ed: "Cengage, 9e éd. 2018",
          note: "Introduction complète à la géotechnique — essais, fondations, tassements.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Fell R., MacGregor P., Stapledon D., Bell G.",
          titre: "Geotechnical Engineering of Dams",
          ed: "CRC Press, 2e éd. 2015",
          note: "Référence internationale sur la géotechnique des barrages.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "BRGM — Géorisques",
          titre: "Portail national des risques naturels",
          ed: "en ligne",
          note: "Cartographie des risques naturels en France — PPR, aléas, événements historiques.",
          lien: "https://www.georisques.gouv.fr",
        },
        {
          type: "📄",
          auteurs: "Bieniawski Z.T.",
          titre: "Engineering Rock Mass Classifications",
          ed: "Wiley, 1989",
          note: "Système RMR de classification des massifs rocheux — référence mondiale.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Barton N., Lien R., Lunde J.",
          titre:
            "Engineering classification of rock masses for the design of tunnel support",
          ed: "Rock Mechanics 6(4), 1974",
          note: "Système Q de Barton — classification des massifs pour les tunnels.",
          lien: "",
        },
      ],
    },
    {
      cat: "Géophysique & télédétection",
      icon: "📡",
      refs: [
        {
          type: "📖",
          auteurs: "Sheriff R.E., Geldart L.P.",
          titre: "Exploration Seismology",
          ed: "Cambridge UP, 2e éd. 1995",
          note: "La référence de la sismique d'exploration — théorie et applications pétrolières.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Telford W.M., Geldart L.P., Sheriff R.E.",
          titre: "Applied Geophysics",
          ed: "Cambridge UP, 2e éd. 1990",
          note: "Traité complet de géophysique appliquée — gravimétrie, magnétique, électrique, sismique.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Jensen J.R.",
          titre: "Remote Sensing of the Environment",
          ed: "Pearson, 2e éd. 2007",
          note: "Manuel de référence en télédétection optique et thermique.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "ESA Copernicus",
          titre: "Open Access Hub — Données Sentinel",
          ed: "en ligne",
          note: "Portail d'accès libre aux images Sentinel-1, 2, 3, 5P.",
          lien: "https://scihub.copernicus.eu",
        },
        {
          type: "🌐",
          auteurs: "USGS Earth Explorer",
          titre: "Archives Landsat et données satellitaires",
          ed: "en ligne",
          note: "Accès libre aux archives Landsat depuis 1972 et aux données multi-capteurs.",
          lien: "https://earthexplorer.usgs.gov",
        },
      ],
    },
    {
      cat: "Paléoclimatologie & changement climatique",
      icon: "🌡",
      refs: [
        {
          type: "📖",
          auteurs: "Bradley R.S.",
          titre: "Paleoclimatology: Reconstructing Climates of the Quaternary",
          ed: "Elsevier, 3e éd. 2015",
          note: "Référence complète sur les méthodes et archives paléoclimatiques.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Ruddiman W.F.",
          titre: "Earth's Climate: Past and Future",
          ed: "W.H. Freeman, 3e éd. 2013",
          note: "Synthèse pédagogique des variations climatiques passées et futures.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "NOAA Paleoclimatology",
          titre: "World Data Service for Paleoclimatology",
          ed: "en ligne",
          note: "Archives mondiales des données paléoclimatiques (carottes, spéléothèmes, coraux).",
          lien: "https://www.ncdc.noaa.gov/data-access/paleoclimatology-data",
        },
        {
          type: "📄",
          auteurs: "Lisiecki L.E., Raymo M.E.",
          titre:
            "A Pliocene-Pleistocene stack of 57 globally distributed benthic δ18O records",
          ed: "Paleoceanography 20, 2005",
          note: "La courbe LR04 — référence mondiale des cycles glaciaires du Pléistocène.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "EPICA Community Members",
          titre: "Eight glacial cycles from an Antarctic ice core",
          ed: "Nature 429, 2004",
          note: "Les 800 000 ans de CO₂ et température enregistrés dans la glace d'EPICA Dome C.",
          lien: "",
        },
      ],
    },
    {
      cat: "Manuels en français — Prépa & L1",
      icon: "🇫🇷",
      refs: [
        {
          type: "📖",
          auteurs: "Foucault A., Raoult J.F.",
          titre: "Dictionnaire de Géologie",
          ed: "Dunod, 8e éd. 2014",
          note: "Le dictionnaire de référence en français.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Renard M., Lagabrielle Y., Martin E.",
          titre: "Éléments de Géologie",
          ed: "Dunod, 16e éd. 2018",
          note: "Le manuel universitaire français le plus complet — de la minéralogie à la géodynamique.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Cuvelier G. et al.",
          titre: "Géologie — Classes préparatoires BCPST",
          ed: "Belin, 2e éd. 2017",
          note: "Référence pour les prépa BCPST — programme complet avec rigueur.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Gélard J.P., Colchen M.",
          titre: "Introduction à la géologie",
          ed: "Masson, 1997",
          note: "Classique français de géologie structurale, encore très utilisé.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Boulvain F., Coen-Aubert M.",
          titre: "Géologie sédimentaire",
          ed: "Presses Univ. Liège, 2013",
          note: "Manuel complet en français sur la sédimentologie — en libre accès.",
          lien: "https://orbi.uliege.be/handle/2268/158589",
        },
        {
          type: "📖",
          auteurs: "Nicolas A.",
          titre: "Principes de Tectonique",
          ed: "Masson, 1995",
          note: "Introduction classique à la tectonique des plaques en français.",
          lien: "",
        },
      ],
    },
    {
      cat: "Revues scientifiques à connaître",
      icon: "📰",
      refs: [
        {
          type: "📄",
          auteurs: "Société Géologique de France",
          titre: "BSGF — Bulletin de la Société Géologique de France",
          ed: "EDP Sciences",
          note: "Principale revue de géologie en français — accès ouvert pour les articles anciens.",
          lien: "https://www.bsgf.fr",
        },
        {
          type: "📄",
          auteurs: "BRGM & SGF",
          titre: "Géochronique",
          ed: "BRGM, trimestriel",
          note: "Magazine de vulgarisation de haut niveau sur les géosciences françaises et mondiales.",
          lien: "https://www.brgm.fr/fr/publications-ouvrages/geochroniquejournal",
        },
        {
          type: "📄",
          auteurs: "Mineralogical Society of America",
          titre: "Elements",
          ed: "MSA, bimestriel",
          note: "Revue de synthèse thématique en géosciences — articles accessibles et de grande qualité.",
          lien: "https://elementsmagazine.org",
        },
        {
          type: "📄",
          auteurs: "Geological Society of America",
          titre: "Geology",
          ed: "GSA, mensuel",
          note: "Lettres géologiques courtes et percutantes — idéal pour suivre l'actualité scientifique.",
          lien: "https://pubs.geoscienceworld.org/gsa/geology",
        },
        {
          type: "📄",
          auteurs: "European Geosciences Union",
          titre: "Solid Earth / HESS",
          ed: "EGU, open access",
          note: "Revues EGU entièrement en accès ouvert — géologie et hydrologie de référence.",
          lien: "https://www.solid-earth.net",
        },
        {
          type: "📄",
          auteurs: "AAPG",
          titre: "AAPG Bulletin",
          ed: "AAPG, mensuel",
          note: "Référence internationale en géologie pétrolière et sédimentologie de bassin.",
          lien: "https://pubs.aapg.org/bulletin",
        },
      ],
    },
    {
      cat: "Podcasts & chaînes vidéo",
      icon: "🎙",
      refs: [
        {
          type: "🌐",
          auteurs: "SGF",
          titre: "Les podcasts de la Société Géologique de France",
          ed: "Spotify / Apple",
          note: "Conférences et actualités géoscientifiques par les géologues français.",
          lien: "https://www.sgf.fr/fr/actions/podcasts.html",
        },
        {
          type: "🌐",
          auteurs: "BRGM",
          titre: "Dessous des terres — Podcast BRGM",
          ed: "Spotify / Deezer",
          note: "Le BRGM explore les ressources, risques et enjeux du sous-sol français.",
          lien: "https://www.brgm.fr/fr/publications-ouvrages/podcast",
        },
        {
          type: "🌐",
          auteurs: "AGU",
          titre: "Third Pod from the Sun",
          ed: "AGU, Spotify / Apple",
          note: "Entretiens avec des géoscientifiques sur leurs recherches et parcours.",
          lien: "https://thirdpodfromthesun.com",
        },
        {
          type: "🌐",
          auteurs: "CNRS Images",
          titre: "Chaîne YouTube CNRS",
          ed: "YouTube",
          note: "Documentaires scientifiques de qualité sur les géosciences, la tectonique et l'environnement.",
          lien: "https://www.youtube.com/@cnrsofficiellen",
        },
      ],
    },
    {
      cat: "Ressources en ligne — Formation & outils",
      icon: "🎓",
      refs: [
        {
          type: "🌐",
          auteurs: "BRGM",
          titre: "Infoterre, BSS (Banque du Sous-Sol), Géorisques",
          ed: "en ligne",
          note: "L'ensemble des portails de données géoscientifiques français (BRGM).",
          lien: "https://www.brgm.fr",
        },
        {
          type: "🌐",
          auteurs: "GeoLearning — MIT OpenCourseWare",
          titre: "Earth, Atmospheric and Planetary Sciences",
          ed: "MIT, en ligne",
          note: "Cours universitaires MIT en géosciences librement accessibles.",
          lien: "https://ocw.mit.edu/course-lists/earth-atmospheric-and-planetary-sciences/",
        },
        {
          type: "🌐",
          auteurs: "Seismic Portal EMSC",
          titre: "European Mediterranean Seismological Centre",
          ed: "en ligne",
          note: "Sismicité en temps réel en Europe et Méditerranée.",
          lien: "https://www.emsc-csem.org",
        },
        {
          type: "🌐",
          auteurs: "IRIS — Incorporated Research Institutions for Seismology",
          titre: "Earthquake Browser & Seismic Monitor",
          ed: "en ligne",
          note: "Sismicité mondiale et pédagogie sur les ondes sismiques.",
          lien: "https://www.iris.edu",
        },
        {
          type: "🌐",
          auteurs: "GeoMapApp (LDEO)",
          titre: "Marine geology & geophysics data viewer",
          ed: "en ligne",
          note: "Visualisation de la topographie des fonds marins, données géochimiques et géophysiques.",
          lien: "https://www.geomapapp.org",
        },
        {
          type: "🌐",
          auteurs: "Copernicus Land Service",
          titre: "Corine Land Cover & données thématiques",
          ed: "en ligne",
          note: "Données d'occupation du sol et cartographie thématique européenne.",
          lien: "https://land.copernicus.eu",
        },
        {
          type: "🌐",
          auteurs: "PANGAEA",
          titre: "Publisher for Earth & Environmental Science",
          ed: "en ligne",
          note: "Référentiel de données géoscientifiques ouvertes — carottes, géochimie, sédiments.",
          lien: "https://www.pangaea.de",
        },
        {
          type: "🌐",
          auteurs: "UniLaSalle Beauvais",
          titre: "Ressources pédagogiques géosciences",
          ed: "en ligne",
          note: "Portail de ressources internes UniLaSalle — à consulter sur l'ENT.",
          lien: "https://www.unilasalle.fr",
        },
      ],
    },
    {
      cat: "Manuels français — Prépa & L1/L2",
      icon: "🇫🇷",
      refs: [
        {
          type: "📖",
          auteurs: "Foucault A., Raoult J.-F.",
          titre: "Dictionnaire de géologie",
          ed: "Dunod, 8e éd. 2014",
          note: "Le dictionnaire de référence en français — définitions rigoureuses, schémas clairs. Indispensable.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Cuvelier G.",
          titre: "Géologie — cours et exercices résolus (BCPST)",
          ed: "Dunod, 2018",
          note: "Prépa BCPST — couvre stratigraphie, tectonique, pétrologie et géodynamique avec exercices.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Renard M., Lagabrielle Y., Martin E., de Rafélis M.",
          titre: "Éléments de géologie",
          ed: "Dunod, 16e éd. 2018",
          note: "Le manuel universitaire français de référence — L1 à L3, complet et très bien illustré.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Mattauer M.",
          titre: "Ce que disent les pierres",
          ed: "Belin, 2002",
          note: "Vulgarisation scientifique de haut niveau sur la tectonique des plaques et la déformation.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Dercourt J., Paquet J.",
          titre: "Géologie — objets, méthodes et modèles",
          ed: "Dunod, 12e éd. 2007",
          note: "Manuel classique des classes préparatoires aux grandes écoles françaises.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Pellerin J., Helluin M.",
          titre: "Les roches et leur observation",
          ed: "Belin, 2009",
          note: "Identification des roches sur le terrain et en lame mince — idéal pour les débutants.",
          lien: "",
        },
      ],
    },
    {
      cat: "Podcasts & médias géosciences",
      icon: "🎙",
      refs: [
        {
          type: "🌐",
          auteurs: "Société Géologique de France",
          titre: "Géosciences en baladodiffusion — SGF Podcast",
          ed: "SGF, en ligne",
          note: "Entretiens avec des géoscientifiques français sur leurs recherches et leurs métiers.",
          lien: "https://www.sgfpodcast.fr",
        },
        {
          type: "🌐",
          auteurs: "BRGM",
          titre: "BRGM Podcast — Les géosciences pour la société",
          ed: "BRGM, en ligne",
          note: "Décryptage des grands enjeux géologiques (eau, risques, énergie) par les experts du BRGM.",
          lien: "https://podcast.ausha.co/brgm",
        },
        {
          type: "🌐",
          auteurs: "AGU — American Geophysical Union",
          titre: "Third Pod from the Sun",
          ed: "AGU, en ligne",
          note: "Podcast des géosciences en anglais — histoires de découvertes et de chercheurs, accessible.",
          lien: "https://thirdpodfromthesun.com",
        },
        {
          type: "🌐",
          auteurs: "CNRS",
          titre: "Cambrousse — le podcast terrain du CNRS",
          ed: "CNRS, en ligne",
          note: "Récits de terrain de chercheurs CNRS en géosciences, biologie et environnement.",
          lien: "https://www.cnrs.fr/fr/podcast/cambrousse",
        },
        {
          type: "🌐",
          auteurs: "Météo-France / ONERC",
          titre: "Le Podcast Climat",
          ed: "en ligne",
          note: "Décryptage scientifique des enjeux climatiques — complémentaire aux géosciences.",
          lien: "https://meteofrance.com/actualites-et-dossiers/comprendre-le-climat/podcast-climat",
        },
      ],
    },
    {
      cat: "Fossiles & Paléontologie",
      icon: "🦕",
      refs: [
        {
          type: "📖",
          auteurs: "Benton M.J.",
          titre: "Vertebrate Palaeontology",
          ed: "Wiley-Blackwell, 4e éd. 2014",
          note: "Manuel de référence en paléontologie des vertébrés — des poissons aux mammifères, avec phylogénèse et contexte stratigraphique.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Prothero D.R.",
          titre: "Bringing Fossils to Life",
          ed: "Columbia UP, 3e éd. 2013",
          note: "Introduction complète à la paléontologie des invertébrés et vertébrés — taphonomie, systématique, phylogénie.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Clarkson E.N.K.",
          titre: "Invertebrate Palaeontology and Evolution",
          ed: "Blackwell, 4e éd. 1998",
          note: "Manuel classique sur la paléontologie des invertébrés marins — trilobites, brachiopodes, céphalopodes.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Raup D.M., Sepkoski J.J.",
          titre: "Mass extinctions in the marine fossil record",
          ed: "Science 215, 1982",
          note: "Article fondateur identifiant les Big Five extinctions en masse du Phanérozoïque.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Alvarez W. et al.",
          titre:
            "Extraterrestrial cause for the Cretaceous-Tertiary extinction",
          ed: "Science 208, 1980",
          note: "L'article proposant l'impact météoritique comme cause de l'extinction K-Pg — révolution en paléontologie.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "Paleobiology Database",
          titre: "PBDB — Fossil Occurrences",
          ed: "en ligne",
          note: "Base de données mondiale des occurrences fossiles du Phanérozoïque — librement accessible.",
          lien: "https://paleobiodb.org",
        },
        {
          type: "🌐",
          auteurs: "Fossilworks",
          titre: "Interface Paleobiology Database",
          ed: "en ligne",
          note: "Interface publique de la PBDB — recherche par taxon, période, localité.",
          lien: "https://fossilworks.org",
        },
      ],
    },
    {
      cat: "Volcanisme & Géodynamique",
      icon: "🌋",
      refs: [
        {
          type: "📖",
          auteurs: "Cas R.A.F., Wright J.V.",
          titre: "Volcanic Successions — Modern and Ancient",
          ed: "Chapman & Hall, 1987",
          note: "Référence complète sur la volcanologie : types d'éruptions, dépôts pyroclastiques, environnements.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Schmincke H.-U.",
          titre: "Volcanism",
          ed: "Springer, 2004",
          note: "Synthèse moderne de la volcanologie physique et chimique — du magma aux risques.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Turcotte D.L., Schubert G.",
          titre: "Geodynamics",
          ed: "Cambridge UP, 3e éd. 2014",
          note: "Manuel de référence en géodynamique quantitative — tectonique, chaleur, gravité, isostasie.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Morgan W.J.",
          titre: "Rises, trenches, great faults and crustal blocks",
          ed: "J. Geophys. Res. 73, 1968",
          note: "L'article fondateur des points chauds et des plaques rigides — avec Hess et McKenzie, pilier de la tectonique des plaques.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "Smithsonian Institution",
          titre: "Global Volcanism Program",
          ed: "en ligne",
          note: "Base de données de tous les volcans actifs et leur histoire éruptive — suivi en temps réel.",
          lien: "https://volcano.si.edu",
        },
        {
          type: "🌐",
          auteurs: "IPGP",
          titre: "Observatoires volcanologiques français",
          ed: "en ligne",
          note: "OVPF (Réunion), OVSG (Guadeloupe), OVSM (Martinique) — surveillance et bulletins.",
          lien: "https://www.ipgp.fr",
        },
      ],
    },
    {
      cat: "Glaciologie & Paléoclimats quaternaires",
      icon: "🧊",
      refs: [
        {
          type: "📖",
          auteurs: "Bradley R.S.",
          titre: "Paleoclimatology: Reconstructing Climates of the Quaternary",
          ed: "Elsevier, 3e éd. 2015",
          note: "Référence complète sur les méthodes et archives paléoclimatiques — carottes, pollens, coraux, spéléothèmes.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Lowe J.J., Walker M.J.C.",
          titre: "Reconstructing Quaternary Environments",
          ed: "Routledge, 3e éd. 2014",
          note: "Méthodes de reconstitution des environnements quaternaires — glaciations, interglaciaires, datation.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "Lisiecki L.E., Raymo M.E.",
          titre: "A Plio-Pleistocene stack of 57 benthic δ18O records",
          ed: "Paleoceanography 20, 2005",
          note: "La courbe LR04 — référence mondiale des cycles glaciaires du Pléistocène par les foraminifères benthiques.",
          lien: "",
        },
        {
          type: "📄",
          auteurs: "EPICA Community Members",
          titre: "Eight glacial cycles from an Antarctic ice core",
          ed: "Nature 429, 2004",
          note: "800 000 ans de CO₂ et température enregistrés dans la glace d'EPICA Dome C — preuve des cycles de Milankovitch.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "WGMS",
          titre: "World Glacier Monitoring Service",
          ed: "en ligne",
          note: "Suivi et base de données des glaciers mondiaux depuis 1894 — accès libre aux données de variation de volume.",
          lien: "https://wgms.ch",
        },
        {
          type: "🌐",
          auteurs: "NOAA Paleoclimatology",
          titre: "World Data Service for Paleoclimatology",
          ed: "en ligne",
          note: "Archives mondiales de données paléoclimatiques — carottes de glace, spéléothèmes, coraux, pollens.",
          lien: "https://www.ncdc.noaa.gov/data-access/paleoclimatology-data",
        },
      ],
    },
    {
      cat: "Géochimie & Minéralogie analytique",
      icon: "⚗️",
      refs: [
        {
          type: "📖",
          auteurs: "Deer W.A., Howie R.A., Zussman J.",
          titre: "An Introduction to the Rock-Forming Minerals",
          ed: "Longman, 3e éd. 2013",
          note: "La bible de la minéralogie des roches — DHZ : référence exhaustive sur les minéraux silicatés.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Klein C., Dutrow B.",
          titre: "Manual of Mineral Science",
          ed: "Wiley, 23e éd. 2007",
          note: "Manuel de minéralogie de référence mondiale, successeur du Dana — cristallographie, propriétés physiques.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Rollinson H.",
          titre:
            "Using Geochemical Data: Evaluation, Presentation, Interpretation",
          ed: "Longman, 1993",
          note: "Guide pratique de l'interprétation des données géochimiques — diagrammes, normalisation, discrimination.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "Mindat.org",
          titre: "Mineralogy Database",
          ed: "en ligne",
          note: "Base de données mondiale des minéraux : propriétés physiques, cristallographie, photos, localités.",
          lien: "https://www.mindat.org",
        },
        {
          type: "🌐",
          auteurs: "RRUFF Project",
          titre: "Raman & IR Spectra Database",
          ed: "en ligne",
          note: "Spectres Raman et infrarouge de référence pour l'identification des minéraux — Université d'Arizona.",
          lien: "https://rruff.info",
        },
        {
          type: "🌐",
          auteurs: "Webmineral.com",
          titre: "Crystallographic Mineral Data",
          ed: "en ligne",
          note: "Données cristallographiques et propriétés physiques des minéraux — utile pour l'identification.",
          lien: "https://www.webmineral.com",
        },
      ],
    },
    {
      cat: "Volcanologie & Géodynamique",
      icon: "🌋",
      refs: [
        {
          type: "📖",
          auteurs: "Sigurdsson H. et al.",
          titre: "Encyclopedia of Volcanoes",
          ed: "Academic Press, 2e éd. 2015",
          note: "Référence encyclopédique mondiale sur le volcanisme — processus, types, risques.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Francis P., Oppenheimer C.",
          titre: "Volcanoes",
          ed: "Oxford UP, 2e éd. 2004",
          note: "Manuel accessible et complet sur la volcanologie — phénomènes, risques, surveillance.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "Global Volcanism Program",
          titre: "Smithsonian Institution — Volcanoes of the World",
          ed: "Smithsonian, en ligne",
          note: "Base de données mondiale des volcans actifs, en éruption et holocene.",
          lien: "https://volcano.si.edu",
        },
        {
          type: "🌐",
          auteurs: "OVSG-IPGP",
          titre: "Observatoire Volcanologique de Guadeloupe",
          ed: "IPGP, en ligne",
          note: "Surveillance en temps réel de la Soufrière de Guadeloupe — données et bulletins.",
          lien: "https://www.ipgp.fr/fr/ovsg",
        },
        {
          type: "📄",
          auteurs: "Le Bas M.J. et al.",
          titre:
            "A chemical classification of volcanic rocks based on the total alkali-silica content",
          ed: "J. Petrol. 27(3), 1986",
          note: "Diagramme TAS de classification des roches volcaniques — référence internationale IUGS.",
          lien: "",
        },
      ],
    },
    {
      cat: "Géomécanique & Géotechnique avancée",
      icon: "🏗",
      refs: [
        {
          type: "📖",
          auteurs: "Hoek E., Bray J.W.",
          titre: "Rock Slope Engineering",
          ed: "Institution of Mining and Metallurgy, 4e éd. 2005",
          note: "Référence mondiale pour la stabilité des talus rocheux — méthodes de calcul et cas pratiques.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Terzaghi K., Peck R.B., Mesri G.",
          titre: "Soil Mechanics in Engineering Practice",
          ed: "Wiley, 3e éd. 1996",
          note: "Le classique de la mécanique des sols par Terzaghi — consolidation, capacité portante, tassement.",
          lien: "",
        },
        {
          type: "📖",
          auteurs: "Barton N.",
          titre: "Rock Quality, Seismic Velocity, Attenuation and Anisotropy",
          ed: "Taylor & Francis, 2006",
          note: "Relation entre qualité du massif rocheux (Q-system) et propriétés sismiques.",
          lien: "",
        },
        {
          type: "🌐",
          auteurs: "Rocscience",
          titre: "RS2, Slide, Unwedge — logiciels géotechnique",
          ed: "Rocscience, en ligne",
          note: "Suite logicielle professionnelle de référence pour la géotechnique (versions étudiant disponibles).",
          lien: "https://www.rocscience.com",
        },
        {
          type: "📄",
          auteurs: "Hoek E., Brown E.T.",
          titre: "Empirical strength criterion for rock masses",
          ed: "J. Geotech. Eng. ASCE 106, 1980",
          note: "Critère de rupture de Hoek-Brown — référence mondiale pour la résistance des massifs rocheux.",
          lien: "",
        },
      ],
    },
  ];
  const BIBLIO =
    _EN && window.BIBLIO_STRUCT_EN ? window.BIBLIO_STRUCT_EN : BIBLIO_FR;

  const TYPE_ICONS = _EN
    ? { "📖": "Book", "📄": "Article", "🌐": "Web" }
    : { "📖": "Ouvrage", "📄": "Article", "🌐": "Web" };
  const TYPE_COLORS = { "📖": "#5c3d1e", "📄": "#2c6e8a", "🌐": "#4a7c59" };

  const filterBar = `
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px;align-items:center">
  <span style="font-size:.72rem;color:var(--muted);margin-right:4px">${_EN ? "Filter:" : "Filtrer :"}</span>
  ${Object.entries(TYPE_ICONS)
    .map(
      ([k, v]) => `
    <button onclick="_biblioFilter='${k}';renderBiblio()"
      style="padding:4px 12px;border:1px solid ${TYPE_COLORS[k]};background:transparent;color:${TYPE_COLORS[k]};font-size:.72rem;cursor:pointer;font-family:inherit">
      ${k} ${v}
    </button>`,
    )
    .join("")}
  <button onclick="_biblioFilter='all';renderBiblio()"
    style="padding:4px 12px;border:1px solid var(--border);background:transparent;color:var(--muted);font-size:.72rem;cursor:pointer;font-family:inherit">
    ${_EN ? "All" : "Tout"}
  </button>
</div>`;

  let html = filterBar;

  BIBLIO.forEach((cat) => {
    const refs =
      _biblioFilter === "all"
        ? cat.refs
        : cat.refs.filter((r) => r.type === _biblioFilter);
    if (!refs.length) return;
    html += `<div style="margin-bottom:24px">
<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;border-bottom:2px solid var(--border);padding-bottom:8px">
<span style="font-size:1.3rem">${cat.icon}</span>
<span style="font-family:'Playfair Display',serif;font-size:1rem;font-weight:700;color:var(--ink)">${cat.cat}</span>
<span style="font-family:'JetBrains Mono',monospace;font-size:.65rem;color:var(--muted);margin-left:auto">${refs.length} ${_EN ? "ref." : "réf."}</span>
</div>
<div style="display:flex;flex-direction:column;gap:8px">
${refs
  .map(
    (r) => `
<div style="background:var(--card-bg);border:1px solid var(--lt-border);border-left:3px solid ${TYPE_COLORS[r.type] || "var(--border)"};padding:12px 14px">
<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:4px">
<span title="${TYPE_ICONS[r.type] || ""}" style="font-size:1rem;flex-shrink:0">${r.type}</span>
<div style="flex:1">
<div style="font-family:'Playfair Display',serif;font-size:.88rem;font-weight:700;color:var(--ink)">${r.titre}</div>
<div style="font-size:.72rem;color:var(--muted);margin-top:2px">${r.auteurs} — <em>${r.ed}</em></div>
</div>
${r.lien ? `<a href="${r.lien}" target="_blank" rel="noopener" style="flex-shrink:0;font-size:.65rem;color:var(--gold);border:1px solid var(--gold);padding:3px 8px;text-decoration:none;white-space:nowrap">↗ ${_EN ? "Access" : "Accès"}</a>` : ""}
</div>
<div style="font-size:.75rem;color:var(--muted);font-style:italic;padding-left:28px">${r.note}</div>
</div>`,
  )
  .join("")}
</div>
</div>`;
  });

  el.innerHTML = html;
}

// ════════ CARTE MONDIALE DES RESSOURCES ════════
