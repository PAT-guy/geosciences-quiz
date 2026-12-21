// Planche par domaine. Les coordonnées sont schématiques, sans échelle commune.
function practicalFigure(tid) {
  const path = (d, fill = "none") => `<path d="${d}" fill="${fill}"/>`;
  const circle = (x,y,r,fill="none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const sand = "#ffcf87", sea = "#63bcb7", rust = "#cb8058", ink = "#12363c";
  const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join("");
  const plot = path("M30 14V95H274");
  const scope = path("M40 95H133M68 94Q16 57 74 35M76 17L103 47L89 59L62 29Z M67 72H130M95 72V95",sea);
  const gauge = circle(80,48,33,ink)+path("M80 48L98 30M80 20v5M52 48h5M103 48h5M80 81V97H250V60")+circle(80,48,3,sand);
  const monitor = path("M28 13H160V87H28ZM94 87V99M66 99H122",ink);
  const plates = [
    () => ["Loupe et cristal de quartz à six faces latérales", "Hand lens and quartz crystal with six prism faces",
      circle(78,43,30,sea)+circle(78,43,24,ink)+path("M100 65L134 96","none")+path("M166 90V40L198 9L230 40V90L197 101Z",sea)+path("M166 40L198 51L230 40M198 9V101")],
    () => ["Microscope polarisant et feldspath à macles parallèles", "Polarizing microscope and parallel twins in feldspar",
      scope+circle(211,55,45,ink)+path("M173 52L224 21L248 58L197 89Z",sea)+repeat(5,i=>path(`M${180+i*9} ${48-i*5.5}l23 36`))],
    () => ["Pyrolyse · Le second pic correspond à S2", "Pyrolysis · The second peak represents S2",
      plot+path("M31 93H57Q64 93 68 64Q72 93 82 93H120C165 93 159 17 183 17S208 93 255 93",rust)],
    () => ["Manomètre de fond et conduite de production", "Downhole pressure gauge and production line",
      gauge+path("M237 60V12H263V60Z",sea)+path("M250 49V20M242 29L250 20L258 29")],
    () => ["Corrélation de deux coupes par un lit de cendres", "Two sections tied by a volcanic ash bed",
      path("M45 15H105V96H45ZM190 9H250V96H190Z",rust)+path("M45 36H105V45H45ZM190 62H250V71H190Z",sand)+path("M105 40L190 66M45 75H105M190 32H250")],
    () => ["Deux piézomètres · 2 m de différence de charge sur 400 m", "Two piezometers · 2 m head difference over 400 m",
      path("M10 28H290V99H10Z","#75523d")+path("M10 46L290 81V99H10Z","#247783")+path("M54 10V90H72V10M226 10V90H244V10",ink)+path("M54 53H72V90H54ZM226 74H244V90H226Z",sea)+path("M63 16H235M63 12V20M235 12V20M120 63L181 71L171 63M181 71L169 77")],
    () => ["Loupe binoculaire et chambres d’un foraminifère", "Stereo microscope and chambers of a foraminifer",
      scope+path("M70 35L51 14M79 28L60 7")+[[210,54,10],[225,45,12],[211,30,15],[190,48,18],[198,76,21],[232,74,23]].map(([x,y,r])=>circle(x,y,r,sand)).join("")],
    () => ["Carotte et coupe agrandie des pores entre grains", "Core plug and enlarged view of pores between grains",
      path("M36 28Q67 7 98 28V83Q67 104 36 83ZM36 28Q67 49 98 28",rust)+circle(208,55,47,sea)+repeat(6,i=>circle(208+29*Math.cos(i*Math.PI/3),55+29*Math.sin(i*Math.PI/3),13,sand))+circle(208,55,12,sand)],
    () => ["Géophones alignés et fronts d’onde dans le sol", "Geophone array and subsurface wavefronts",
      path("M10 38H290V99H10Z","#74533e")+repeat(5,i=>path(`M${72+i*48} 19h14v19h-14ZM${79+i*48} 38v11`,sea))+repeat(3,i=>path(`M${56+i*24} 39q0 ${25+i*18} -26 ${26+i*16}`))+circle(30,38,7,sand)],
    () => ["Convergence · Distance entre deux prismes opposés", "Convergence · Span between opposite prisms",
      path("M32 98V65C32 -10 268 -10 268 65V98H240V65C240 8 60 8 60 65V98Z",rust)+path("M60 67l15 -10v20ZM240 67l-15 -10v20Z",sand)+path("M75 67H225M94 58l-13 9 13 9M206 58l13 9 -13 9")],
    () => ["Clinomètre · Angle du banc avec l’horizontale", "Clinometer · Angle between bed and horizontal",
      path("M35 18L146 96H110L23 35Z",rust)+path("M35 18H159M95 18A60 60 0 0 1 84 52")+circle(224,55,42,ink)+path("M185 55H263M192 33L256 77M224 55V92")+circle(224,55,4,sand)],
    () => ["Tamis superposés · Mailles décroissantes vers le bas", "Sieve stack · Mesh size decreases downwards",
      repeat(3,i=>path(`M64 ${13+i*29}v23h172v-23Z`,i===2?sea:rust)+repeat(6*2**i,j=>circle(78+j*26/2**i,24+i*29,6/2**i,ink)))],
    () => ["Analyseur XRF et échantillon de roche", "XRF analyzer and rock sample",
      path("M44 21H145V63H107L94 99H64L75 63H44Z",sea)+path("M145 30H167V54H145ZM52 29H90V53H52Z",ink)+path("M178 30L207 17L247 36L258 77L198 91L178 62Z",rust)+path("M181 31L202 53L239 36M202 53L199 89")],
    () => ["Œdomètre · Compression verticale entre deux pierres poreuses", "Oedometer · Vertical loading between porous stones",
      path("M55 96H245M71 96V42H229V96",ink)+path("M80 60H220V83H80Z",rust)+path("M80 49H220V60H80ZM80 83H220V94H80Z",sea)+path("M150 8V40M137 28L150 41L163 28M90 45H210")],
    () => ["Sondeur · Trajet aller-retour du signal acoustique", "Echo sounder · Two-way acoustic travel path",
      path("M5 32H295V99H5Z","#246675")+path("M93 22H207L196 36H105ZM120 22V9H163V22",sand)+path("M5 94Q85 76 150 88T295 78V103H5Z",rust)+path("M141 36L150 87L159 36M136 57L145 68L150 55M146 54L156 43L162 55")],
    () => ["Inclinomètre · Décalage du tube à la surface de glissement", "Inclinometer · Casing offset at the slip surface",
      path("M14 17H115L240 79H285V99H14Z",rust)+path("M14 20Q93 85 240 79",sea)+path("M117 9V61L103 69V98H93V66L107 57V9Z",ink)],
    () => ["pH-mètre et électrode immergée", "pH meter and immersed electrode",
      path("M34 22H125V90H34Z",sea)+path("M45 32H114V56H45Z",ink)+circle(81,73,7,sand)+path("M80 22C80 0 214 0 214 27M175 40V97H255V40")+path("M176 59H254V96H176Z","#277884")+path("M208 26H220V81H208Z",sand)],
    () => ["Image raster · Comparer les pixels des bandes rouge et infrarouge", "Raster image · Compare red and infrared band pixels",
      monitor+repeat(18,i=>path(`M${37+i%6*19} ${22+Math.floor(i/6)*19}h18v18h-18Z`,[sea,rust,sand,sea,ink][i%5]))+path("M191 85H268M202 85V63H219V85",rust)+path("M236 85V23H253V85Z",sea)],
    () => ["Carotte marine · Prélèvements à plusieurs profondeurs", "Marine core · Sampling at several depths",
      repeat(7,i=>path(`M74 ${10+i*13}h55v13H74Z`,[rust,sand,sea][i%3]))+repeat(3,i=>path(`M129 ${20+i*34}h66l-8 -6m8 6l-8 6`)+circle(220,20+i*34,12,sand))],
    () => ["Comptage des cratères sur une surface délimitée", "Crater counting within a mapped boundary",
      path("M38 9H262V99H38Z","#805843")+[[70,42,22],[113,72,17],[162,37,9],[222,60,30],[145,85,6]].map(([x,y,r])=>circle(x,y,r,rust)+circle(x,y,r*.7,"#614635")).join("")],
    () => ["Jumelles · Observer un affleurement à distance", "Binoculars · Observe an outcrop from a distance",
      path("M24 72L36 24H60L70 72ZM75 72L86 24H109L120 72ZM60 49H86V61H60Z",sand)+circle(47,73,23,sea)+circle(98,73,23,sea)+path("M151 94L201 12L270 36L289 94Z",rust)+path("M179 48L276 58M165 72L282 80")],
    () => ["Recalage cartographique · Repères homologues sur deux cartes", "Map registration · Matching landmarks on two maps",
      repeat(2,i=>`<g transform="translate(${i*142} 0)">`+path("M20 14H135V96H20Z",i?sea:rust)+path("M20 78Q63 86 79 53T135 39M40 37h14m-7 -7v14M93 76h14m-7 -7v14M100 27h14m-7 -7v14")+"</g>")]
  ];
  const [fr,en,art] = plates[tid]();
  return `<figure class="practice-art"><svg viewBox="0 0 300 110" aria-hidden="true" fill="none" stroke="#fff1d2" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${art}</svg><figcaption>${state.lang === "en" ? en : fr}</figcaption></figure>`;
}
