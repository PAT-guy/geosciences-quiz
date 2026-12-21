function renderTools() {
  const el = document.getElementById("tools-content");
  if (!el) return;
  const _EN = state.lang === "en";

  const guide = document.getElementById("practical-tools");
  guide.innerHTML = `<h2 class="guide-heading">${guideTitle()}</h2>
    ${THEMES.map(t => `<details class="guide">
      <summary>${t.icon} ${t.name}</summary>${guideBody(t.id)}
    </details>`).join("")}
    <h2 class="guide-heading">${_EN ? "Software" : "Logiciels"}</h2>`;

  const TOOLS_FR = [
    {
      cat: "SIG & Cartographie",
      icon: "🗺",
      tools: [
        {
          n: "QGIS",
          desc: "SIG open source de référence — cartographie, analyse spatiale, plugins géologiques",
          free: true,
          os: "Win/Mac/Linux",
          level: "Débutant",
          lien: "https://qgis.org",
        },
        {
          n: "SAGA GIS",
          desc: "Analyse spatiale avancée et traitement de MNT — idéal pour la géomorphologie",
          free: true,
          os: "Win/Linux",
          level: "Intermédiaire",
          lien: "http://saga-gis.org",
        },
        {
          n: "GPlates",
          desc: "Reconstitutions paléogéographiques et tectonique des plaques dans le temps",
          free: true,
          os: "Win/Mac/Linux",
          level: "Intermédiaire",
          lien: "https://www.gplates.org",
        },
        {
          n: "Google Earth Pro",
          desc: "Visualisation 3D du globe, import de données géologiques KML/KMZ",
          free: true,
          os: "Win/Mac/Linux",
          level: "Débutant",
          lien: "https://www.google.com/earth/about/versions/",
        },
        {
          n: "OpenLayers / Leaflet",
          desc: "Cartographie web interactive — pour intégrer des cartes géologiques en ligne",
          free: true,
          os: "Web",
          level: "Avancé",
          lien: "https://leafletjs.com",
        },
        {
          n: "MapInfo Pro",
          desc: "SIG professionnel très utilisé dans le secteur pétrolier et minier",
          free: false,
          os: "Win",
          level: "Intermédiaire",
          lien: "https://www.precisely.com/product/mapinfo-pro",
        },
      ],
    },
    {
      cat: "Géologie 3D & Modélisation de bassins",
      icon: "🏔",
      tools: [
        {
          n: "Leapfrog Geo (viewer)",
          desc: "Visionneuse 3D des modèles géologiques Leapfrog — viewer gratuit, édition payante",
          free: true,
          os: "Win/Mac",
          level: "Intermédiaire",
          lien: "https://www.seequent.com/products-solutions/leapfrog-geo/",
        },
        {
          n: "GeoModeller (demo)",
          desc: "Modélisation géologique 3D par potentiel — version démo BRGM disponible",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.intrepid-geophysics.com/product/geomodeller/",
        },
        {
          n: "ParaView",
          desc: "Visualisation scientifique 3D open source — modèles numériques, maillages FEM",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.paraview.org",
        },
        {
          n: "Move (Petex)",
          desc: "Modélisation structurale et équilibrage de coupes — gratuit pour l'académique",
          free: true,
          os: "Win",
          level: "Avancé",
          lien: "https://www.petex.com/products/move-suite/",
        },
        {
          n: "OpenDTect",
          desc: "Interprétation sismique 3D open source — version communautaire puissante",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://dgbes.com/index.php/software",
        },
      ],
    },
    {
      cat: "Hydrogéologie & Environnement",
      icon: "💧",
      tools: [
        {
          n: "MODFLOW / MODFLOW 6",
          desc: "Modélisation des écoulements souterrains — référence USGS, open source",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.usgs.gov/software/modflow-6-usgs-modular-hydrologic-model",
        },
        {
          n: "PHREEQC",
          desc: "Spéciation et réactions géochimiques en solution — modélisation hydrochimique",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.usgs.gov/software/phreeqc-version-3",
        },
        {
          n: "FEFLOW (demo)",
          desc: "Modélisation 3D des écoulements souterrains et du transport de chaleur",
          free: false,
          os: "Win",
          level: "Avancé",
          lien: "https://www.mikepoweredbydhi.com/products/feflow",
        },
        {
          n: "HYDRUS",
          desc: "Modélisation des écoulements en zone non saturée (Richard's equation)",
          free: false,
          os: "Win",
          level: "Avancé",
          lien: "https://www.pc-progress.com/en/Default.aspx?hydrus-1d",
        },
        {
          n: "QGIS + plugin SWAT",
          desc: "Modélisation hydrologique de bassins versants intégrée dans QGIS",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://swat.tamu.edu/software/qswat/",
        },
      ],
    },
    {
      cat: "Géophysique",
      icon: "📡",
      tools: [
        {
          n: "SeisWare",
          desc: "Interprétation sismique pétrolière — logiciel payant, version académique à tarif réduit disponible",
          free: false,
          os: "Win",
          level: "Avancé",
          lien: "https://seisware.com",
        },
        {
          n: "Oasis Montaj (GEOSOFT)",
          desc: "Traitement de données magnétiques et gravimétriques aéroportées",
          free: false,
          os: "Win",
          level: "Avancé",
          lien: "https://www.seequent.com/products-solutions/geosoft-oasis-montaj/",
        },
        {
          n: "ObsPy",
          desc: "Python pour le traitement des données sismologiques — bibliothèque de référence",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://docs.obspy.org",
        },
        {
          n: "OpenQuake Engine",
          desc: "Calcul d'aléa et risque sismique probabiliste (PSHA) — GEM Foundation",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.globalquakemodel.org/openquake",
        },
        {
          n: "ReflexW",
          desc: "Traitement des données sismiques de surface (MASW, réfraction)",
          free: false,
          os: "Win",
          level: "Avancé",
          lien: "https://www.sandmeier-geo.de",
        },
      ],
    },
    {
      cat: "Pétrologie & Géochimie",
      icon: "⚗️",
      tools: [
        {
          n: "CIPW Norm Calculator",
          desc: "Calcul de la norme CIPW des roches magmatiques en ligne",
          free: true,
          os: "Web",
          level: "Intermédiaire",
          lien: "https://www.mineralogy.eu/norm/",
        },
        {
          n: "GCDkit",
          desc: "Traitement et visualisation de données géochimiques en R — référence académique",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "http://www.gcdkit.org",
        },
        {
          n: "MELTS / alphaMELTS",
          desc: "Modélisation thermodynamique de la cristallisation et fusion magmatique",
          free: true,
          os: "Win/Mac/Linux/Web",
          level: "Avancé",
          lien: "https://melts.ofm-research.org",
        },
        {
          n: "Perple_X",
          desc: "Calcul de diagrammes de phases métamorphiques (pseudosections P-T)",
          free: true,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.perplex.ethz.ch",
        },
        {
          n: "IsoplotR",
          desc: "Géochronologie isotopique en R — U-Pb, Rb-Sr, Lu-Hf, Sm-Nd",
          free: true,
          os: "Win/Mac/Linux/Web",
          level: "Avancé",
          lien: "https://www.ucl.ac.uk/~ucfbpve/isoplotr/",
        },
      ],
    },
    {
      cat: "Télédétection & Données spatiales",
      icon: "🛰",
      tools: [
        {
          n: "Google Earth Engine",
          desc: "Traitement de données satellites à grande échelle dans le cloud — gratuit académique",
          free: true,
          os: "Web",
          level: "Intermédiaire",
          lien: "https://earthengine.google.com",
        },
        {
          n: "SNAP (ESA)",
          desc: "Toolbox officielle ESA pour le traitement des données Sentinel-1, 2, 3",
          free: true,
          os: "Win/Mac/Linux",
          level: "Intermédiaire",
          lien: "https://step.esa.int/main/toolboxes/snap/",
        },
        {
          n: "ENVI (Harris)",
          desc: "Logiciel de référence en télédétection hyperspectrale — version académique",
          free: false,
          os: "Win/Mac/Linux",
          level: "Avancé",
          lien: "https://www.nv5geospatialsoftware.com/Products/ENVI",
        },
        {
          n: "Agisoft Metashape",
          desc: "Photogrammétrie SfM pour la création de MNT et orthophotos — standard industrie",
          free: false,
          os: "Win/Mac/Linux",
          level: "Intermédiaire",
          lien: "https://www.agisoft.com",
        },
        {
          n: "CloudCompare",
          desc: "Traitement de nuages de points LiDAR et photogrammétriques — open source",
          free: true,
          os: "Win/Mac/Linux",
          level: "Intermédiaire",
          lien: "https://www.cloudcompare.org",
        },
      ],
    },
    {
      cat: "Programmation & Data Science géo",
      icon: "💻",
      tools: [
        {
          n: "Python + GeoPandas",
          desc: "Analyse de données géospatiales vectorielles en Python — standard professionnel",
          free: true,
          os: "Win/Mac/Linux",
          level: "Intermédiaire",
          lien: "https://geopandas.org",
        },
        {
          n: "Jupyter Notebooks",
          desc: "Environnement interactif Python/R pour l'analyse géoscientifique — indispensable",
          free: true,
          os: "Win/Mac/Linux/Web",
          level: "Intermédiaire",
          lien: "https://jupyter.org",
        },
        {
          n: "R + ggplot2",
          desc: "Statistiques et visualisation pour la géologie — alternative puissante à Python",
          free: true,
          os: "Win/Mac/Linux",
          level: "Intermédiaire",
          lien: "https://ggplot2.tidyverse.org",
        },
        {
          n: "Stereonet (Allmendinger)",
          desc: "Projection stéréographique des données structurales — référence mondiale",
          free: true,
          os: "Win/Mac",
          level: "Débutant",
          lien: "https://www.rickallmendinger.net/stereonet",
        },
        {
          n: "Leapfrog Works / Edge",
          desc: "Modélisation géotechnique et environnementale 3D — leader du marché",
          free: false,
          os: "Win/Mac",
          level: "Avancé",
          lien: "https://www.seequent.com",
        },
      ],
    },
    {
      cat: "Applications mobiles terrain",
      icon: "📱",
      tools: [
        {
          n: "FieldMove Clino (Petex)",
          desc: "Mesures structurales, logs et observations sur iOS/Android — standard industrie",
          free: false,
          os: "iOS/Android",
          level: "Débutant",
          lien: "https://www.petex.com/products/move-suite/fieldmove-clino/",
        },
        {
          n: "Rock'N'Walk (UniLaSalle)",
          desc: "Application géologie de terrain développée par UniLaSalle Beauvais",
          free: true,
          os: "Android",
          level: "Débutant",
          lien: "https://play.google.com/store/apps/details?id=fr.unilasalle.rocknwalk",
        },
        {
          n: "StraboSpot",
          desc: "Cartographie géologique structurale sur iOS/Android — projet ICDP/NSF",
          free: true,
          os: "iOS/Android",
          level: "Intermédiaire",
          lien: "https://strabospot.org",
        },
        {
          n: "Rockd",
          desc: "Identification des roches et géologie locale par géolocalisation",
          free: true,
          os: "iOS/Android",
          level: "Débutant",
          lien: "https://rockd.org",
        },
        {
          n: "Géoportail (IGN)",
          desc: "Cartes topographiques et géologiques France — application officielle IGN",
          free: true,
          os: "iOS/Android/Web",
          level: "Débutant",
          lien: "https://www.geoportail.gouv.fr",
        },
      ],
    },
  ];
  const TOOLS = _EN && window.TOOLS_EN ? window.TOOLS_EN : TOOLS_FR;
  const BEGINNER_LVL = _EN ? "Beginner" : "Débutant";

  const LEVEL_COLORS = _EN
    ? { Beginner: "#4a7c59", Intermediate: "#b87020", Advanced: "#c0392b" }
    : { Débutant: "#4a7c59", Intermédiaire: "#b87020", Avancé: "#c0392b" };

  const filterBar = `
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px;align-items:center">
<span style="font-size:.72rem;color:var(--muted);margin-right:4px">${_EN ? "Filter:" : "Filtrer :"}</span>
<button onclick="_toolFilter='free';renderTools()" style="padding:4px 12px;border:1px solid #4a7c59;background:transparent;color:#4a7c59;font-size:.72rem;cursor:pointer;font-family:inherit">${_EN ? "✓ Free" : "✓ Gratuits"}</button>
<button onclick="_toolFilter='mobile';renderTools()" style="padding:4px 12px;border:1px solid #2c6e8a;background:transparent;color:#2c6e8a;font-size:.72rem;cursor:pointer;font-family:inherit">📱 Mobile</button>
<button onclick="_toolFilter='debutant';renderTools()" style="padding:4px 12px;border:1px solid #4a7c59;background:transparent;color:#4a7c59;font-size:.72rem;cursor:pointer;font-family:inherit">${_EN ? "🟢 Beginner" : "🟢 Débutant"}</button>
<button onclick="_toolFilter='all';renderTools()" style="padding:4px 12px;border:1px solid var(--border);background:transparent;color:var(--muted);font-size:.72rem;cursor:pointer;font-family:inherit">${_EN ? "All" : "Tous"}</button>
</div>`;

  let html = filterBar;

  TOOLS.forEach((cat) => {
    let tools = cat.tools;
    if (_toolFilter === "free") tools = tools.filter((t) => t.free);
    else if (_toolFilter === "mobile")
      tools = tools.filter(
        (t) => t.os.includes("iOS") || t.os.includes("Android"),
      );
    else if (_toolFilter === "debutant")
      tools = tools.filter((t) => t.level === BEGINNER_LVL);
    if (!tools.length) return;

    html += `<div style="margin-bottom:22px">
<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;border-bottom:2px solid var(--border);padding-bottom:8px">
<span style="font-size:1.3rem">${cat.icon}</span>
<span style="font-family:'Playfair Display',serif;font-size:1rem;font-weight:700;color:var(--ink)">${cat.cat}</span>
<span style="font-family:'JetBrains Mono',monospace;font-size:.65rem;color:var(--muted);margin-left:auto">${tools.length} ${_EN ? "tools" : "outils"}</span>
</div>
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px">
${tools
  .map(
    (t) => `
<div style="background:var(--card-bg);border:1px solid var(--lt-border);padding:12px 14px;display:flex;flex-direction:column;gap:6px">
<div style="display:flex;align-items:flex-start;gap:8px">
<div style="flex:1">
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:.9rem;color:var(--ink)">${t.n}</div>
<div style="font-size:.72rem;color:var(--muted);margin-top:2px;line-height:1.4">${t.desc}</div>
</div>
</div>
<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
<span style="font-size:.62rem;padding:2px 7px;background:${t.free ? "#f0faf4" : "#fef5f5"};color:${t.free ? "#4a7c59" : "#c0392b"};border:1px solid ${t.free ? "#4a7c59" : "#c0392b"}">${t.free ? (_EN ? "✓ Free" : "✓ Gratuit") : _EN ? "$ Paid" : "$ Payant"}</span>
<span style="font-size:.62rem;padding:2px 7px;background:var(--cream);border:1px solid var(--lt-border);color:var(--muted)">${t.os}</span>
<span style="font-size:.62rem;padding:2px 7px;background:var(--cream);border:1px solid ${LEVEL_COLORS[t.level]};color:${LEVEL_COLORS[t.level]}">${t.level}</span>
${t.lien ? `<a href="${t.lien}" target="_blank" rel="noopener" style="margin-left:auto;font-size:.62rem;color:var(--gold);border:1px solid var(--gold);padding:2px 8px;text-decoration:none">↗</a>` : ""}
</div>
</div>`,
  )
  .join("")}
</div>
</div>`;
  });

  el.innerHTML = html;
}

// ════════ BIBLIOGRAPHIE ════════
let _biblioFilter = "all";
