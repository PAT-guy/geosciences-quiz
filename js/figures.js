// Figures des questions sur image. Ce sont des schémas dessinés en SVG, sans
// photographie. FIGURES[nom] renvoie [description FR, description EN, dessin] ;
// la description énonce ce qui est visible sans donner la réponse.
let figureCount = 0;
const FIG = {
  line: (x1, y1, x2, y2, color = "#1e1a14", w = 1.5, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`,
  path: (d, fill = "none", color = "#1e1a14", w = 1.5) =>
    `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"/>`,
  circle: (x, y, r, fill = "none", color = "#1e1a14", w = 1.5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="${w}"/>`,
  text: (x, y, s, size = 11, anchor = "middle", color = "#1e1a14") =>
    `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${color}">${s}</text>`,
  // Repère numéroté, lisible sur n'importe quel fond.
  mark: (x, y, s) => FIG.circle(x, y, 10, "#fff", "#1e1a14", 1.5) + FIG.text(x, y + 4, s, 12),
  arrow: (x1, y1, x2, y2, color = "#1e1a14") => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = (d) => `${x2 - 9 * Math.cos(a + d)} ${y2 - 9 * Math.sin(a + d)}`;
    return FIG.line(x1, y1, x2, y2, color, 2) + FIG.path(`M${p(0.45)}L${x2} ${y2}L${p(-0.45)}`, "none", color, 2);
  },
  clip: (shape, content) => {
    const id = "figure-clip-" + ++figureCount;
    return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${content}</g>`;
  },
  // Suite pseudo-aléatoire fixe : la figure est identique à chaque affichage.
  random: (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  beds: (shift, colors = ["#e8c988", "#b98b5e", "#d9d2b8", "#8a9a7b", "#c9a07a", "#a7b8bd"]) =>
    colors.map((c, i) => `<rect x="0" y="${-25 + i * 40 + shift}" width="320" height="40" fill="${c}" stroke="#1e1a14" stroke-width=".8"/>`).join(""),
};
function faultFigure(shift) {
  return FIG.clip('<path d="M10 20H130L200 190H10Z"/>', FIG.beds(0)) +
    FIG.clip('<path d="M130 20H310V190H200Z"/>', FIG.beds(shift)) +
    FIG.line(130, 20, 200, 190, "#a3201a", 3) + FIG.path("M10 20H310V190H10Z");
}
function valleyFigure(contact) {
  return [0, 1, 2, 3].map((i) => FIG.path(`M10 ${80 + i * 40}L160 ${30 + i * 40}L310 ${80 + i * 40}`, "none", "#9a6b3c", 1.3) +
    FIG.text(26, 70 + i * 40, 500 - i * 50 + " m", 10, "middle", "#7a4e22")).join("") +
    FIG.path("M160 10V205", "none", "#2f7fb0", 2.5) + FIG.path(contact, "none", "#a3201a", 3.5);
}
function thinSection(background, content) {
  return FIG.clip('<circle cx="160" cy="100" r="92"/>', `<rect width="320" height="200" fill="${background}"/>` + content) +
    FIG.circle(160, 100, 92, "none", "#1e1a14", 2.5);
}
function polygon(x, y, r, sides, random, irregular, fill) {
  const points = Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * 2 * Math.PI + random() * irregular;
    const d = r * (1 - random() * irregular);
    return `${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`;
  });
  return FIG.path(`M${points.join("L")}Z`, fill, "#1e1a14", 1);
}
function ooid(x, y) {
  return FIG.circle(x, y, 19, "#c79b62", "#5b3a1a", 1.2) + FIG.circle(x, y, 14, "none", "#5b3a1a", 0.9) +
    FIG.circle(x, y, 9.5, "none", "#5b3a1a", 0.9) + FIG.circle(x, y, 5, "#6e4a26", "#5b3a1a", 0.9);
}
const FIGURES = {
  "faille-normale": () => ["Coupe verticale. Un plan rouge, incliné vers la droite, décale des couches horizontales. Les couches du bloc de droite, situé au-dessus du plan, sont plus basses.",
    "Vertical cross-section. A red plane dipping to the right offsets horizontal beds. Beds in the right-hand block, which lies above the plane, are lower.", faultFigure(26)],
  "faille-inverse": () => ["Coupe verticale. Un plan rouge, incliné vers la droite, décale des couches horizontales. Les couches du bloc de droite, situé au-dessus du plan, sont plus hautes.",
    "Vertical cross-section. A red plane dipping to the right offsets horizontal beds. Beds in the right-hand block, which lies above the plane, are higher.", faultFigure(-26)],
  graben: () => ["Coupe verticale. Deux plans inclinés l’un vers l’autre limitent un bloc central dont les couches sont plus basses que celles des blocs latéraux.",
    "Vertical cross-section. Two planes dipping toward each other bound a central block whose beds are lower than those on either side.",
    FIG.clip('<path d="M10 20H95L145 190H10Z"/>', FIG.beds(0)) + FIG.clip('<path d="M225 20H310V190H175Z"/>', FIG.beds(0)) +
    FIG.clip('<path d="M95 20H225L175 190H145Z"/>', FIG.beds(28)) + FIG.line(95, 20, 145, 190, "#a3201a", 3) + FIG.line(225, 20, 175, 190, "#a3201a", 3) + FIG.path("M10 20H310V190H10Z")],
  decrochement: () => ["Vue en plan, nord en haut. Une faille rouge nord-sud coupe une route est-ouest. La partie est de la route est décalée vers le sud.",
    "Map view, north up. A red north–south fault cuts an east–west road. The eastern part of the road is displaced to the south.",
    '<rect x="10" y="10" width="300" height="180" fill="#dfe6cf"/>' + '<rect x="10" y="62" width="150" height="18" fill="#8d8d8d"/><rect x="160" y="112" width="150" height="18" fill="#8d8d8d"/>' +
    FIG.line(160, 10, 160, 190, "#a3201a", 3.5) + FIG.arrow(290, 55, 290, 25) + FIG.text(290, 70, "N", 13)],
  synclinal: (en) => ["Carte géologique. Des bandes parallèles se répètent de façon symétrique : Permien, Trias, Jurassique au centre, Trias, Permien.",
    "Geological map. Parallel bands repeat symmetrically: Permian, Triassic, Jurassic in the center, Triassic, Permian.",
    [["#e0a088", "Permien", "Permian"], ["#b48bc0", "Trias", "Triassic"], ["#7fb7d6", "Jurassique", "Jurassic"], ["#b48bc0", "Trias", "Triassic"], ["#e0a088", "Permien", "Permian"]]
      .map(([c, f, e], i) => `<rect x="${10 + i * 60}" y="20" width="60" height="160" fill="${c}" stroke="#1e1a14"/>` + FIG.text(40 + i * 60, 104, en ? e : f, 11)).join("")],
  discordance: () => ["Coupe verticale. Des couches inclinées sont tronquées par une surface rouge horizontale, recouverte de couches horizontales.",
    "Vertical cross-section. Tilted beds are truncated by a horizontal red surface overlain by horizontal beds.",
    FIG.clip('<rect x="10" y="90" width="300" height="100"/>', Array.from({ length: 9 }, (_, i) => `<path d="M${-120 + i * 55} 190L${-40 + i * 55} 80H${15 + i * 55}L${-65 + i * 55} 190Z" fill="${["#b98b5e", "#8a9a7b", "#c9a07a"][i % 3]}" stroke="#1e1a14"/>`).join("")) +
    '<rect x="10" y="20" width="300" height="35" fill="#d9d2b8" stroke="#1e1a14"/><rect x="10" y="55" width="300" height="35" fill="#e8c988" stroke="#1e1a14"/>' + FIG.line(10, 90, 310, 90, "#a3201a", 4) + FIG.path("M10 20H310V190H10Z")],
  chronologie: () => ["Coupe verticale. Une série de couches A est traversée par un filon B. Une faille F décale à la fois les couches A et le filon B. Une surface horizontale S tronque l’ensemble. Une couche C, intacte, recouvre S.",
    "Vertical cross-section. Bed series A is cut by a dyke B. A fault F offsets both series A and dyke B. A horizontal surface S truncates everything. An undisturbed bed C covers S.",
    [["M10 62H170V195H10Z", 0], ["M170 62H310V195H170Z", 30]].map(([d, s]) => FIG.clip(`<path d="${d}"/>`,
      `<g transform="translate(0 ${s})">` + ["#b98b5e", "#d9d2b8", "#8a9a7b", "#c9a07a"].map((c, i) => `<rect x="0" y="${20 + i * 45}" width="320" height="45" fill="${c}" stroke="#1e1a14" stroke-width=".8"/>`).join("") +
      '<path d="M40 215L262 -10H288L66 215Z" fill="#c3493b" stroke="#1e1a14"/></g>')).join("") +
    '<rect x="10" y="22" width="300" height="40" fill="#e8c988" stroke="#1e1a14"/>' + FIG.line(10, 62, 310, 62, "#1e1a14", 3.5) + FIG.line(170, 62, 170, 195, "#1e1a14", 3) + FIG.path("M10 22H310V195H10Z") +
    FIG.mark(40, 42, "C") + FIG.mark(290, 62, "S") + FIG.mark(170, 178, "F") + FIG.mark(35, 130, "A") + FIG.mark(116, 138, "B")],
  "contact-vertical": () => ["Carte topographique d’une vallée. Les courbes de niveau dessinent des V. Un contact géologique rouge traverse la vallée en ligne droite, sans dévier.",
    "Topographic map of a valley. Contour lines form V shapes. A red geological contact crosses the valley as a straight line, without bending.", valleyFigure("M45 205L275 15")],
  "contact-horizontal": () => ["Carte topographique d’une vallée. Les courbes de niveau dessinent des V. Un contact géologique rouge suit exactement la même forme en V, entre les courbes 450 m et 400 m.",
    "Topographic map of a valley. Contour lines form V shapes. A red geological contact follows exactly the same V shape, between the 450 m and 400 m contours.", valleyFigure("M10 140L160 90L310 140")],
  macles: () => ["Lame mince en lumière polarisée analysée. Un cristal allongé montre une alternance de fines bandes parallèles claires et sombres.",
    "Thin section under crossed polars. An elongated crystal shows alternating thin parallel light and dark bands.",
    thinSection("#6f7478", polygon(95, 60, 45, 6, FIG.random(5), 0.3, "#9aa0a2") + polygon(225, 150, 48, 6, FIG.random(9), 0.3, "#4c5154") + polygon(230, 55, 36, 6, FIG.random(3), 0.3, "#c8c4b4") + polygon(90, 150, 40, 6, FIG.random(8), 0.3, "#5e6569") +
      '<g transform="rotate(-22 160 100)">' + Array.from({ length: 9 }, (_, i) => `<rect x="85" y="${64 + i * 8}" width="150" height="8" fill="${i % 2 ? "#23272a" : "#e9e7de"}"/>`).join("") + '<rect x="85" y="64" width="150" height="72" fill="none" stroke="#1e1a14" stroke-width="2"/></g>')],
  grenue: () => ["Lame mince. Des cristaux tous visibles, de taille comparable, s’emboîtent sans laisser de pâte entre eux.",
    "Thin section. Crystals, all visible and of similar size, interlock without any groundmass between them.", (() => {
      const random = FIG.random(77);
      const node = Array.from({ length: 7 }, (_, y) => Array.from({ length: 8 }, (_, x) => [50 + x * 34 + (y % 2) * 14 + random() * 18, -5 + y * 36 + random() * 16]));
      const colors = ["#e6e2d6", "#d9a79a", "#b9bfc2", "#4a4640", "#e6e2d6", "#cfc7ad"];
      let art = "";
      for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++)
        art += FIG.path(`M${node[y][x]}L${node[y][x + 1]}L${node[y + 1][x + 1]}L${node[y + 1][x]}Z`, colors[Math.floor(random() * 6)], "#1e1a14", 1.3);
      return thinSection("#cfc7ad", art);
    })()],
  porphyrique: () => ["Lame mince. Quelques grands cristaux sont dispersés dans une pâte sombre remplie de très petites baguettes cristallines.",
    "Thin section. A few large crystals are scattered in a dark groundmass full of tiny crystal laths.", (() => {
      const random = FIG.random(41);
      const laths = Array.from({ length: 230 }, () => {
        const x = 65 + random() * 190, y = 5 + random() * 190, a = random() * 0.9 - 0.45;
        return FIG.line(x.toFixed(1), y.toFixed(1), (x + 7 * Math.cos(a)).toFixed(1), (y + 7 * Math.sin(a)).toFixed(1), "#d8d4c4", 1.3);
      }).join("");
      const big = [[115, 62, 44, 26, 20], [200, 88, 50, 30, -28], [138, 145, 46, 27, -8]]
        .map(([x, y, w, h, a]) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" transform="rotate(${a} ${x} ${y})" fill="#eeeade" stroke="#1e1a14" stroke-width="1.8"/>`).join("");
      return thinSection("#56524b", laths + big);
    })()],
  grainstone: (en) => ["Lame mince de calcaire. Des grains arrondis à couches concentriques se touchent. Les espaces entre eux sont remplis d’un ciment clair, sans boue.",
    "Limestone thin section. Rounded grains with concentric layers touch each other. The spaces between them are filled with clear cement, without mud.",
    thinSection("#f4f1e6", Array.from({ length: 6 }, (_, y) => Array.from({ length: 7 }, (_, x) => ooid(50 + x * 38 + (y % 2) * 19, 18 + y * 33)).join("")).join("")) + FIG.text(160, 212, en ? "Clear areas: calcite cement" : "Zones claires : ciment de calcite", 11)],
  wackestone: (en) => ["Lame mince de calcaire. Une quinzaine de grains isolés flottent dans une boue carbonatée sombre, sans se toucher.",
    "Limestone thin section. About fifteen isolated grains float in dark carbonate mud without touching each other.",
    thinSection("#8f8676", [[105, 60], [150, 35], [205, 55], [170, 85], [115, 110], [225, 105], [190, 135], [140, 150], [90, 140], [175, 172], [235, 140], [150, 115]].map(([x, y], i) =>
      i % 3 ? FIG.path(`M${x - 17} ${y + 4}Q${x} ${y - 22} ${x + 17} ${y + 4}Q${x} ${y - 6} ${x - 17} ${y + 4}Z`, "#f1ead6") : `<ellipse cx="${x}" cy="${y}" rx="16" ry="11" fill="#e6d9b8" stroke="#1e1a14"/>`).join("")) + FIG.text(160, 212, en ? "Dark background: carbonate mud · grains > 10%" : "Fond sombre : boue carbonatée · grains > 10 %", 11)],
  "mal-trie": () => ["Lame mince de grès. Les grains ont des contours anguleux et des tailles très différentes.",
    "Sandstone thin section. Grains have angular outlines and very different sizes.", (() => {
      const random = FIG.random(1234), placed = [];
      for (const r of [33, 28, 24, 18, 15, 13, ...Array(16).fill(8), ...Array(45).fill(4.5)])
        for (let k = 0; k < 300; k++) {
          const x = 70 + random() * 180, y = 10 + random() * 180;
          if (placed.every((p) => Math.hypot(p[0] - x, p[1] - y) > p[2] + r)) { placed.push([x, y, r]); break; }
        }
      return thinSection("#a58c6a", placed.map(([x, y, r], i) => polygon(x, y, r, 5, random, 0.35, ["#efe9d8", "#d8cfb8", "#c9c4bd"][i % 3])).join(""));
    })()],
  diagraphies: (en) => ["Diagraphies de puits sur quatre zones. Zone 1 : gamma ray fort, résistivité faible, neutron à gauche de la densité. Zone 2 : gamma ray faible, résistivité très forte, densité largement à gauche du neutron. Zone 3 : gamma ray faible, résistivité forte, courbes densité et neutron proches. Zone 4 : gamma ray faible, résistivité très faible, courbes densité et neutron proches.",
    "Well logs over four zones. Zone 1: high gamma ray, low resistivity, neutron left of density. Zone 2: low gamma ray, very high resistivity, density far left of neutron. Zone 3: low gamma ray, high resistivity, density and neutron curves close together. Zone 4: low gamma ray, very low resistivity, density and neutron curves close together.", (() => {
      const zones = [[120, 3, 2.5, 35], [30, 300, 2.15, 8], [32, 150, 2.3, 20], [30, 0.8, 2.32, 20]];
      const random = FIG.random(9);
      const curve = (x0, f, color, dash) => {
        const points = [];
        zones.forEach((z, i) => { for (let k = 0; k < 9; k++) points.push(`${(x0 + 78 * f(z) + (random() - 0.5) * 5).toFixed(1)} ${(46 + i * 42 + 2 + k * 4.7).toFixed(1)}`); });
        return `<path d="M${points.join("L")}" fill="none" stroke="${color}" stroke-width="1.8"${dash ? ' stroke-dasharray="4 2.5"' : ""}/>`;
      };
      return [0, 1, 2].map((i) => `<rect x="${36 + i * 94}" y="44" width="84" height="170" fill="#fff" stroke="#1e1a14"/>`).join("") +
        [1, 2, 3].map((i) => FIG.line(36, 44 + i * 42.5, 308, 44 + i * 42.5, "#999", 0.8, "3 3")).join("") + [0, 1, 2, 3].map((i) => FIG.mark(18, 66 + i * 42, i + 1)).join("") +
        FIG.text(78, 14, "Gamma ray", 10.5) + FIG.text(78, 27, "0 → 150 API", 9) + FIG.text(172, 14, en ? "Resistivity" : "Résistivité", 10.5) + FIG.text(172, 27, "0,2 → 2000 Ω·m".replace(",", en ? "." : ","), 9) +
        FIG.text(266, 14, (en ? "Density " : "Densité ") + "1,95 → 2,95".replaceAll(",", en ? "." : ","), 9, "middle", "#a3201a") + FIG.text(266, 27, "Neutron 45 → −15 %", 9, "middle", "#1c5f9c") + FIG.text(266, 39, en ? "red solid · blue dashed" : "rouge plein · bleu tireté", 8) +
        curve(39, (z) => z[0] / 150, "#2c6b2f") + curve(133, (z) => (Math.log10(z[1]) + 0.7) / 4, "#1e1a14") + curve(227, (z) => z[2] - 1.95, "#a3201a") + curve(227, (z) => (45 - z[3]) / 60, "#1c5f9c", true);
    })()],
  hodochrone: (en) => ["Graphique du temps d’arrivée en fonction de la distance à la source. La droite passe par 0 m et 0 ms, puis par 60 m et 40 ms. Sa pente change en ce point ; elle atteint ensuite 180 m à 80 ms.",
    "Graph of arrival time against distance from the source. The line goes through 0 m, 0 ms and 60 m, 40 ms. Its slope changes there; it then reaches 180 m at 80 ms.",
    [0, 1, 2, 3, 4].map((i) => FIG.line(45, 175 - i * 35, 300, 175 - i * 35, "#ccc", 0.8) + FIG.text(38, 179 - i * 35, i * 20, 10, "end")).join("") +
    [0, 1, 2, 3, 4, 5, 6].map((i) => FIG.line(45 + i * 40, 35, 45 + i * 40, 175, "#ccc", 0.8) + FIG.text(45 + i * 40, 189, i * 30, 10)).join("") + FIG.path("M45 25V175H305") +
    FIG.text(172, 204, "Distance (m)", 11) + FIG.text(48, 18, en ? "First-arrival time (ms)" : "Temps de première arrivée (ms)", 11, "start") + FIG.path("M45 175L125 105L285 35", "none", "#a3201a", 2.5) + [[45, 175], [85, 140], [125, 105], [165, 87.5], [205, 70], [245, 52.5], [285, 35]].map(([x, y]) => FIG.circle(x, y, 3, "#a3201a", "#a3201a")).join("")],
  piezometrie: () => ["Carte piézométrique. Les courbes, verticales sur la carte, valent de gauche à droite 52, 50, 48 et 46 mètres. Quatre flèches partent d’un point central : 1 vers le haut, 2 vers la gauche, 3 vers la droite, 4 vers le bas.",
    "Water-table map. The contours, vertical on the map, read 52, 50, 48 and 46 meters from left to right. Four arrows start from a central point: 1 up, 2 left, 3 right, 4 down.",
    '<rect x="10" y="10" width="300" height="190" fill="#e7eef0" stroke="#1e1a14"/>' + [52, 50, 48, 46].map((h, i) => FIG.path(`M${55 + i * 70} 10Q${63 + i * 70} 105 ${55 + i * 70} 200`, "none", "#1c5f9c", 2) + FIG.text(58 + i * 70, 24, h + " m", 11, "start", "#1c5f9c")).join("") +
    FIG.arrow(160, 90, 160, 50) + FIG.arrow(146, 105, 100, 105) + FIG.arrow(174, 105, 220, 105) + FIG.arrow(160, 120, 160, 160) + FIG.circle(160, 105, 4, "#1e1a14") + FIG.mark(177, 52, 1) + FIG.mark(98, 86, 2) + FIG.mark(222, 86, 3) + FIG.mark(177, 158, 4)],
  epicentre: () => ["Carte de trois stations sismiques. Chaque station est le centre d’un cercle dont le rayon est la distance au séisme. Les trois cercles se coupent au point 3 seulement ; les points 1, 2 et 4 sont ailleurs.",
    "Map of three seismic stations. Each station is the center of a circle whose radius is the distance to the earthquake. The three circles intersect at point 3 only; points 1, 2 and 4 lie elsewhere.", (() => {
      const e = [172, 104], stations = [[95, 62], [250, 60], [150, 175]];
      return '<rect x="10" y="10" width="300" height="190" fill="#eef0e4" stroke="#1e1a14"/>' + FIG.clip('<rect x="10" y="10" width="300" height="190"/>',
        stations.map(([x, y]) => FIG.circle(x, y, Math.hypot(x - e[0], y - e[1]).toFixed(2), "none", "#1c5f9c", 1.8)).join("")) +
        stations.map(([x, y]) => FIG.path(`M${x - 7} ${y + 5}H${x + 7}L${x} ${y - 8}Z`, "#1e1a14")).join("") +
        [[172, 38, 1], [60, 160, 2], [...e, 3], [262, 165, 4]].map(([x, y, n]) => FIG.circle(x, y, 3.5, "#a3201a", "#a3201a") + FIG.mark(x + 16, y - (n === 3 ? 0 : 6), n)).join("");
    })()],
  topographie: () => ["Carte topographique d’une colline. Les courbes de niveau sont espacées à gauche (zone 1), moyennement serrées en haut (zone 2) et très serrées à droite (zone 3). La zone 4 est au sommet.",
    "Topographic map of a hill. Contour lines are widely spaced on the left (zone 1), moderately spaced at the top (zone 2) and very close together on the right (zone 3). Zone 4 is at the summit.",
    '<rect x="5" y="5" width="310" height="195" fill="#eef0e4" stroke="#1e1a14"/>' + Array.from({ length: 6 }, (_, k) => {
      const l = 20 + k * 27, r = 300 - k * 8, ry = 88 - k * 13;
      return `<ellipse cx="${(l + r) / 2}" cy="102" rx="${(r - l) / 2}" ry="${ry}" fill="none" stroke="#9a6b3c" stroke-width="1.6"/>`;
    }).join("") + FIG.mark(74, 102, 1) + FIG.mark(180, 33, 2) + FIG.mark(280, 102, 3) + FIG.mark(208, 102, 4)],
  "log-granulometrique": (en) => ["Log sédimentaire. De la base vers le sommet, la largeur de la colonne diminue par paliers : gravier, sable grossier, sable fin, silt, argile.",
    "Sedimentary log. From base to top the column narrows step by step: gravel, coarse sand, fine sand, silt, clay.", (() => {
      const names = en ? ["Clay", "Silt", "Fine sand", "Coarse sand", "Gravel"] : ["Argile", "Silt", "Sable fin", "Sable gros.", "Gravier"];
      return names.map((n, i) => { const w = 48 + i * 48; return `<rect x="50" y="${20 + i * 30}" width="${w}" height="30" fill="${["#8d8f8a", "#b3a98f", "#e3d19a", "#d9b066", "#c08a4e"][i]}" stroke="#1e1a14"/>` + FIG.line(50 + w, 170, 50 + w, 176) + FIG.text(26 + w, 187, n, 8.5); }).join("") +
        FIG.line(50, 170, 300, 170) + FIG.arrow(30, 165, 30, 30) + FIG.text(30, 185, en ? "Base" : "Base", 10) + FIG.text(30, 20, en ? "Top" : "Sommet", 10);
    })()],
  ternaire: () => ["Diagramme triangulaire Q, F, L gradué de 20 en 20 % pour le pôle Q, placé en haut. Un point rouge est posé sur la ligne Q = 60 %.",
    "Q, F, L ternary diagram graduated every 20% for the Q apex, at the top. A red point sits on the Q = 60% line.", (() => {
      const at = (q, f, l) => [160 + (l - f) * 1.05, 182 - q * 1.6];
      const link = (a, b) => FIG.line(...at(...a), ...at(...b), "#9a9a9a", 0.9);
      return [20, 40, 60, 80].map((p) => link([p, 100 - p, 0], [p, 0, 100 - p]) + FIG.text(at(p, 100 - p, 0)[0] - 5, at(p, 100 - p, 0)[1] + 4, p, 10, "end")).join("") +
        FIG.path(`M${at(100, 0, 0)}L${at(0, 100, 0)}L${at(0, 0, 100)}Z`, "none", "#1e1a14", 2) + FIG.text(160, 15, "Q", 13) + FIG.text(45, 197, "F", 13) + FIG.text(275, 197, "L", 13) + FIG.circle(...at(60, 30, 10), 5, "#a3201a");
    })()],
  granulometrie: (en) => ["Courbe granulométrique. Abscisse logarithmique de 0,01 à 10 mm, ordonnée en pourcentage de passants. La courbe passe par 10 % à 0,1 mm et par 60 % à 0,6 mm.",
    "Grading curve. Logarithmic horizontal axis from 0.01 to 10 mm, vertical axis in percent passing. The curve goes through 10% at 0.1 mm and 60% at 0.6 mm.", (() => {
      const x = (d) => 45 + (Math.log10(d) + 2) * 86, y = (p) => 170 - p * 1.4;
      let art = "";
      for (let e = -2; e < 1; e++) for (let k = 1; k < 10; k++) art += FIG.line(x(k * 10 ** e), 30, x(k * 10 ** e), 170, k === 1 ? "#888" : "#ddd", 0.8);
      for (let p = 0; p <= 100; p += 10) art += FIG.line(45, y(p), 303, y(p), "#ddd", 0.8) + (p % 20 && p !== 10 ? "" : FIG.text(40, y(p) + 4, p, 9.5, "end"));
      return art + [0.01, 0.1, 1, 10].map((d) => FIG.text(x(d), 183, en ? d : String(d).replace(".", ","), 10)).join("") + FIG.path("M45 30V170H303V30Z") +
        FIG.path("M" + [[0.02, 0], [0.1, 10], [0.3, 38], [0.6, 60], [2, 92], [5, 100], [10, 100]].map(([d, p]) => `${x(d).toFixed(1)} ${y(p).toFixed(1)}`).join("L"), "none", "#a3201a", 2.5) +
        FIG.circle(x(0.1), y(10), 3.5, "#a3201a") + FIG.circle(x(0.6), y(60), 3.5, "#a3201a") + FIG.text(174, 199, en ? "Grain diameter (mm), log scale" : "Diamètre des grains (mm), échelle log", 10.5) + FIG.text(48, 20, en ? "Percent passing (%)" : "Passants (%)", 10.5, "start");
    })()],
  crateres: () => ["Vue verticale d’une surface planétaire. Le cratère 1 recouvre le bord du cratère 3, le cratère 4 recouvre le bord du cratère 1, et le cratère 2 recouvre le bord du cratère 4.",
    "Vertical view of a planetary surface. Crater 1 cuts the rim of crater 3, crater 4 cuts the rim of crater 1, and crater 2 cuts the rim of crater 4.",
    '<rect x="5" y="5" width="310" height="195" fill="#b9aa98" stroke="#1e1a14"/>' + [[92, 88, 62, 3, 70, 78], [165, 125, 45, 1, 160, 135], [222, 92, 36, 4, 220, 85], [256, 122, 22, 2, 256, 122]].map(([x, y, r, n, mx, my]) => FIG.circle(x, y, r, "#d8cbb9", "#3f352a", 2) + FIG.circle(x, y, r * 0.8, "#8f8171", "#3f352a", 1) + FIG.mark(mx, my, n)).join("")],
  "carotte-glace": (en) => ["Courbe du δ¹⁸O d’une carotte de glace en fonction de l’âge, de 0 à 140 000 ans. Zone 1, vers 5 000 ans : environ −35 ‰. Zone 2, vers 22 000 ans : minimum, environ −42 ‰. Zone 3, vers 80 000 ans : environ −38 ‰. Zone 4, vers 125 000 ans : environ −34 ‰.",
    "Ice-core δ¹⁸O curve against age, from 0 to 140,000 years. Zone 1, about 5,000 years: around −35‰. Zone 2, about 22,000 years: minimum, around −42‰. Zone 3, about 80,000 years: around −38‰. Zone 4, about 125,000 years: around −34‰.", (() => {
      const x = (a) => 45 + a * 1.85, y = (d) => 30 + (-33 - d) * 14;
      return [-34, -36, -38, -40, -42].map((d) => FIG.line(45, y(d), 304, y(d), "#ddd", 0.8) + FIG.text(40, y(d) + 4, "−" + -d, 10, "end")).join("") + [0, 40, 80, 120].map((a) => FIG.text(x(a), 186, a, 10)).join("") + FIG.path("M45 25V172H304") +
        FIG.path("M" + [[0, -35], [5, -34.8], [10, -35.4], [13, -38.5], [17, -41], [22, -42], [28, -40.8], [35, -39.3], [42, -40.5], [55, -39], [63, -41], [72, -38.8], [80, -38], [90, -38.9], [100, -37], [110, -37.8], [118, -35], [125, -34], [130, -36.5], [136, -41], [140, -41.3]].map(([a, d]) => `${x(a).toFixed(1)} ${y(d).toFixed(1)}`).join("L"), "none", "#1c5f9c", 2.2) +
        FIG.mark(x(7), 38, 1) + FIG.mark(x(26), 145, 2) + FIG.mark(x(80), 82, 3) + FIG.mark(x(112), 38, 4) + FIG.text(174, 201, en ? "Age (thousand years)" : "Âge (milliers d’années)", 10.5) + FIG.text(48, 18, "δ¹⁸O (‰)", 10.5, "start");
    })()],
  coquille: (en) => ["Coquille à deux valves. Vue de face : un plan de symétrie vertical partage la valve en deux moitiés identiques. Vue de profil : les deux valves sont de taille différente, et la plus grande est percée près du crochet.",
    "Two-valved shell. Front view: a vertical plane of symmetry divides the valve into two identical halves. Side view: the two valves differ in size, and the larger one has an opening near the beak.",
    FIG.path("M90 35C30 45 25 130 90 170C155 130 150 45 90 35Z", "#e2c79a") + [-44, -30, -15, 15, 30, 44].map((d) => FIG.path(`M90 38Q${90 + d * 0.9} 85 ${90 + d * 0.75} ${168 - Math.abs(d) * 0.75}`, "none", "#8a6a3a", 1)).join("") + FIG.line(90, 15, 90, 188, "#a3201a", 2, "6 4") +
    FIG.path("M240 45C195 55 195 140 243 172C236 130 236 85 240 45Z", "#e2c79a") + FIG.path("M240 45C268 65 272 140 243 172C236 130 236 85 240 45Z", "#cdb07f") + FIG.circle(232, 50, 4, "#1e1a14") + FIG.text(90, 203, en ? "Front view" : "Vue de face", 11) + FIG.text(240, 203, en ? "Side view" : "Vue de profil", 11)],
  sismogramme: (en) => ["Sismogramme gradué en secondes. Les ondes P arrivent à 10 s, les ondes S, de plus grande amplitude, à 22 s.",
    "Seismogram graduated in seconds. P waves arrive at 10 s; S waves, with larger amplitude, arrive at 22 s.", (() => {
      const random = FIG.random(17), x = (t) => 20 + t * 7;
      const points = Array.from({ length: 401 }, (_, i) => { const t = i / 10; const a = t < 10 ? 1.5 : t < 22 ? 14 * Math.exp(-(t - 10) / 9) + 2 : 48 * Math.exp(-(t - 22) / 7) + 2; return `${x(t).toFixed(1)} ${(95 + a * Math.sin(t * (t < 22 ? 9 : 5)) * (0.6 + 0.4 * random())).toFixed(1)}`; });
      return Array.from({ length: 21 }, (_, i) => FIG.line(x(i * 2), 160, x(i * 2), i % 5 ? 165 : 169) + (i % 5 ? "" : FIG.text(x(i * 2), 181, i * 2, 10))).join("") + FIG.line(20, 160, 300, 160) + FIG.path("M" + points.join("L"), "none", "#1e1a14", 1) +
        FIG.line(x(10), 35, x(10), 160, "#a3201a", 1.5, "4 3") + FIG.line(x(22), 35, x(22), 160, "#a3201a", 1.5, "4 3") + FIG.text(x(10), 29, "P", 13) + FIG.text(x(22), 29, "S", 13) + FIG.text(160, 198, en ? "Time (s)" : "Temps (s)", 11);
    })()],
};
function figureHTML(q) {
  if (!q.fig) return "";
  const en = state.lang === "en";
  const [fr, english, art] = FIGURES[q.fig](en);
  return `<figure class="q-fig"><svg viewBox="0 0 320 216" role="img" aria-label="${en ? english : fr}" font-family="system-ui,sans-serif">${art}</svg></figure>`;
}
