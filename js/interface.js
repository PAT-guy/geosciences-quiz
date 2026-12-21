function openSB() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sb-overlay").style.display = "block";
  var b = document.getElementById("burger-btn");
  if (b) b.setAttribute("aria-expanded", "true");
}
function closeSB() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sb-overlay").style.display = "none";
  var b = document.getElementById("burger-btn");
  if (b) b.setAttribute("aria-expanded", "false");
}
function toggleSidebar() {
  var s = document.getElementById("sidebar");
  if (window.innerWidth <= 768) {
    if (s.classList.contains("open")) closeSB();
    else openSB();
  } else {
    s.classList.toggle("collapsed");
    try {
      localStorage.setItem(
        "sidebarCollapsed",
        s.classList.contains("collapsed") ? "1" : "0",
      );
    } catch (e) {}
    var b = document.getElementById("burger-btn");
    if (b)
      b.setAttribute(
        "aria-expanded",
        s.classList.contains("collapsed") ? "false" : "true",
      );
  }
}
(function () {
  var _go = go;
  window.go = function (sec) {
    _go(sec);
    document.querySelectorAll(".nb").forEach(function (b) {
      b.classList.remove("active");
    });
    var a = document.getElementById("nb-" + sec);
    if (a) a.classList.add("active");
    if (window.innerWidth < 769) closeSB();
    if (typeof translateNode === "function")
      translateNode(document.querySelector(".content-area"));
  };
  go = window.go;
})();
var _glsIndex = null;
var _glsRegex = null;
function _buildGlsIndex() {
  if (_glsIndex) return _glsIndex;
  _glsIndex = {};
  GLOSSARY.forEach(function (g) {
    var key = g.t.toLowerCase();
    _glsIndex[key] = g;
    var short = g.t
      .replace(/\s*\([^)]+\)/g, "")
      .trim()
      .toLowerCase();
    if (short !== key && short.length > 3) _glsIndex[short] = g;
  });
  return _glsIndex;
}
function linkifyGlossary(container) {
  if (!container) return;
  var idx = _buildGlsIndex();
  if (!_glsRegex) {
    var terms = Object.keys(idx).sort(function (a, b) {
      return b.length - a.length;
    });
    if (!terms.length) return;
    var pattern = terms
      .map(function (t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("|");
    _glsRegex = new RegExp(
      "(?<![a-zàâäéèêëîïôöùûüçœ])(" + pattern + ")(?![a-zàâäéèêëîïôöùûüçœ])",
      "gi",
    );
  }
  var re = _glsRegex;
  var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode: function (node) {
      var parent = node.parentNode;
      if (!parent) return NodeFilter.FILTER_REJECT;
      var tag = parent.tagName ? parent.tagName.toUpperCase() : "";
      if (
        tag === "A" ||
        tag === "SCRIPT" ||
        tag === "STYLE" ||
        (parent.classList &&
          (parent.classList.contains("gls-link") ||
            parent.classList.contains("formula") ||
            parent.classList.contains("gls-tip")))
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      // Les nœuds texte à l'intérieur d'un <svg> ne peuvent pas recevoir un
      // <span> HTML (mauvais namespace) : le texte disparaîtrait silencieusement.
      // closest() n'existe pas sur les nœuds SVG dans tous les navigateurs, donc
      // on remonte l'arbre manuellement.
      var anc = parent;
      while (anc) {
        if (anc.namespaceURI === "http://www.w3.org/2000/svg")
          return NodeFilter.FILTER_REJECT;
        anc = anc.parentNode;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  var nodes = [];
  var node;
  while ((node = walker.nextNode())) nodes.push(node);
  nodes.forEach(function (textNode) {
    var text = textNode.nodeValue;
    if (!text || text.trim().length < 4) return;
    re.lastIndex = 0;
    var m;
    var lastEnd = 0;
    var frag = null;
    while ((m = re.exec(text))) {
      if (!frag) frag = document.createDocumentFragment();
      var g = idx[m[0].toLowerCase()];
      if (!g) {
        if (re.lastIndex === m.index) re.lastIndex++;
        continue;
      }
      if (m.index > lastEnd)
        frag.appendChild(document.createTextNode(text.slice(lastEnd, m.index)));
      var span = document.createElement("span");
      span.className = "gls-link";
      span.setAttribute("tabindex", "0");
      span.textContent = m[0];
      var tip = document.createElement("span");
      tip.className = "gls-tip";
      tip.innerHTML = '<span class="gls-tip-term">' + g.t + "</span>" + g.d;
      span.appendChild(tip);
      frag.appendChild(span);
      lastEnd = m.index + m[0].length;
      if (re.lastIndex === m.index) re.lastIndex++;
    }
    if (!frag) return;
    if (lastEnd < text.length)
      frag.appendChild(document.createTextNode(text.slice(lastEnd)));
    textNode.parentNode.replaceChild(frag, textNode);
  });
}
function toggleIntent(id) {
  var card = document.getElementById("ic-" + id);
  if (!card) return;
  var isOpen = card.classList.contains("open");
  document.querySelectorAll(".intent-card").forEach(function (c) {
    c.classList.remove("open");
    c.setAttribute("aria-expanded", "false");
  });
  if (!isOpen) {
    card.classList.add("open");
    card.setAttribute("aria-expanded", "true");
  }
}
function toggleProgression(show) {
  var wrap = document.getElementById("hero-prog-wrap");
  if (wrap) wrap.style.display = show ? "block" : "none";
  if (show) _updateHomeProgress();
  try {
    localStorage.setItem("showProgress", show ? "1" : "0");
  } catch (e) {}
}
function _updateHomeProgress() {
  var c = document.getElementById("hp-correct");
  var d = document.getElementById("hp-done");
  var s = document.getElementById("hp-streak");
  if (c) c.textContent = state.stats.correct || 0;
  if (d)
    d.textContent = Object.keys(state.progress).filter(function (k) {
      return state.progress[k].done;
    }).length;
  if (s) s.textContent = state.stats.streak || 0;
}
(function () {
  var c2 = {
    "ingenieur-mines":
      "Planification exploitation · Géomécanique des pentes · Gestion explosifs · Ventilation mine · Topographie minière",
    "geo-carrieres":
      "Cartographie géologique · Contrôle qualité granulats · Topographie · Logiciels SIG · Réglementation carrières",
    "hydrogeologue-agree":
      "Hydrogéologie appliquée · Droit de l'eau (DUP) · Rédaction avis officiels · Expertise contradictoire · Réglementation AEP",
    "expert-fondations":
      "Pieux forés · Parois moulées · Jet grouting · Colonnes ballastées · Dimensionnement fondations profondes",
    "geo-tunnel":
      "Mécanique des roches · TBM / NATM · Monitoring soutènement · Géologie du front de taille · Gestion des risques",
    "geo-offshore":
      "Sismique marine · Géohazard offshore · Campagnes embarquées · Géochimie sédiments marins · Systèmes ROV",
    "chercheur-applique":
      "Méthodologie de recherche · Rédaction scientifique · Gestion budget projet · Valorisation (brevets) · Transfer techno",
    "prof-svt":
      "Pédagogie active · Didactique SVT · Programmes lycée/collège · Numérique éducatif · CAPES / agrégation",
    "enseignant-sup":
      "Enseignement supérieur · Encadrement thèses · Montage projets ANR · Ingénierie pédagogique · Partenariats industriels",
    cosmogeologue:
      "Minéralogie des météorites · Télédétection planétaire · CRISM/OMEGA · Géochimie isotopique · Sélection sites mission",
    "geo-maritime":
      "Géotechnique sous-marine · Sonar multifaisceaux · CPTU offshore · Fondations monopieux · Normes ISO 19901",
    "geo-administration":
      "Droit de l'environnement · Police de l'eau · Instruction dossiers ICPE · Rédaction administrative · Concertation publique",
    "geo-energie-transition":
      "Géologie économique · Chaîne de valeur batteries · Géochimie des minéraux critiques · NI43-101 / JORC · Due diligence ESG",
    "geo-desastre":
      "Évaluation rapide post-événement · Cartographie des dommages · Gestion de crise · Communication de risque · Coordination ONU",
    "geo-eau-internationale":
      "Hydrogéologie des pays arides · Techniques de forage manuel · Animation communautaire · Rédaction rapports bailleurs · Arabe/Anglais",
    "geo-patrimoine":
      "Médiation scientifique · Création expositions · Animation scolaire · Rédaction guides géologiques · Géopatrimoine UNESCO",
    "geo-forensic":
      "Minéralogie forensique · Palynologie judiciaire · Chaîne de custody · Rédaction rapports expertise judiciaire · Témoignage expert",
    "geo-agro":
      "Pédologie de terrain · Cartographie sols (RPG) · Analyses granulométriques · GTR · Conseil agronomique",
    "geo-mining-finance":
      "Modélisation financière mines · CFA / évaluation actifs · Lecture rapports géologiques · Marchés des matières premières · Anglais financier",
    "geo-nucleaire-2":
      "Géologie des gisements U · Radioprotection · ISL (lixiviation in situ) · Évaluation ressources uranium · Réglementation ASN/AIEA",
    "hydrogeologue-urbain":
      "Rabattement de nappe · Modélisation 3D sous-sol urbain · Monitoring piézométrique · Coordination avec maîtres d'oeuvre · NF P 94-500",
    "geo-carriere-industrie":
      "Caractérisation minéralogique (DRX) · Contrôle qualité industriel · Certification ISO · Optimisation gisement · Réglementation ICPE",
    "geo-barrages":
      "Surveillance instrumentée (piézomètres, extensomètres) · Mécanique des barrages · Réglementation ASN/DREAL · Rapports CTPB · Auscultation",
    "geo-decharges":
      "Hydrogéologie des ISDND · Biogaz · Lixiviats · Réseaux piézométriques · Réglementation déchets (ICPE 2760)",
    "ingenieur-eau-potable":
      "Captages AEP · DUP · Périmètres de protection · Traitement eau potable · Réglementation sanitaire (DGAL/ARS)",
    "geo-cote":
      "Géomorphologie littorale · LiDAR côtier · Traçage du trait de côte · Modélisation submersion · PPRN littoral",
    "hydro-agri":
      "Hydraulique agricole · Bilan hydrique · Irrigation par aspersion/goutte-à-goutte · PDRN · Réglementation prélèvements",
    "ingenieur-mines-souterrain":
      "Méthodes souterraines (longwall, sublevel) · Ventilation · Support de toit · Drainage · Gestion des explosifs souterrains",
    "geo-minier-data":
      "Leapfrog / Vulcan / GEMS · Krigeage ordinaire · Estimation ressources JORC · Variogramme · Classification ressources/réserves",
    "geo-recycling":
      "Hydrométallurgie · Pyrométallurgie · Caractérisation DEEE · Bilan matières · Réglementation déchets métaux",
    "geo-glissement":
      "Géotechnique des versants · Talus rocheux · Filets pare-blocs · Drainage versants · PPRN mouvements de terrain",
    "geo-petrographie-labo":
      "Microscopie optique lame mince · MEB-EDS · DRX (diffraction) · ICP-MS · Préparation échantillons géologiques",
    "geo-ingenieur-forage":
      "Programme de forage · BHA (Bottom Hole Assembly) · Fluides de forage · IWCF/IADC · Gestion des kicks / BOP",
    "geo-mud-logger":
      "Description cuttings · Chromatographie gaz (C1-C5) · Fluorescence UV · Diagraphies MWD · Rapport de puits temps réel",
    "geo-telecom":
      "Investigations géotechniques linéaires · Résistivité électrique · Sondages carottés · Plans de récolement réseaux · Coordination MOE",
    "geo-digital-twin":
      "Petrel / SKUA-GOCAD / Move · Modélisation stratigraphique 3D · Incertitude géologique · Python (subsurface) · Intégration données multi-sources",
    "geo-GIS-analyst":
      "QGIS / ArcGIS Pro · Python GDAL/Fiona/GeoPandas · PostgreSQL/PostGIS · Web mapping (Leaflet, MapboxGL) · Automatisation géospatiale",
    "geo-hydrologie-isotopes":
      "δ¹⁸O, δD, ¹⁴C, ²²²Rn · ICP-MS · Prélèvements ISO 5667 · Modèles de mélange isotopique · Traceurs environnementaux",
    "geo-communication":
      "Rédaction vulgarisation · Production podcast/vidéo · Réseaux sociaux scientifiques · Relations presse · Science ouverte",
    "geo-auditeur":
      "Normes JORC / NI43-101 / PRMS · Gestion de projet due diligence · Modélisation Monte Carlo · Reporting technique · Anglais professionnel",
    "geo-volcanologue":
      "Surveillance multi-paramètres · FTIR / MultiGAS · GPS géodésique · InSAR · Modélisation écoulements pyroclastiques · Gestion de crise",
    "geo-pedologue":
      "Description profils sols (FAO) · Analyse granulométrique · CEC · pH / matière organique · Cartographie SIG · Référentiel pédologique",
    "geo-cosmo":
      "TIMS / MC-ICP-MS · Chimie isotopique Sr-Nd-Pb-Hf · Préparation salle blanche · Systèmes U-Pb / Sm-Nd / Re-Os · Chondrites",
    "geo-paleontologue":
      "Préparation fossiles · Systématique phylogénétique · Taphonomie · MEB · Bases PBDB / iDigBio · Biozonation",
    "geo-hydrochimiste":
      "ICP-MS / ICP-OES · Chromatographie ionique · Prélèvements ISO 5667 · Diagrammes Piper / Stiff · PHREEQC · Accréditation COFRAC",
    "geo-geomorphologue":
      "Cartographie géomorphologique · MNT / LiDAR · Datation cosmogénique · SIG (QGIS) · Analyse de versants · Inventaires mouvements de terrain",
    "geo-tectonicien":
      "Mesures structurales terrain · Stéréogrammes (Stereonet) · Move / SKUA · Cinématique des failles · Analyse coupes équilibrées",
    "geo-glaciologue":
      "Bilan de masse glaciaire · GPR (radar) · Carottage glace · Modélisation dynamique (ELMER/ICE) · Télédétection (Sentinel-2)",
    "geo-sismologue":
      "Traitement signal sismique · Python (ObsPy) · Mécanismes au foyer · Tomographie sismique · PSHA (OpenQuake) · Réseaux sismiques",
    "geo-geochimiste-env":
      "Spéciation chimique (PHREEQC) · ICP-MS · Extraction séquentielle Tessier · Isotopes stables (δ¹³C, δ³⁴S) · Évaluation risque sanitaire",
    "geo-drone":
      "Télépilote DGAC · Agisoft Metashape / PIX4D · LiDAR traitement (LAStools, CloudCompare) · Orthophotos · MNT · Réglementation drone UE",
    "geo-enseignant":
      "Pédagogie active · Programme officiel SVT · Sorties terrain encadrées · Préparation CAPES/agrégation · Numérique éducatif (ENT)",
    "geo-ingenieur-eau":
      "Hydrogéologie quantitative · MODFLOW / FEFLOW · Pompages d'essai · Code santé publique · Périmètres de protection AEP · SIG",
    "geo-geothermie-profonde":
      "Caractérisation réservoirs fracturés · Modélisation thermique (TOUGH2) · Essais de stimulation EGS · Surveillance microsismicité · Forage géothermique",
    "geo-ingenieur-nuc":
      "Mécanique roches argileuses · Modélisation THM couplée · Réglementation ASN/AIEA · Sûreté long terme · Tests d'intrusion · Bure CIGÉO",
    "geo-consultant-minier":
      "Codes JORC / NI43-101 / PERC · Estimation ressources · Due diligence technique · Valorisation projets miniers · Anglais professionnel",
    "geo-ingenieur-carrieres-env":
      "Réhabilitation minière · Drainage minier acide (DMA) · ICPE nomenclature · Revégétalisation · Géotechnique stériles · Bilan carbone",
    "geo-ingenieur-forage-eau":
      "Forage rotary / percussion · Diagraphies de forage · Essais Lefranc / Lugeon · Pompage d'essai · Pompes immergées · Supervision chantier",
    "geo-ing-geospatial":
      "Python (GeoPandas, GDAL, Shapely) · PostGIS · API REST géospatiales · Google Earth Engine · AWS/Azure GIS · CI/CD données géo",
    "geo-ingenieur-barrage":
      "Mécanique des roches et sols · CTPB réglementation · Auscultation barrages · Analyse stabilité (Bishop) · Modélisation PLAXIS / FLAC",
    "geo-data-scientist":
      "Python (scikit-learn, TensorFlow, PyTorch) · Interprétation sismique ML · Feature engineering géosciences · MLOps · SQL / NoSQL",
    "geo-aero-geophysique":
      "Traitement données magnétiques / EM · GEOSOFT Oasis Montaj · Modélisation inversée · Planification levés aéroportés · Interprétation anomalies",
    "geo-specialiste-argile":
      "DRX · MEB-EDX · Analyse granulométrique laser · CEC · ATD-ATG · Propriétés gonflantes (essais oedométriques) · CIGÉO Bure",
    "geo-manager-hse":
      "Réglementation ICPE / IRSN / ILO · Analyse des risques (HAZOP) · Enquêtes accidents · Formation sécurité · Audit HSE · EPC",
    "geo-traceur-isotope":
      "U-Pb SHRIMP/LA-ICP-MS · Traces de fission (AFT) · Ar-Ar · Modélisation thermochronologique (HeFTy, QTQt) · Préparation minérale",
    "geo-ing-littoral":
      "Bathymétrie MBES · Granulométrie sédiments marins · Modélisation houle (SWAN) · SIG côtier · Trait de côte (Litto3D, HISTOLITT)",
    "geo-geomeca":
      "FLAC / ABAQUS / RS2 · Mécanique des roches (Hoek-Brown) · Stabilité de puits (MEM) · Sanding prédiction · Interprétation diagraphies méca",
    "geo-ing-dechet":
      "Hydrogéologie sites déchets · Géosynthétiques · Surveillance piézométrique · Bilan gazeux ISDND · ICPE nomenclature déchets · Post-exploitation",
    "geo-manager-projet":
      "Gestion projet (PMP / PRINCE2) · Budget et planning (MS Project) · Management équipe · Rédaction offres · Relation client · Coordination MOE/MOA",
    "geo-astrobiologue":
      "Pétrologie météorites · Analogues terrestres (milieux extrêmes) · Instrumentation spatiale · Astrobiologie (CNES/ESA) · Python traitement données",
    "geo-ingenieur-pipeline":
      "Géohazard pipeline · Modélisation affaissement · Inspection ILI · API 1160 / ASME B31.8 · Cartographie SIG linéaire · Corrosion externe",
    "geo-ingenieur-sol-contamine":
      "Méthodologie nationale SSP (BRGM/INERIS) · ERS · Plan de gestion · BASIAS/BASOL · Prélèvements sols/eaux · Gestion chantier dépollution",
    "geo-specialiste-karst":
      "Hydrogéologie karstique · Traçages (fluorescéine, spores) · Spéléologie scientifique · Modèles transfert kARSTAQ/VENSIM · Jaugeages",
    "geo-expert-judicial":
      "Rapport d'expertise judiciaire · CCAG · Procédure contradictoire · Estimation des préjudices · Communication avec juristes · Synthèse technique complexe",
    "geo-chef-projet-minier":
      "Cartographie géologique terrain · Gestion campagne forage · Échantillonnage QAQC · Reporting NI43-101 / JORC · ArcGIS / QGIS · Pitch investisseurs",
    "geo-devsig":
      "Python (GeoPandas, FastAPI) · PostGIS · GeoServer / MapServer · OpenLayers / Leaflet · Docker · CI/CD géospatial · REST API OGC",
    "geo-esg":
      "CSRD / SFDR / EU Taxonomy · Bilan carbone (GHG Protocol) · Analyse de matérialité · Reporting extra-financier · Due diligence ESG · Normes ISO 14001",
    "geo-forage-ing":
      "Mud logging temps réel · Supervision forage rotatif/directionnel · Boues de forage (Water Based / Oil Based) · MWD/LWD · Wireline logging · Cementing",
    "geo-hydrocons":
      "Agrément Ministère Santé · Code santé publique · Hydrogéologie appliquée AEP · Périmètres de protection · Expertise judiciaire eau · MODFLOW",
    "geo-risques-coll":
      "PPRn / PPRi rédaction · Instruction permis construire · Modélisation hydraulique HEC-RAS · Cartographie SIG risques · Communication publique · Droit de l'urbanisme",
    "geo-patrimoine":
      "Inventaire géologique INPG · Médiation scientifique · Création sentiers géologiques · Interprétation du patrimoine · Animation nature · Demandes de subventions",
    "geo-ssp-junior":
      "NF X31-620 (phases 1 & 2) · Prélèvements sols / eaux · BASIAS / BASOL · Analyse de risques (ERsquared) · Plan de gestion · Rédaction rapports techniques",
    "geo-responsable-sig":
      "Administration PostGIS · GeoServer · Métadonnées ISO 19115 · Formation utilisateurs SIG · ETL géospatial (FME) · Gouvernance des données géographiques",
  };
  CAREERS.forEach(function (c) {
    if (c2[c.id] && !c.competences) c.competences = c2[c.id];
  });
})();
function startSurprise() {
  var incomplete = THEMES.filter(function (t) {
    return !Array.from({ length: 5 }, function (_, l) {
      return (
        state.progress[t.id + "_" + l] && state.progress[t.id + "_" + l].done
      );
    }).every(Boolean);
  });
  var pool = incomplete.length ? incomplete : THEMES;
  var t = pool[Math.floor(Math.random() * pool.length)];
  var lvl = 0;
  for (var l = 0; l < 5; l++) {
    if (
      !(state.progress[t.id + "_" + l] && state.progress[t.id + "_" + l].done)
    ) {
      lvl = l;
      break;
    }
  }
  var toast = document.createElement("div");
  toast.style.cssText =
    "position:fixed;top:70px;left:50%;transform:translateX(-50%);background:var(--surface-dark);color:var(--gold);font-family:'Playfair Display',serif;font-size:.95rem;padding:12px 22px;border:2px solid var(--gold);z-index:9999;border-radius:3px;box-shadow:0 4px 16px rgba(0,0,0,.3);text-align:center;pointer-events:none";
  toast.textContent =
    t.icon +
    " " +
    t.name +
    " — Niveau " +
    ["Initié", "Apprenti", "Confirmé", "Expert", "Maître"][lvl];
  document.body.appendChild(toast);
  setTimeout(function () {
    toast.style.opacity = "0";
    toast.style.transition = "opacity .4s";
  }, 1400);
  setTimeout(function () {
    document.body.removeChild(toast);
  }, 1900);
  setTimeout(function () {
    startTheme(t.id);
  }, 300);
}
