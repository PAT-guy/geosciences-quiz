function renderEconomy() {
  const el = document.getElementById("economy-content");
  if (!el) return;
  const _EN = state.lang === "en";
  const SECTORS_FR = [
    {
      icon: "🛢",
      name: "Hydrocarbures & Énergie",
      emplois: "~18 000 en France (TotalEnergies, CGG, SLB, IFPEN)",
      salaire: "42–120 k€/an selon expérience et mobilité internationale",
      marche:
        "Marché mondial ~2 500 Md$ (2023). Transition énergétique : baisse des investissements upstream de 30% depuis 2014, mais maintien des besoins en géoscientifiques pour CCS, géothermie profonde et monitoring.",
      tendance:
        "↘ upstream conventionnel · ↗ CCS, géothermie EGS, H₂ souterrain",
      color: "#b87020",
    },
    {
      icon: "⛏",
      name: "Mines & Ressources minérales",
      emplois:
        "~8 000 en France · Marché mondial en forte croissance (minerais critiques)",
      salaire:
        "38–90 k€ France · 60–160 k€ international (Canada, Australie, Afrique)",
      marche:
        "Demande en Li, Co, Ni, Cu, REE multipliée par 3 à 6 d'ici 2040 (AIE NZE). Investissements exploration mondiaux : ~12 Md$ en 2023, en hausse de 15%/an.",
      tendance:
        "↗ minerais critiques (Li, Co, REE) · ↗ réhabilitation sites anciens · ↗ mines urbaines",
      color: "#5c3d1e",
    },
    {
      icon: "💧",
      name: "Eau & Environnement",
      emplois:
        "~25 000 en France (BRGM, agences, BE environnement, collectivités)",
      salaire: "30–65 k€/an — secteur public dominant, salaires modérés",
      marche:
        "~8 Md€/an en France (études, surveillance, dépollution). Stress hydrique et PFAS : +20% de projets hydrochimie attendus d'ici 2030. Marché global eau : 1 000 Md$/an.",
      tendance:
        "↗ stress hydrique · ↗ PFAS / SSP · ↗ gestion quantitative des nappes · ↗ adaptation climatique",
      color: "#2c6e8a",
    },
    {
      icon: "🏗",
      name: "Géotechnique & BTP",
      emplois:
        "~30 000 en France (BE géotechnique, laboratoires, maîtrise d'ouvrage)",
      salaire:
        "32–75 k€/an — marché soutenu par la construction et les infrastructures",
      marche:
        "Grand Paris Express, tunnels alpins, éoliennes offshore : investissements >100 Md€ d'infrastructure sur 10 ans générant une demande structurelle en géotechniciens. NF P 94-500 obligatoire depuis 2006.",
      tendance:
        "↗ ouvrages souterrains · ↗ éoliennes offshore · ↗ résilience climatique · ↗ RGA (sécheresses)",
      color: "#4a7c59",
    },
    {
      icon: "🌍",
      name: "Cartographie & SIG",
      emplois: "~12 000 en France (IGN, BRGM, collectivités, entreprises tech)",
      salaire:
        "32–65 k€/an — forte demande en profils géomatique + data science",
      marche:
        "Marché SIG mondial : 14 Md$ en 2023, +12%/an. Télédétection et IA géospatiale : croissance rapide (Google Earth Engine, Copernicus, Sentinel). Le géomaticien devient un data scientist géospatial.",
      tendance:
        "↗ IA géospatiale · ↗ données Copernicus · ↗ jumeaux numériques territoriaux · ↗ cloud GIS",
      color: "#7a5c9e",
    },
    {
      icon: "🔬",
      name: "Recherche & Enseignement",
      emplois: "~8 000 (MCF, CR CNRS, IR, post-docs, ingénieurs de recherche)",
      salaire:
        "28–70 k€/an selon grade — salaires inférieurs au privé, stabilité élevée",
      marche:
        "Financement ANR : ~900 M€/an, taux de succès ~15%. ERC : 1 500 projets/an en Europe. Compétition internationale intense. Postes MCF : ~500–700 publiés/an en France toutes disciplines.",
      tendance:
        "↗ géosciences climatiques · ↗ planétologie · = postes stables limités · ↘ chimie analytique classique",
      color: "#8b1a1a",
    },
    {
      icon: "🌋",
      name: "Risques & Sécurité civile",
      emplois: "~5 000 (BRGM, Cerema, DDT, DREAL, collectivités, assurances)",
      salaire: "30–65 k€/an — secteur majoritairement public",
      marche:
        "PPRn : 12 000 plans approuvés en France, 5 000 en cours. Changement climatique : +50% de sinistres naturels attendus d'ici 2050 (référence CCR/France Assureurs). Marché de la modélisation catastrophe naturelle (Cat Nat) : 1 à 2 Md$/an mondial.",
      tendance:
        "↗ risques climatiques · ↗ Cat Nat assurances · ↗ aléa sismique nucléaire · ↗ glissements périurbains",
      color: "#c0392b",
    },
  ];
  const CHIFFRES_FR = [
    { v: "~110 000", l: "géoscientifiques en France (tous secteurs)" },
    { v: "3 à 6×", l: "hausse demande minerais critiques d'ici 2040 (AIE)" },
    { v: "~35 k€", l: "salaire médian débutant Bac+5 géosciences en France" },
    { v: "95%", l: "taux d'emploi à 6 mois post-master géosciences (GEMAS)" },
    { v: "+12%/an", l: "croissance marché SIG & télédétection mondial" },
    { v: "~15%", l: "taux de succès dossiers ANR (recherche publique)" },
  ];
  const SECTORS = _EN && window.SECTORS_EN ? window.SECTORS_EN : SECTORS_FR;
  const CHIFFRES = _EN && window.CHIFFRES_EN ? window.CHIFFRES_EN : CHIFFRES_FR;
  el.innerHTML = `
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-bottom:24px">
${CHIFFRES.map(
  (c) => `
<div style="background:var(--card-bg);border:1px solid var(--lt-border);padding:14px 12px;text-align:center">
<div style="font-family:'JetBrains Mono',monospace;font-size:1.3rem;color:var(--gold);font-weight:700;margin-bottom:4px">${c.v}</div>
<div style="font-size:.72rem;color:var(--muted);line-height:1.3">${c.l}</div>
</div>`,
).join("")}
</div>
<div style="display:flex;flex-direction:column;gap:14px">
${SECTORS.map(
  (s) => `
<div style="background:var(--card-bg);border:1px solid var(--lt-border);border-left:4px solid ${s.color};padding:16px">
<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
<span style="font-size:1.4rem">${s.icon}</span>
<div>
<div style="font-family:'Playfair Display',serif;font-weight:700;font-size:.95rem;color:var(--ink)">${s.name}</div>
<div style="font-size:.68rem;color:${s.color};font-family:'JetBrains Mono',monospace;margin-top:2px">${s.tendance}</div>
</div>
</div>
<div style="font-size:.76rem;color:var(--muted);margin-bottom:6px">👥 <strong>${_EN ? "Jobs:" : "Emplois :"}</strong> ${s.emplois}</div>
<div style="font-size:.76rem;color:var(--muted);margin-bottom:8px">💰 <strong>${_EN ? "Salaries:" : "Salaires :"}</strong> ${s.salaire}</div>
<div style="font-size:.74rem;color:var(--ink);line-height:1.5;border-top:1px solid var(--lt-border);padding-top:8px">${s.marche}</div>
</div>`,
).join("")}
</div>
<div style="margin-top:20px;padding:14px;background:var(--cream);border:1px solid var(--border);font-size:.75rem;color:var(--muted);line-height:1.6">
${
  _EN
    ? '<strong style="color:var(--ink)">Sources:</strong> GEMAS (French geosciences employment survey), IEA World Energy Outlook 2023, BRGM annual report, INSEE, S&P Global Market Intelligence (mining), Esri GIS Market Report 2023. Indicative data — markets evolve rapidly.'
    : '<strong style="color:var(--ink)">Sources :</strong> GEMAS (enquête emploi géosciences), AIE World Energy Outlook 2023, BRGM rapport annuel, INSEE, S&P Global Market Intelligence (mining), Esri GIS Market Report 2023. Données indicatives — les marchés évoluent rapidement.'
}
</div>`;
}
