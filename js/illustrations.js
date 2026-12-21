// Illustrations vectorielles (SVG inline) pour les 11 fiches Méthodes de terrain.
// Palette héritée des custom properties CSS du site -> s'adapte automatiquement
// au mode sombre sans dupliquer de couleurs figées.
(function () {
  var S =
    '<svg viewBox="0 0 320 128" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto 14px" role="img" aria-hidden="true">';
  var E = "</svg>";
  var BG =
    '<rect x="1" y="1" width="318" height="126" rx="6" fill="var(--cream)" stroke="var(--lt-border)"/>';

  var TERRAIN_SVGS = [
    // 0. Équipement de base — 4 instruments essentiels en rangée
    S +
      BG +
      `
<g stroke="var(--ink)" stroke-width="1.4" fill="none">
<circle cx="55" cy="54" r="22"/>
<line x1="55" y1="54" x2="55" y2="34" stroke="var(--rust)" stroke-width="2"/>
<line x1="55" y1="54" x2="68" y2="62" stroke="var(--gold)" stroke-width="2"/>
<line x1="55" y1="32" x2="55" y2="36"/><line x1="55" y1="76" x2="55" y2="72"/>
<line x1="33" y1="54" x2="37" y2="54"/><line x1="77" y1="54" x2="73" y2="54"/>
<path d="M120,38 l14,-14 6,6 -14,14 z"/><rect x="118" y="60" width="20" height="8" rx="1"/>
<line x1="140" y1="40" x2="150" y2="50"/>
<circle cx="185" cy="50" r="13"/><line x1="194" y1="59" x2="205" y2="70"/>
<rect x="240" y="36" width="34" height="42" rx="2"/>
<line x1="246" y1="46" x2="268" y2="46"/><line x1="246" y1="54" x2="268" y2="54"/><line x1="246" y1="62" x2="268" y2="62"/>
</g>
<text x="55" y="98" text-anchor="middle" font-size="8.5" fill="var(--muted)" font-family="sans-serif">Boussole-clino</text>
<text x="128" y="98" text-anchor="middle" font-size="8.5" fill="var(--muted)" font-family="sans-serif">Marteau</text>
<text x="185" y="98" text-anchor="middle" font-size="8.5" fill="var(--muted)" font-family="sans-serif">Loupe ×10</text>
<text x="257" y="98" text-anchor="middle" font-size="8.5" fill="var(--muted)" font-family="sans-serif">Carnet</text>
` +
      E,

    // 1. Mesure de pendage et direction (strike & dip) — bloc classique
    S +
      BG +
      `
<g>
<path d="M40,95 L280,95" stroke="var(--border)" stroke-width="1"/>
<path d="M70,95 L250,95 L220,35 L100,35 Z" fill="var(--gold)" opacity="0.28" stroke="var(--ink)" stroke-width="1.4"/>
<line x1="90" y1="55" x2="205" y2="55" stroke="var(--ink)" stroke-width="1.8"/>
<path d="M90,55 l7,-3 0,6 z" fill="var(--ink)"/><path d="M205,55 l-7,-3 0,6 z" fill="var(--ink)"/>
<text x="147" y="49" text-anchor="middle" font-size="8" fill="var(--ink)" font-family="sans-serif">direction (strike)</text>
<line x1="147" y1="55" x2="168" y2="86" stroke="var(--rust)" stroke-width="2"/>
<path d="M168,86 l-9,-2 4,-6 z" fill="var(--rust)"/>
<path d="M147,55 A22,22 0 0 1 160,73" fill="none" stroke="var(--rust)" stroke-width="1" opacity="0.8"/>
<text x="182" y="80" font-size="8" fill="var(--rust)" font-family="sans-serif">pendage α°</text>
<text x="147" y="112" text-anchor="middle" font-size="8" fill="var(--muted)" font-family="sans-serif">N045 / 30 NW</text>
</g>
` +
      E,

    // 2. Description d'un affleurement — front de taille stratifié + loupe
    S +
      BG +
      `
<g stroke="var(--ink)" stroke-width="1" >
<rect x="30" y="24" width="150" height="16" fill="var(--cream)" stroke="var(--lt-border)"/>
<rect x="30" y="40" width="150" height="20" fill="var(--gold)" opacity="0.25"/>
<rect x="30" y="60" width="150" height="14" fill="var(--cream)" stroke="var(--lt-border)"/>
<rect x="30" y="74" width="150" height="22" fill="var(--rust)" opacity="0.22"/>
<line x1="30" y1="40" x2="180" y2="40" stroke-width="1.6"/>
<line x1="30" y1="60" x2="180" y2="60" stroke-dasharray="3,2"/>
<line x1="30" y1="74" x2="180" y2="74" stroke-width="1.6"/>
</g>
<circle cx="228" cy="52" r="20" fill="none" stroke="var(--ink)" stroke-width="2"/>
<line x1="242" y1="66" x2="256" y2="80" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
<text x="140" y="112" text-anchor="middle" font-size="8" fill="var(--muted)" font-family="sans-serif">lithologie · contacts · structures · fossiles</text>
<text x="228" y="20" text-anchor="middle" font-size="7.5" fill="var(--rust)" font-family="sans-serif">contact net</text>
` +
      E,

    // 3. Prélèvement d'échantillons — marteau au front de taille + sachet étiqueté
    S +
      BG +
      `
<path d="M50,100 L50,30 L120,20 L120,100 Z" fill="var(--brown)" opacity="0.18" stroke="var(--ink)" stroke-width="1.3"/>
<path d="M95,55 l16,-16 7,7 -16,16 z" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
<path d="M95,55 l-6,10 4,4 10,-6 z" fill="var(--ink)" opacity="0.85"/>
<circle cx="80" cy="70" r="2" fill="var(--rust)"/><circle cx="86" cy="75" r="1.6" fill="var(--rust)"/><circle cx="76" cy="78" r="1.3" fill="var(--rust)"/>
<rect x="185" y="45" width="50" height="55" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="3,2"/>
<rect x="192" y="38" width="36" height="14" rx="2" fill="var(--gold)" opacity="0.3" stroke="var(--ink)" stroke-width="1"/>
<text x="210" y="48" text-anchor="middle" font-size="8" fill="var(--ink)" font-family="sans-serif">N°</text>
<circle cx="260" cy="70" r="3" fill="var(--rust)"/>
<path d="M260,58 a12,12 0 1 1 -0.1,0 Z" fill="none" stroke="var(--rust)" stroke-width="1.2"/>
<text x="140" y="115" text-anchor="middle" font-size="8" fill="var(--muted)" font-family="sans-serif">roche fraîche · étiquette · GPS · orientation</text>
` +
      E,

    // 4. Sécurité sur le terrain — front de taille instable + casque + zone à risque
    S +
      BG +
      `
<path d="M20,100 L20,40 L60,15 L95,45 L95,100 Z" fill="var(--muted)" opacity="0.18" stroke="var(--ink)" stroke-width="1.3"/>
<circle cx="45" cy="34" r="3" fill="var(--rust)"/><circle cx="66" cy="40" r="2.4" fill="var(--rust)"/>
<line x1="45" y1="37" x2="40" y2="60" stroke="var(--rust)" stroke-width="1.3" stroke-dasharray="2,2"/>
<line x1="66" y1="42" x2="58" y2="64" stroke="var(--rust)" stroke-width="1.3" stroke-dasharray="2,2"/>
<path d="M175,30 L195,66 L155,66 Z" fill="none" stroke="var(--rust)" stroke-width="2" stroke-linejoin="round"/>
<text x="175" y="58" text-anchor="middle" font-size="13" fill="var(--rust)" font-family="sans-serif" font-weight="bold">!</text>
<path d="M223,68 A22,24 0 0 1 267,68 Z" fill="var(--gold)" opacity="0.5" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="245" cy="68" rx="26" ry="5" fill="var(--gold)" opacity="0.3" stroke="var(--ink)" stroke-width="1.2"/>
<line x1="245" y1="45" x2="245" y2="53" stroke="var(--ink)" stroke-width="1.6"/>
<text x="140" y="115" text-anchor="middle" font-size="8" fill="var(--muted)" font-family="sans-serif">casque · distance de sécurité · itinéraire signalé</text>
` +
      E,

    // 5. Log stratigraphique — colonne verticale, largeur = granulométrie
    S +
      BG +
      `
<g stroke="var(--ink)" stroke-width="1">
<line x1="40" y1="14" x2="40" y2="112" stroke="var(--border)"/>
<line x1="36" y1="14" x2="40" y2="14"/><line x1="36" y1="42" x2="40" y2="42"/><line x1="36" y1="70" x2="40" y2="70"/><line x1="36" y1="98" x2="40" y2="98"/>
<rect x="46" y="14" width="26" height="28" fill="var(--cream)"/>
<rect x="46" y="42" width="50" height="28" fill="var(--gold)" opacity="0.3"/>
<rect x="46" y="70" width="14" height="28" fill="var(--rust)" opacity="0.3"/>
<rect x="46" y="98" width="60" height="14" fill="var(--brown)" opacity="0.25"/>
</g>
<g font-size="7.3" fill="var(--muted)" font-family="sans-serif">
<circle cx="53" cy="20" r=".6" fill="var(--muted)"/><circle cx="60" cy="26" r=".6" fill="var(--muted)"/><circle cx="66" cy="20" r=".6" fill="var(--muted)"/>
<g stroke="var(--muted)" stroke-width="0.8" fill="none">
<line x1="47" y1="48" x2="95" y2="48"/><line x1="47" y1="62" x2="95" y2="62"/>
<line x1="55" y1="42" x2="55" y2="48"/><line x1="71" y1="42" x2="71" y2="48"/><line x1="87" y1="42" x2="87" y2="48"/>
<line x1="47" y1="48" x2="47" y2="62"/><line x1="63" y1="48" x2="63" y2="62"/><line x1="79" y1="48" x2="79" y2="62"/><line x1="95" y1="48" x2="95" y2="62"/>
<line x1="55" y1="62" x2="55" y2="70"/><line x1="71" y1="62" x2="71" y2="70"/><line x1="87" y1="62" x2="87" y2="70"/>
</g>
<path d="M50,86 h6 M50,90 h6" stroke="var(--muted)" stroke-width="1"/>
</g>
<text x="130" y="30" font-size="8" fill="var(--ink)" font-family="sans-serif">grès (pointillés)</text>
<text x="130" y="58" font-size="8" fill="var(--ink)" font-family="sans-serif">calcaire (briques)</text>
<text x="130" y="86" font-size="8" fill="var(--ink)" font-family="sans-serif">argile (tirets)</text>
<text x="130" y="107" font-size="8" fill="var(--ink)" font-family="sans-serif">conglomérat</text>
` +
      E,

    // 6. Outils numériques terrain — tablette + GPS + drone
    S +
      BG +
      `
<rect x="30" y="24" width="60" height="80" rx="5" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
<line x1="30" y1="84" x2="90" y2="84" stroke="var(--ink)" stroke-width="1"/>
<circle cx="60" cy="55" r="16" fill="var(--gold)" opacity="0.25" stroke="var(--ink)" stroke-width="1"/>
<path d="M60,45 l0,20 M50,55 l20,0" stroke="var(--rust)" stroke-width="1.2"/>
<circle cx="60" cy="55" r="2.4" fill="var(--rust)"/>
<g stroke="var(--ink)" stroke-width="1.4" fill="none">
<line x1="180" y1="60" x2="150" y2="35"/><line x1="180" y1="60" x2="210" y2="35"/>
<line x1="180" y1="60" x2="150" y2="85"/><line x1="180" y1="60" x2="210" y2="85"/>
<circle cx="150" cy="35" r="7"/><circle cx="210" cy="35" r="7"/><circle cx="150" cy="85" r="7"/><circle cx="210" cy="85" r="7"/>
<circle cx="180" cy="60" r="5" fill="var(--gold)" opacity="0.5"/>
</g>
<g stroke="var(--rust)" stroke-width="1" fill="none">
<path d="M255,50 a10,10 0 0 1 20,0"/><path d="M250,50 a15,15 0 0 1 30,0"/>
</g>
<circle cx="265" cy="68" r="3" fill="var(--rust)"/>
<text x="60" y="118" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">SIG mobile</text>
<text x="180" y="118" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">drone / photogrammétrie</text>
<text x="265" y="118" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">GPS RTK</text>
` +
      E,

    // 7. Description d'une roche — loupe sur texture de grains
    S +
      BG +
      `
<circle cx="120" cy="60" r="46" fill="none" stroke="var(--ink)" stroke-width="2"/>
<line x1="153" y1="93" x2="185" y2="112" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
<g>
<polygon points="95,45 108,40 118,50 110,62 96,58" fill="var(--gold)" opacity="0.5" stroke="var(--ink)" stroke-width="0.8"/>
<polygon points="120,44 135,42 140,55 128,62 118,54" fill="var(--rust)" opacity="0.4" stroke="var(--ink)" stroke-width="0.8"/>
<polygon points="100,62 116,64 112,78 98,80" fill="var(--brown)" opacity="0.4" stroke="var(--ink)" stroke-width="0.8"/>
<polygon points="118,58 138,60 132,78 116,76" fill="var(--muted)" opacity="0.35" stroke="var(--ink)" stroke-width="0.8"/>
</g>
<text x="235" y="40" font-size="8" fill="var(--ink)" font-family="sans-serif">texture</text>
<text x="235" y="55" font-size="8" fill="var(--ink)" font-family="sans-serif">minéraux</text>
<text x="235" y="70" font-size="8" fill="var(--ink)" font-family="sans-serif">clivage</text>
<text x="235" y="85" font-size="8" fill="var(--ink)" font-family="sans-serif">altération</text>
` +
      E,

    // 8. Levé de coupe stratigraphique — front oblique + mètre ruban gradué
    S +
      BG +
      `
<path d="M40,20 L110,100 L40,100 Z" fill="var(--gold)" opacity="0.2" stroke="var(--ink)" stroke-width="1.3"/>
<line x1="40" y1="35" x2="95" y2="80" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2,2"/>
<line x1="40" y1="60" x2="72" y2="93" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2,2"/>
<g stroke="var(--rust)" stroke-width="1.6">
<line x1="120" y1="15" x2="150" y2="108"/>
</g>
<g stroke="var(--rust)" stroke-width="1">
<line x1="116" y1="15" x2="124" y2="15"/><line x1="121" y1="38" x2="129" y2="38"/>
<line x1="126" y1="61" x2="134" y2="61"/><line x1="131" y1="84" x2="139" y2="84"/><line x1="136" y1="107" x2="144" y2="107"/>
</g>
<text x="160" y="22" font-size="8" fill="var(--muted)" font-family="sans-serif">e = 12 m</text>
<text x="160" y="50" font-size="8" fill="var(--muted)" font-family="sans-serif">e = 9 m</text>
<text x="160" y="78" font-size="8" fill="var(--muted)" font-family="sans-serif">e = 6 m</text>
<text x="160" y="106" font-size="8" fill="var(--muted)" font-family="sans-serif">e = 0 m</text>
<text x="160" y="120" font-size="8" fill="var(--ink)" font-family="sans-serif">épaisseur cumulée</text>
` +
      E,

    // 9. Cartographie géologique — carte avec unités, faille, symbole pendage
    S +
      BG +
      `
<path d="M20,20 L140,20 L150,60 L110,110 L40,105 L15,65 Z" fill="var(--gold)" opacity="0.22" stroke="var(--ink)" stroke-width="1.2"/>
<path d="M140,20 L260,15 L280,55 L240,100 L150,60 Z" fill="var(--rust)" opacity="0.18" stroke="var(--ink)" stroke-width="1.2"/>
<path d="M110,110 L240,100" stroke="var(--ink)" stroke-width="2"/>
<g stroke="var(--ink)" stroke-width="1.3">
<line x1="130" y1="103" x2="126" y2="112"/><line x1="150" y1="101" x2="146" y2="110"/><line x1="170" y1="100" x2="166" y2="109"/><line x1="190" y1="99" x2="186" y2="108"/><line x1="210" y1="98" x2="206" y2="107"/>
</g>
<g stroke="var(--ink)" stroke-width="1.4">
<line x1="70" y1="55" x2="90" y2="55"/><line x1="80" y1="55" x2="80" y2="68"/>
</g>
<circle cx="80" cy="55" r="1.6" fill="var(--ink)"/>
<g stroke="var(--ink)" stroke-width="1" fill="none">
<line x1="290" y1="35" x2="290" y2="15"/><path d="M285,20 l5,-5 5,5"/>
<text x="290" y="48" text-anchor="middle" font-size="7" fill="var(--ink)" font-family="sans-serif">N</text>
</g>
<text x="70" y="90" font-size="7.6" fill="var(--ink)" font-family="sans-serif">unité A</text>
<text x="205" y="70" font-size="7.6" fill="var(--ink)" font-family="sans-serif">unité B</text>
<text x="150" y="122" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">faille (hachures côté abaissé) · symbole direction/pendage</text>
` +
      E,

    // 10. Sécurité terrain et éthique — casque + protocole + zone protégée
    S +
      BG +
      `
<path d="M60,70 a26,26 0 0 1 52,0 l0,4 -52,0 z" fill="var(--gold)" opacity="0.5" stroke="var(--ink)" stroke-width="1.4"/>
<rect x="52" y="74" width="68" height="7" rx="2" fill="var(--ink)" opacity="0.75"/>
<rect x="150" y="24" width="46" height="60" rx="3" fill="var(--cream)" stroke="var(--ink)" stroke-width="1.3"/>
<line x1="158" y1="38" x2="188" y2="38" stroke="var(--muted)"/><line x1="158" y1="48" x2="188" y2="48" stroke="var(--muted)"/><line x1="158" y1="58" x2="180" y2="58" stroke="var(--muted)"/>
<path d="M159,70 l4,4 8,-8" fill="none" stroke="var(--correct)" stroke-width="2"/>
<path d="M250,30 l30,0 0,40 -15,14 -15,-14 z" fill="var(--rust)" opacity="0.18" stroke="var(--ink)" stroke-width="1.3"/>
<text x="265" y="55" text-anchor="middle" font-size="16" fill="var(--rust)" font-family="serif" font-weight="bold">×</text>
<text x="86" y="112" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">casque</text>
<text x="173" y="98" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">consignes HSE</text>
<text x="265" y="98" text-anchor="middle" font-size="7.6" fill="var(--muted)" font-family="sans-serif">site protégé</text>
` +
      E,
  ];
  window.TERRAIN_SVGS = TERRAIN_SVGS;
})();
