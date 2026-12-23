// Analyse sismique : sections synthétiques à interpréter. Chaque trace est la
// somme des réflecteurs du modèle, convolués par une ondelette de Ricker.
// x va de 0 à 1 (6 km), t est le temps double en secondes (0 à 2 s).
const SEISMIC = (() => {
  const START = [0.1, 0.12];
  const NX = 360, NT = 400, KM = 6, TMAX = 2, V = 2500;
  const tr = (fr, en) => (state.lang === "en" ? en : fr);
  const num = (v, d) => v.toLocaleString(tr("fr-FR", "en-GB"), { minimumFractionDigits: d, maximumFractionDigits: d });
  function random(seed) {
    return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  }
  const bell = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
  // Pile de couches : [profondeur en temps, coefficient de réflexion].
  function stack(seed, from = 0.45, to = 2.3) {
    const rnd = random(seed), out = [];
    for (let s = from; s < to; s += 0.045 + rnd() * 0.06) out.push([s, (rnd() - 0.5) * 0.5]);
    return out;
  }
  const line = (f, a = 0, b = 1) => Array.from({ length: 61 }, (_, i) => { const x = a + ((b - a) * i) / 60; return [x, f(x)]; });

  const sea = (x) => 0.34 + 0.06 * x;
  const faultX = (t) => 0.42 + 0.16 * t;
  const THROW = 0.13;
  const foldUp = (x) => 0.26 * bell(x, 0.52, 0.2);
  const TOP = 1.02, BASE = 1.24, FLAT = 0.88;
  const saltHalf = (t) => (t < 0.72 ? 0 : 0.055 + 0.075 * Math.min(1, Math.sqrt((t - 0.72) / 0.25)) + 0.03 * Math.max(0, t - 1.3));
  const saltTop = (x) => { for (let t = 0.7; t < 1.2; t += 0.004) if (Math.abs(x - 0.5) < saltHalf(t)) return t; return null; };
  const erosion = (x) => 0.86 + 0.035 * Math.sin(x * 7);
  const seabed = (x) => 0.42 + 0.14 * x;
  const wedge = (x) => 0.004 + 0.085 * (1 - x);

  // near(x, t) : la réponse est-elle juste ? marks : tracés de l'interprétation.
  const CASES = [
    {
      name: ["Fond marin", "Seabed"],
      ask: ["Touche la réflexion du fond marin.", "Tap the seabed reflection."],
      why: [
        "C'est la première réflexion continue sous la colonne d'eau, qui ne renvoie presque rien. L'impédance augmente de l'eau au sédiment : le coefficient est positif, affiché en rouge ici.",
        "It is the first continuous reflection below the water column, which returns almost nothing. Impedance rises from water to sediment, so the coefficient is positive, shown in red here.",
      ],
      reflectors: () => { const beds = stack(11); return (x) => [[sea(x), 0.6], ...beds.map(([s, r]) => [s + 0.05 * x + 0.02 * Math.sin(5 * x + s), r])]; },
      near: (x, t) => Math.abs(t - sea(x)) < 0.05,
      marks: () => [[line(sea), ["fond marin", "seabed"], 0.06, -0.05]],
    },
    {
      name: ["Faille normale", "Normal fault"],
      ask: ["Touche le plan de faille.", "Tap the fault plane."],
      why: [
        "Les réflexions s'interrompent puis reprennent plus bas à droite. La faille plonge vers la droite et le compartiment au-dessus d'elle est descendu : elle est normale. Le plan se déduit de l'alignement des terminaisons, il ne donne pas forcément sa propre réflexion.",
        "Reflections stop, then resume lower on the right. The fault dips to the right and the block above it moved down, so it is normal. The plane is inferred from aligned terminations; it does not always reflect by itself.",
      ],
      reflectors: () => { const beds = stack(23, 0.4); return (x) => beds.flatMap(([s, r]) => [x < faultX(s) ? [s, r] : null, x > faultX(s + THROW) ? [s + THROW, r] : null].filter(Boolean)); },
      near: (x, t) => t > 0.35 && Math.abs(x - faultX(t)) < 0.045,
      marks: () => [[[[faultX(0.38), 0.38], [faultX(1.98), 1.98]], ["faille normale", "normal fault"], 0.02, -0.03]],
    },
    {
      name: ["Piège et gaz", "Trap and gas"],
      ask: ["Touche l'indice direct d'un contact entre fluides.", "Tap the direct indicator of a fluid contact."],
      why: [
        "Une réflexion horizontale coupe les couches plissées : c'est un point plat (flat spot), l'image possible du contact entre gaz et eau. Au-dessus, le toit du réservoir devient très négatif (bright spot), car le gaz abaisse l'impédance du grès. Ces indices ne prouvent pas un gisement : seul le forage tranche.",
        "A horizontal reflection cuts across the folded beds: a flat spot, possibly the gas-water contact. Above it, the top of the reservoir turns strongly negative (bright spot) because gas lowers the impedance of the sandstone. These clues do not prove a discovery: only drilling does.",
      ],
      reflectors: () => {
        const beds = stack(37, 0.4).filter(([s]) => Math.abs(s - TOP) > 0.05 && Math.abs(s - BASE) > 0.05 && (s < TOP || s > BASE)).map(([s, r]) => [s, r * 0.7]);
        return (x) => {
          const top = TOP - foldUp(x), base = BASE - foldUp(x), up = (s) => foldUp(x) * Math.min(1, s / 0.9);
          return [...beds.map(([s, r]) => [s - up(s), r]), [top, top < FLAT ? -0.6 : 0.16], [base, 0.2], ...(top < FLAT && base > FLAT ? [[FLAT, 0.4]] : [])];
        };
      },
      near: (x, t) => TOP - foldUp(x) < FLAT + 0.02 && Math.abs(t - FLAT) < 0.035,
      marks: () => [
        [line((x) => TOP - foldUp(x)), ["toit du réservoir", "top reservoir"], 0.02, -0.05],
        [line(() => FLAT, 0.385, 0.655), ["point plat", "flat spot"], 0.29, 0.02],
      ],
    },
    {
      name: ["Dôme de sel", "Salt dome"],
      ask: ["Touche l'intérieur du corps salifère.", "Tap inside the salt body."],
      why: [
        "Le sel n'a pas de litage : l'intérieur du dôme est presque sans réflexion. Son toit réfléchit fortement et les couches voisines se redressent contre ses flancs, où des pièges peuvent se former. Le sel est rapide (environ 4 500 m/s), ce qui remonte artificiellement les réflexions situées dessous dans une section en temps.",
        "Salt has no bedding, so the inside of the dome returns almost nothing. Its top reflects strongly and neighbouring beds turn up against its flanks, where traps may form. Salt is fast (about 4,500 m/s), which artificially pulls up reflections beneath it on a time section.",
      ],
      reflectors: () => {
        const beds = stack(41, 0.35);
        return (x) => {
          const top = saltTop(x), out = [];
          for (const [s, r] of beds) {
            const d = Math.max(0, Math.abs(x - 0.5) - saltHalf(s)), t = s - 0.2 * Math.exp(-((d / 0.1) ** 2)) * Math.min(1, Math.max(0, s - 0.35) / 0.6);
            if (top === null || t < top - 0.02) if (Math.abs(x - 0.5) >= saltHalf(t)) out.push([t, r]);
          }
          if (top !== null) out.push([top, 0.6]);
          return out;
        };
      },
      near: (x, t) => t > 0.76 && Math.abs(x - 0.5) < saltHalf(t),
      marks: () => { const ts = Array.from({ length: 40 }, (_, i) => 0.73 + i * 0.0321); return [[[...ts.slice().reverse().map((t) => [0.5 - saltHalf(t), t]), ...ts.map((t) => [0.5 + saltHalf(t), t])], ["sel", "salt"], 0.045, -0.35]]; },
    },
    {
      name: ["Discordance", "Unconformity"],
      ask: ["Touche la surface de discordance.", "Tap the unconformity."],
      why: [
        "Sous la surface, les couches inclinées sont tronquées par l'érosion. Au-dessus, les couches sont presque horizontales. Dépôt, basculement, érosion, puis nouveau dépôt : du temps manque dans l'enregistrement.",
        "Below the surface, tilted beds are truncated by erosion. Above it, beds are almost horizontal. Deposition, tilting, erosion, then renewed deposition: time is missing from the record.",
      ],
      reflectors: () => {
        const low = stack(53, 0.3, 2.8), high = stack(59, 0.35, 0.84);
        return (x) => [...low.map(([s, r]) => [s - 0.75 * (x - 0.35), r]).filter(([t]) => t > erosion(x) + 0.02), ...high.map(([s, r]) => [s + (erosion(x) - 0.86) * Math.max(0, (s - 0.35) / 0.5), r]), [erosion(x), 0.45]];
      },
      near: (x, t) => Math.abs(t - erosion(x)) < 0.045,
      marks: () => [[line(erosion), ["discordance", "unconformity"], 0.03, -0.05]],
    },
    {
      name: ["Multiple", "Multiple"],
      ask: ["Une réflexion n'est pas une couche : touche le multiple du fond marin.", "One reflection is not a layer: tap the seabed multiple."],
      why: [
        "L'onde a fait deux allers-retours dans l'eau. Le multiple arrive donc au double du temps du fond marin, avec une pente double et une polarité inversée par le rebond à la surface de l'eau. Il recoupe les vraies couches.",
        "The wave made two round trips in the water. The multiple therefore arrives at twice the seabed time, with twice the slope and a polarity flipped by the bounce at the sea surface. It cuts across the real beds.",
      ],
      reflectors: () => { const beds = stack(67, 0.62); return (x) => [[seabed(x), 0.7], ...beds.map(([s, r]) => [s - 0.06 * x, r * 0.6]), [2 * seabed(x), -0.42]]; },
      near: (x, t) => Math.abs(t - 2 * seabed(x)) < 0.05,
      marks: () => [[line(seabed), ["fond marin : t", "seabed: t"], 0.03, -0.05], [line((x) => 2 * seabed(x)), ["multiple : 2t", "multiple: 2t"], 0.03, -0.05]],
    },
    {
      name: ["Résolution", "Resolution"],
      ask: [
        "Ce banc s'amincit vers la droite. Touche l'endroit où son toit et sa base cessent d'être séparables. Change ensuite la fréquence : le point se déplace.",
        "This bed thins to the right. Tap where its top and base stop being separable. Then change the frequency: the point moves.",
      ],
      why: null,
      reflectors: () => (x) => [[0.9, 0.5], [0.9 + wedge(x), -0.5]],
      near: (x, t, f) => Math.abs(x - limit(f)) < 0.09 && Math.abs(t - 0.92) < 0.12,
      marks: (f) => [[[[limit(f), 0.78], [limit(f), 1.08]], ["épaisseur λ/4", "thickness λ/4"], 0.015, -0.03]],
    },
  ];
  // Abscisse où l'épaisseur du biseau vaut λ/4, soit un écart de temps de 1/(2f).
  const limit = (f) => Math.max(0.02, Math.min(0.98, 1 - (1 / (2 * f) - 0.004) / 0.085));
  const quarter = (f) => V / f / 4;

  function ricker(f) {
    return (t) => { const a = (Math.PI * f * t) ** 2; return (1 - 2 * a) * Math.exp(-a); };
  }
  // Amplitudes trace par trace. Le bruit passe par la même ondelette que le signal.
  function synth(i, f, noise) {
    const at = CASES[i].reflectors(), wave = ricker(f), dt = TMAX / NT, half = Math.ceil(1.4 / f / dt), rnd = random(101 + i), data = new Float32Array(NX * NT);
    const add = (ix, t, r) => {
      const c = Math.round(t / dt);
      for (let k = Math.max(0, c - half); k < Math.min(NT, c + half); k++) data[ix * NT + k] += r * wave(k * dt - t);
    };
    for (let ix = 0; ix < NX; ix++) {
      for (const [t, r] of at(ix / (NX - 1))) if (t < TMAX + 0.05) add(ix, t, r);
      if (noise) for (let k = 0; k < 60; k++) add(ix, rnd() * TMAX, (rnd() - 0.5) * noise);
    }
    return data;
  }

  const ui = { i: 0, f: 30, noise: 0.15, mode: "color", done: new Set(), tries: 0, shown: false, cursor: START.slice() };
  const text = (pair) => tr(pair[0], pair[1]);
  let canvas, data, box;

  function draw() {
    const width = canvas.clientWidth || 700, height = Math.round(Math.max(260, width * 0.58)), ratio = Math.min(3, window.devicePixelRatio || 1);
    canvas.style.height = height + "px";
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const g = canvas.getContext("2d");
    g.scale(ratio, ratio);
    const m = { l: 40, r: 8, t: 26, b: 8 }, w = width - m.l - m.r, h = height - m.t - m.b;
    const X = (x) => m.l + x * w, Y = (t) => m.t + (t / TMAX) * h;
    box = { m, w, h };
    g.fillStyle = "#12363c";
    g.fillRect(0, 0, width, height);
    if (ui.mode === "wiggle") {
      g.fillStyle = "#fbfaf4";
      g.fillRect(m.l, m.t, w, h);
      const step = Math.max(3, Math.round((NX * 6) / w)), gain = (w / NX) * step * 4;
      g.strokeStyle = g.fillStyle = "#172f32";
      g.lineWidth = 0.6;
      g.save();
      g.beginPath();
      g.rect(m.l, m.t, w, h);
      g.clip();
      for (let ix = 0; ix < NX; ix += step) {
        const x0 = X(ix / (NX - 1));
        g.beginPath();
        for (let k = 0; k < NT; k++) g.lineTo(x0 + data[ix * NT + k] * gain, Y((k / NT) * TMAX));
        g.stroke();
        g.beginPath();
        g.moveTo(x0, m.t);
        for (let k = 0; k < NT; k++) g.lineTo(x0 + Math.max(0, data[ix * NT + k]) * gain, Y((k / NT) * TMAX));
        g.lineTo(x0, m.t + h);
        g.fill();
      }
      g.restore();
    } else {
      const image = new ImageData(NX, NT);
      for (let ix = 0; ix < NX; ix++) for (let k = 0; k < NT; k++) {
        const a = Math.max(-1, Math.min(1, data[ix * NT + k] * 3)), p = (k * NX + ix) * 4, fade = 1 - Math.abs(a);
        const c = ui.mode === "gray" ? [128 - 122 * a, 128 - 122 * a, 128 - 122 * a] : a > 0 ? [250 - 60 * a, 248 * fade + 38 * a, 242 * fade + 34 * a] : [248 * fade + 26 * -a, 248 * fade + 74 * -a, 246 - 100 * -a];
        image.data.set([c[0], c[1], c[2], 255], p);
      }
      const small = document.createElement("canvas");
      small.width = NX;
      small.height = NT;
      small.getContext("2d").putImageData(image, 0, 0);
      g.imageSmoothingEnabled = true;
      g.drawImage(small, m.l, m.t, w, h);
    }
    g.font = "11px system-ui,sans-serif";
    g.fillStyle = "#fff2d0";
    g.textAlign = "right";
    for (const t of [0, 0.5, 1, 1.5, 2]) g.fillText(num(t, 1) + " s", m.l - 5, Y(t) + (t === 0 ? 8 : t === 2 ? 0 : 4));
    g.textAlign = "center";
    for (let km = 0; km <= KM; km += 2) g.fillText(km + " km", X(km / KM) + (km ? (km === KM ? -14 : 0) : 14), 17);
    if (ui.shown) {
      for (const [points, label, dx, dt] of CASES[ui.i].marks(ui.f)) {
        const trace = () => { g.beginPath(); points.forEach(([x, t]) => g.lineTo(X(x), Y(t))); g.stroke(); };
        g.lineJoin = "round";
        g.strokeStyle = "#0c252a"; g.lineWidth = 5; trace();
        g.strokeStyle = "#ffd18b"; g.lineWidth = 2.5; trace();
        g.font = "600 13px system-ui,sans-serif";
        const s = text(label), lw = g.measureText(s).width + 12, mid = label[0] === "sel" ? [0.5 - lw / w / 2, 1.3] : [points[0][0] + dx, points[0][1] + dt];
        const lx = Math.max(m.l + 2, Math.min(m.l + w - lw - 2, X(mid[0]))), ly = Math.max(m.t + 20, Y(mid[1]));
        g.fillStyle = "#0c252a"; g.fillRect(lx, ly - 15, lw, 20);
        g.fillStyle = "#ffd18b"; g.textAlign = "left"; g.fillText(s, lx + 6, ly);
      }
    }
    const [cx, ct] = ui.cursor;
    for (const [c, lw] of [["#0c252a", 4], ["#fff", 1.6]]) {
      g.strokeStyle = c; g.lineWidth = lw; g.beginPath();
      g.moveTo(X(cx) - 9, Y(ct)); g.lineTo(X(cx) + 9, Y(ct)); g.moveTo(X(cx), Y(ct) - 9); g.lineTo(X(cx), Y(ct) + 9); g.stroke();
    }
  }
  const $ = (id) => document.getElementById("sis-" + id);
  function readout() {
    const [x, t] = ui.cursor;
    $("pos").textContent = tr(
      `Curseur : ${num(x * KM, 1)} km, ${num(t, 2)} s en temps double, soit environ ${num(Math.round((V * t) / 2 / 10) * 10, 0)} m à 2 500 m/s.`,
      `Cursor: ${num(x * KM, 1)} km, ${num(t, 2)} s two-way time, about ${num(Math.round((V * t) / 2 / 10) * 10, 0)} m at 2,500 m/s.`,
    );
    $("res").textContent = tr(
      `${ui.f} Hz : longueur d'onde ${num(V / ui.f, 0)} m, limite de résolution verticale λ/4 ≈ ${num(quarter(ui.f), 0)} m`,
      `${ui.f} Hz: wavelength ${num(V / ui.f, 0)} m, vertical resolution limit λ/4 ≈ ${num(quarter(ui.f), 0)} m`,
    );
  }
  function why() {
    const c = CASES[ui.i];
    return c.why ? text(c.why) : tr(
      `À ${ui.f} Hz, la limite est proche de λ/4, soit ${num(quarter(ui.f), 0)} m. En dessous, les deux réflexions se confondent : le banc reste parfois détectable, mais son épaisseur ne se lit plus directement.`,
      `At ${ui.f} Hz the limit is close to λ/4, or ${num(quarter(ui.f), 0)} m. Below it, the two reflections merge: the bed may still be detected, but its thickness can no longer be read directly.`,
    );
  }
  function feedback(kind) {
    const lead = { ok: tr("Exact. ", "Correct. "), miss: tr("Ce n'est pas ça. Regarde la continuité et la pente des réflexions, puis réessaie.", "Not there. Look at the continuity and slope of the reflections, then try again."), show: tr("Interprétation affichée. ", "Interpretation shown. "), "": "" }[kind];
    $("msg").textContent = kind === "ok" || kind === "show" ? lead + why() : lead;
    $("msg").hidden = !kind;
  }
  function refresh() {
    data = synth(ui.i, ui.f, ui.noise);
    draw();
    readout();
  }
  function chips() {
    $("cases").innerHTML = CASES.map((c, i) => `<button class="chip${i === ui.i ? " on" : ""}" aria-pressed="${i === ui.i}" onclick="SEISMIC.open(${i})">${ui.done.has(i) ? "✓ " : ""}${text(c.name)}</button>`).join("");
    $("count").textContent = tr(`${ui.done.size} / ${CASES.length} sections réussies pendant cette visite`, `${ui.done.size} / ${CASES.length} sections solved this visit`);
  }
  function open(i) {
    Object.assign(ui, { i, tries: 0, shown: false, cursor: START.slice() });
    chips();
    $("ask").textContent = text(CASES[i].ask);
    feedback("");
    refresh();
  }
  function answer() {
    if (ui.shown) return;
    const [x, t] = ui.cursor;
    if (CASES[ui.i].near(x, t, ui.f)) {
      ui.done.add(ui.i);
      ui.shown = true;
      chips();
      feedback("ok");
    } else feedback("miss");
    draw();
    readout();
  }
  function show() {
    ui.shown = true;
    feedback("show");
    draw();
  }
  const next = () => open((ui.i + 1) % CASES.length);
  function set(key, value) {
    ui[key] = value;
    if (key === "mode") {
      document.querySelectorAll("#sis-modes .chip").forEach((b) => { const on = b.dataset.mode === value; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      return draw();
    }
    if (ui.shown && ui.i === CASES.length - 1 && key === "f") feedback("show");
    refresh();
  }
  async function course() {
    go("courses");
    await loadPack(langPack("cours"));
    openCourse("geophysique");
  }
  const STEPS = [
    ["Se repérer", "Get oriented", "Lis les axes. L'axe vertical est un temps aller-retour, pas une profondeur. Vérifie l'exagération verticale et la convention de polarité.", "Read the axes. The vertical axis is two-way time, not depth. Check the vertical exaggeration and the polarity convention."],
    ["Pointer les horizons", "Pick horizons", "Pars d'un puits si tu en as un. Suis les réflexions continues et fortes, de proche en proche, en revenant au point de départ pour vérifier la boucle.", "Start from a well if you have one. Follow strong, continuous reflections step by step and close the loop back to the start."],
    ["Tracer les failles", "Draw faults", "Relie les terminaisons alignées et les décalages d'horizons. Contrôle que le rejet reste cohérent d'un horizon à l'autre.", "Join aligned terminations and horizon offsets. Check that the throw stays consistent between horizons."],
    ["Lire les géométries", "Read geometries", "Troncature, biseau d'aggradation (onlap), biseau de progradation (downlap) : ces terminaisons délimitent les séquences de dépôt.", "Truncation, onlap and downlap: these terminations bound depositional sequences."],
    ["Douter", "Challenge it", "Multiples, effets de vitesse sous le sel, bruit : cherche ce qui peut imiter la géologie. Propose toujours une deuxième interprétation.", "Multiples, velocity effects below salt, noise: look for what may mimic geology. Always propose a second interpretation."],
  ];
  function render() {
    const root = document.getElementById("s-seismic");
    root.innerHTML = `
<button class="back-btn" onclick="go('home')">← ${tr("Accueil", "Home")}</button>
<h2 class="sec-hdr">${svgIcon("seismic")} ${tr("Analyse sismique", "Seismic interpretation")}</h2>
<p class="sec-sub">${tr("Sept sections à interpréter, puis la méthode pas à pas. Les données sont synthétiques : calculées pour l'exercice, elles ne représentent aucun site réel.", "Seven sections to interpret, then the method step by step. The data are synthetic: computed for practice, they represent no real site.")}</p>
<div class="sis-row" id="sis-cases"></div>
<div class="card">
<p id="sis-ask" class="sis-ask"></p>
<canvas id="sis-canvas" tabindex="0" role="application" aria-label="${tr("Section sismique. Flèches pour déplacer le curseur, Entrée pour répondre.", "Seismic section. Arrow keys move the cursor, Enter answers.")}" aria-describedby="sis-ask sis-pos"></canvas>
<p id="sis-pos" class="sis-small"></p>
<p id="sis-msg" class="note" role="status" hidden></p>
<div class="sis-row"><button class="btn-s" onclick="SEISMIC.show()">${tr("Voir l'interprétation", "Show interpretation")}</button><button class="btn-p" onclick="SEISMIC.next()">${tr("Section suivante", "Next section")} →</button></div>
<p id="sis-count" class="sis-small"></p>
</div>
<div class="card sis-controls">
<div class="sis-row" id="sis-modes" role="group" aria-label="${tr("Affichage", "Display")}">${[["color", tr("Couleur", "Colour")], ["gray", tr("Gris", "Grey")], ["wiggle", tr("Traces", "Wiggle")]].map(([m, s]) => `<button class="chip${ui.mode === m ? " on" : ""}" data-mode="${m}" aria-pressed="${ui.mode === m}" onclick="SEISMIC.set('mode','${m}')">${s}</button>`).join("")}</div>
<label>${tr("Fréquence dominante", "Dominant frequency")}<input type="range" min="10" max="80" step="5" value="${ui.f}" oninput="SEISMIC.set('f',+this.value)"></label>
<label>${tr("Bruit", "Noise")}<input type="range" min="0" max="0.6" step="0.05" value="${ui.noise}" oninput="SEISMIC.set('noise',+this.value)"></label>
<p id="sis-res" class="sis-small"></p>
<p class="sis-small">${tr("Convention : une hausse d'impédance donne une amplitude positive, en rouge (couleur), en noir (gris) ou remplie (traces). D'autres jeux de données utilisent la convention inverse.", "Convention: an increase in impedance gives a positive amplitude, shown in red (colour), black (grey) or filled (wiggle). Other datasets use the opposite convention.")}</p>
</div>
<h3 class="sis-h">${tr("La méthode", "The method")}</h3>
<ol class="sis-steps">${STEPS.map(([a, b, c, d]) => `<li class="card"><b>${tr(a, b)}</b><span>${tr(c, d)}</span></li>`).join("")}</ol>
<h3 class="sis-h">${tr("Trois formules à connaître", "Three formulas to know")}</h3>
<div class="note"><b>Z = ρ × V</b> : ${tr("impédance acoustique, produit de la densité et de la vitesse", "acoustic impedance, density times velocity")}<br><b>R = (Z₂ − Z₁) / (Z₂ + Z₁)</b> : ${tr("coefficient de réflexion en incidence verticale", "reflection coefficient at normal incidence")}<br><b>h = V × t / 2</b> : ${tr("profondeur, t étant le temps double et V la vitesse moyenne", "depth, with t the two-way time and V the average velocity")}</div>
<div class="sis-row" style="margin-top:14px"><button class="btn-p" onclick="startTheme(8)">${tr("Quiz de géophysique", "Geophysics quiz")}</button><button class="btn-s" onclick="SEISMIC.course()">${tr("Cours de géophysique", "Geophysics course")}</button></div>`;
    canvas = $("canvas");
    canvas.addEventListener("click", (e) => {
      const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left - box.m.l) / box.w, t = ((e.clientY - r.top - box.m.t) / box.h) * TMAX;
      if (x < 0 || x > 1 || t < 0 || t > TMAX) return;
      ui.cursor = [x, t];
      answer();
      draw();
      readout();
    });
    canvas.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[e.key];
      if (d) ui.cursor = [Math.max(0, Math.min(1, ui.cursor[0] + d[0])), Math.max(0, Math.min(TMAX, ui.cursor[1] + d[1]))];
      else if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      e.stopPropagation();
      if (d) { draw(); readout(); } else answer();
    });
    open(ui.i);
  }
  window.addEventListener("resize", () => { if (canvas?.offsetParent) draw(); });
  return { render, open, show, next, set, course, cases: CASES, limit };
})();
