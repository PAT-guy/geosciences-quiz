// Textures schématiques des roches de l'atlas, dans l'ordre de data/rocks.js.
// Couleurs et proportions suivent les minéraux dominants de chaque roche.
const ROCK_TEXTURES = (() => {
  const Q = "#cfcfc6", KF = "#d99a82", PL = "#f0ece0", BT = "#3a332e", HB = "#3f4f45", PX = "#46523f", OL = "#93a552", LINE = "#4a4038";
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (mix) => {
    let k = rnd() * mix.reduce((sum, [, w]) => sum + w, 0);
    return (mix.find(([, w]) => (k -= w) <= 0) || mix[0])[0];
  };
  const bg = (c) => `<rect width="80" height="80" fill="${c}"/>`;
  const path = (d, c, w, f = "none") => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  // Cristaux jointifs : cellules de Voronoï sur une grille irrégulière.
  function crystals(n, mix, stroke = LINE) {
    const step = 80 / n, pts = [];
    for (let i = -1; i <= n; i++) for (let j = -1; j <= n; j++) pts.push([(i + 0.1 + rnd() * 0.8) * step, (j + 0.1 + rnd() * 0.8) * step]);
    return bg(PL) + pts.map(([x, y]) => {
      const r = step * 2;
      let cell = [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]];
      for (const [a, b] of pts) {
        const dx = a - x, dy = b - y;
        if ((!dx && !dy) || Math.hypot(dx, dy) > 3 * step) continue;
        const side = ([u, v]) => (u - (x + a) / 2) * dx + (v - (y + b) / 2) * dy;
        cell = cell.flatMap((p, i) => {
          const q = cell[(i + 1) % cell.length], s = side(p), t = side(q), out = s <= 0 ? [p] : [];
          if (s * t < 0) out.push([p[0] + ((q[0] - p[0]) * s) / (s - t), p[1] + ((q[1] - p[1]) * s) / (s - t)]);
          return out;
        });
      }
      return path("M" + cell.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L") + "Z", stroke, 0.7, pick(mix));
    }).join("");
  }
  // n éléments dispersés sans superposition grossière.
  function scatter(n, draw) {
    const side = Math.ceil(Math.sqrt(n)), step = 80 / side;
    return Array.from({ length: side * side }, (_, i) => draw(((i % side) + 0.2 + rnd() * 0.6) * step, (Math.floor(i / side) + 0.2 + rnd() * 0.6) * step)).join("");
  }
  const dots = (n, r0, r1, mix, stroke = "none") => scatter(n, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r0 + rnd() * (r1 - r0)).toFixed(1)}" fill="${pick(mix)}" stroke="${stroke}" stroke-width=".7"/>`);
  const laths = (n, len, wid, mix, angle = 180) => scatter(n, (x, y) => `<rect x="${(x - len / 2).toFixed(1)}" y="${(y - wid / 2).toFixed(1)}" width="${len}" height="${wid}" fill="${pick(mix)}" stroke="${LINE}" stroke-width=".5" transform="rotate(${((rnd() - 0.5) * angle).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
  const angular = (n, r, mix) => scatter(n, (x, y) => path("M" + [0, 1, 2, 3, 4].map((k) => { const a = k * 1.257 + rnd() * 0.6, d = r * (0.6 + rnd() * 0.5); return `${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`; }).join("L") + "Z", LINE, 0.6, pick(mix)));
  const waves = (rows, amp, mix, width) => Array.from({ length: rows }, (_, i) => { const y = ((i + 0.5) * 80) / rows, a = amp * (0.6 + rnd() * 0.8); return path(`M-2 ${y.toFixed(1)}q20 ${(-a).toFixed(1)} 41 0t43 0`, pick(mix), width); }).join("");
  const eyes = (n, rx, ry, f) => scatter(n, (x, y) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${LINE}" stroke-width=".6"/>`);
  const shell = (x, y, s) => path(`M${x - s} ${y}Q${x} ${y - 1.6 * s} ${x + s} ${y}Q${x} ${y + 0.5 * s} ${x - s} ${y}M${x} ${y - 0.7 * s}V${y}M${x - s / 2} ${y - 0.5 * s}L${x} ${y}L${x + s / 2} ${y - 0.5 * s}`, "#7d6a50", 0.9, "#efe4c8");
  const beds = (colors) => colors.map((c, i) => `<rect y="${(i * 80) / colors.length}" width="80" height="${80 / colors.length + 0.3}" fill="${c}"/>`).join("");
  return [
    () => crystals(8, [[Q, 30], [KF, 35], [PL, 25], [BT, 10]]),
    () => crystals(8, [[Q, 25], [KF, 12], [PL, 45], [BT, 10], [HB, 8]]),
    () => crystals(8, [[PL, 60], [HB, 30], [BT, 10]]),
    () => crystals(7, [["#b9bcb2", 50], [PX, 42], [OL, 8]]),
    () => crystals(8, [[OL, 65], [PX, 22], ["#6f7d3c", 13]]),
    () => crystals(10, [["#a9b56a", 60], ["#97a457", 37], ["#26241f", 3]]),
    () => crystals(7, [[KF, 80], [HB, 13], [PL, 7]]),
    () => crystals(8, [[KF, 40], [PL, 42], [HB, 18]]),
    () => crystals(6, [["#d8d9d4", 60], ["#c4c7c4", 36], [PX, 4]]),
    () => crystals(3, [[KF, 45], [Q, 30], [PL, 15], [BT, 10]]),
    () => bg("#3b3e40") + laths(36, 6, 1.2, [["#8c9191", 1]]) + dots(9, 1.6, 2.6, [[OL, 1]]) + dots(9, 1.5, 3, [["#1f2122", 1]], "#666b6b"),
    () => bg("#8b8c88") + laths(16, 9, 4, [[PL, 70], [HB, 30]]) + laths(49, 3, 0.8, [["#c3c3bb", 1]]),
    () => bg("#d8b3a0") + waves(9, 5, [["#c99a86", 1], ["#e6cbbb", 1]], 2) + dots(16, 1.5, 3, [[Q, 2], [KF, 1]], LINE),
    () => bg("#17191c") + path("M8 78Q20 30 74 10M22 80Q34 46 80 28M40 80Q50 60 80 48", "#4d545c", 1.6) + path("M2 40Q26 34 44 4L10 6Z", "#6f7882", 0.8, "#2c3238"),
    () => bg("#dcd8cc") + dots(100, 1.5, 4.2, [["#a8a294", 1], ["#8f897b", 1]], "#f3f0e6"),
    () => bg("#c5bdac") + laths(64, 6, 1, [["#e9e3d5", 1]], 30) + laths(9, 11, 5, [["#ead9c4", 1]], 30),
    () => bg("#7c867d") + laths(49, 6, 1, [["#a9b3a8", 1]], 26) + scatter(12, (x, y) => path(`M${x - 3} ${y - 2}L${x} ${y - 4}L${x + 3} ${y - 2}V${y + 2}L${x} ${y + 4}L${x - 3} ${y + 2}Z`, LINE, 0.6, "#dcdccf")),
    () => bg("#4c5a48") + [[6, 70, -60], [30, 74, -75], [50, 40, -50], [16, 34, -20], [58, 76, -80]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">${[0, 4, 8, 12].map((k) => `<path d="M${x} ${y + k - 6}h38" stroke="${OL}" stroke-width="1.8"/>`).join("")}</g>`).join(""),
    () => bg("#b98f57") + dots(100, 3, 4.2, [["#e5c88e", 3], ["#d9b878", 2], [Q, 1]], "#8d6a3c"),
    () => bg("#a5664c") + angular(64, 5.6, [[KF, 45], [Q, 40], [PL, 15]]),
    () => bg("#a88f68") + dots(100, 0.8, 1.6, [["#d8c08e", 1]]) + dots(16, 6, 10, [["#8a6a50", 1], ["#c7c2b4", 1], ["#7b8580", 1], ["#c08a62", 1]], LINE),
    () => beds(["#8b7f72", "#877b6e", "#8b7f72", "#83776b"]) + dots(100, 0.3, 0.6, [["#6b6056", 1]]) + path("M20 0L26 22L18 44L28 80M26 22L60 30L80 24M18 44L0 52M60 30L56 80", "#5d5249", 1),
    () => beds(["#6f7a78", "#5f6a69", "#77827f", "#636e6c", "#7b8683", "#5c6665", "#717c7a", "#606b69", "#7a8582", "#646f6d"]) + dots(64, 0.3, 0.6, [["#45504e", 1]]),
    () => bg("#5a5c55") + angular(81, 3.6, [[Q, 30], [PL, 25], ["#34362f", 25], ["#8b7f66", 20]]),
    () => beds(["#d9d2bb", "#cec6ae", "#d9d2bb"]) + shell(20, 20, 9) + shell(56, 34, 7) + shell(28, 60, 7) + shell(62, 66, 10) + dots(36, 0.6, 1.4, [["#a99f85", 1]]),
    () => bg("#f5f3ea") + dots(100, 0.5, 1.3, [["#dcd8c9", 1]], "#cbc6b5") + `<ellipse cx="54" cy="56" rx="13" ry="6" fill="#4a4a48" stroke="#d9d4c4" stroke-width="2"/>`,
    () => bg("#d6ccb0") + [[22, 24, 15], [58, 20, 12], [54, 58, 17], [16, 62, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#efe6cd" stroke="#8a7857" stroke-width="1.2"/>` + path(Array.from({ length: 12 }, (_, k) => { const a = k * 0.5236; return `M${(x + r * 0.35 * Math.cos(a)).toFixed(1)} ${(y + r * 0.35 * Math.sin(a)).toFixed(1)}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; }).join(""), "#8a7857", 1)).join(""),
    () => bg("#c9b48c") + Array.from({ length: 100 }, (_, i) => { const x = (i % 10) * 8 + (Math.floor(i / 10) % 2) * 4, y = Math.floor(i / 10) * 8 + 4; return path(`M${x - 4} ${y}L${x + 1} ${y - 5}L${x + 5} ${y}L${x} ${y + 5}Z`, "#8f7a52", 0.6, pick([["#dcc9a2", 1], ["#d0bb90", 1], ["#e5d6b6", 1]])); }).join(""),
    () => bg("#efece0") + path("M10 44Q8 18 34 14Q66 8 72 34Q76 62 48 68Q14 74 10 44Z", "#e2dac4", 5, "#43403c") + path("M22 58Q24 32 58 24M30 62Q36 42 66 36", "#77716a", 1.2),
    () => beds(["#8a4d3b", "#a8644c", "#7c4334", "#94553f", "#b0705a", "#83483a"]) + path("M0 13H80M0 27H80M0 40H80M0 53H80M0 67H80", "#5a2f25", 1.4),
    () => bg("#e3cfa6") + waves(10, 6, [["#c9a468", 1], ["#f3e6c8", 1], ["#b58c50", 1]], 2.6) + eyes(12, 4, 1.6, "#6b5232"),
    () => bg("#e8e4e0") + scatter(9, (x, y) => `<rect x="${(x - 11).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="22" height="22" fill="${pick([["#f7f4f1", 2], ["#ecd6d0", 1]])}" stroke="#a89c97" stroke-width="1" transform="rotate(${(rnd() * 24 - 12).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`),
    () => beds(["#1b1b1d", "#2c2c30", "#141416", "#39393e", "#1b1b1d", "#26262a", "#141416", "#333338"]) + path("M18 0V80M46 0V80M70 0V80", "#55555c", 0.8),
    () => bg("#8b7a5a") + dots(64, 2.6, 4.2, [["#c4ad7c", 1], ["#6d5d42", 1], ["#a8916a", 1]], "#4d412d") + dots(64, 0.8, 1.2, [["#3f3525", 1]]),
    () => crystals(8, [["#f6f5f2", 60], ["#e8e7e4", 40]], "#b9bab8") + path("M-2 24Q20 34 38 22T82 30M-2 62Q26 50 46 62T82 56", "#8d969a", 2.4),
    () => crystals(10, [["#ded9d0", 50], ["#cfc8bd", 35], ["#e4cfc2", 15]], "#a79f94"),
    () => bg("#56606a") + path(Array.from({ length: 17 }, (_, i) => `M-2 ${i * 6 - 10}L82 ${i * 6 + 4}`).join(""), "#3a434c", 1.2) + path("M-2 30L82 44L82 47L-2 33Z", "#7d8892", 0.5, "#7d8892"),
    () => bg("#cdbfae") + waves(5, 9, [[BT, 1], ["#4d443c", 1]], 5) + waves(6, 7, [["#efe6d8", 2], [KF, 1]], 4),
    () => bg("#2f3d35") + laths(64, 9, 2.6, [["#22302a", 2], ["#4a6153", 1], [PL, 1]], 30),
    () => bg("#8e897c") + waves(16, 5, [["#c9c5b6", 2], ["#5e594e", 1], ["#e5e1d2", 1]], 2.6) + eyes(9, 4, 3.6, "#8c3a3a"),
    () => crystals(9, [["#6f9a58", 60], ["#5c8549", 40]], "#3d5a32") + dots(16, 3.6, 5.6, [["#a8322f", 1]], "#5d1c1c"),
    () => bg("#41664f") + scatter(16, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${pick([["#55806a", 1], ["#34543f", 1], ["#6b957a", 1]])}"/>`) + path("M-2 20Q24 8 40 34T82 40M8 82Q20 52 46 60T82 66M50 -2Q44 20 62 30T82 14", "#c8dcc4", 1.6),
    () => crystals(14, [["#4d4a4c", 40], ["#5d595b", 35], ["#423f41", 25]], "#332f31") + dots(9, 1.8, 2.6, [["#8b8288", 1]]),
    () => bg("#6b645a") + waves(26, 2, [["#4b453d", 2], ["#8d8576", 1], ["#a59c8b", 1]], 1.6) + eyes(9, 6, 2.6, "#dcc7b0"),
  ].map((draw, i) => () => { seed = 7919 * (i + 1); return draw(); });
})();
function rockSVG(i) {
  if (!ROCK_TEXTURES[i]) return "";
  return `<svg viewBox="0 0 80 80" width="70" height="70" aria-hidden="true">${ROCK_TEXTURES[i]()}</svg>`;
}
