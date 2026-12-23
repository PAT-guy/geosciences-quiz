function renderMinerals() { renderAtlas("minerals"); }
function renderRocks() { renderAtlas("rocks"); }
function renderFossils() { renderAtlas("fossils"); }

function renderAtlas(kind) {
  const root = document.getElementById("s-" + kind);
  const en = state.lang === "en";
  const tr = (fr, eng) => en ? eng : fr;
  const titles = {
    minerals: tr("Minéraux","Minerals"),
    rocks: tr("Roches","Rocks"),
    fossils: tr("Fossiles","Fossils")
  };
  const labels = {
    minerals: tr(["Formule","Dureté Mohs","Clivage","Couleur","Système cristallin","Repères","Usages"],
      ["Formula","Mohs hardness","Cleavage","Colour","Crystal system","Identification","Uses"]),
    rocks: tr(["Composition","Usages","Localités"],["Composition","Uses","Locations"]),
    fossils: tr(["Période","Répartition","Description"],["Period","Distribution","Description"])
  }[kind];
  const fossilGroups = {
    invertebres:"Invertébrés", cephalopodes:"Céphalopodes", echinodermes:"Échinodermes",
    foraminiferes:"Foraminifères", vertebres:"Vertébrés", vegetaux:"Végétaux",
    ichnofossiles:"Ichnofossiles", precambrien:"Précambrien", algues:"Algues"
  };
  const fold = value => String(value).normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase();
  const entries = {minerals:MINERALS,rocks:ROCKS,fossils:FOSSILS}[kind].map((x,id) => {
    const name = x.name || x.n;
    const group = x.g || x.fam || fossilGroups[x.cat] || x.cat;
    const values = kind === "minerals" ? [x.f,x.h,x.cl,x.col,x.sys,x.m,x.use] :
      kind === "rocks" ? [x.min,x.usage,x.gisement] : [x.peri,x.zone,x.desc];
    const hint = kind === "minerals" ? `${x.f} · Mohs ${x.h}` : values[0];
    const search = fold([name,group,...values].join(" "));
    return {id,name,group,values,hint,search,x};
  });
  const illustration = ({x, id}) => {
    if (kind === "rocks") return rockSVG(id);
    if (kind === "fossils") return fossilCatSVG(x.cat);
    const color = "#215d63";
    return habitShapeSVG(mineralHabitId(x),color) || crystalSVG(x.sys,color);
  };
  const groups = [...new Set(entries.map(e=>e.group))].sort();
  const all = tr("Toutes les familles","All families");
  const prompt = {
    minerals:tr("Nom, formule, couleur…","Name, formula, colour…"),
    rocks:tr("Nom, composition, localité…","Name, composition, location…"),
    fossils:tr("Nom, période, répartition…","Name, period, distribution…")
  }[kind];
  root.innerHTML = `
    <button class="back-btn" onclick="go('home')">← ${tr("Accueil","Home")}</button>
    <div class="atlas-head"><h2>${tr("Atlas géologique","Geological atlas")}</h2>
      <nav>${Object.keys(titles).map(k=>`<button onclick="go('${k}')" aria-pressed="${kind===k}">${titles[k]}</button>`).join("")}</nav>
    </div>
    <div class="atlas-controls">
      <input type="search" aria-label="${prompt}" placeholder="${prompt}">
      <select aria-label="${all}"><option value="">${all}</option>${groups.map(g=>`<option>${g}</option>`).join("")}</select>
      ${kind==="minerals" ? '<select aria-label="Mohs"><option value="">Mohs</option>'+Array.from({length:10},(_,i)=>`<option value="${i+1}">Mohs ${i+1}</option>`).join("")+'</select>' : ""}
      <button class="atlas-reset">${tr("Réinitialiser","Reset")}</button>
    </div>
    <details class="atlas-drill mineral-key"><summary>${tr("Entraînement à l’identification","Identification practice")}</summary><div class="drill-body"></div></details>
    <p class="atlas-info"><strong role="status"></strong> · ${(kind === "rocks" ? tr("Textures schématiques, sans échelle commune. ","Schematic textures, not to a common scale. ") : tr("Schémas indicatifs par forme ou famille. ","Illustrations by shape or family. ")) + tr("Sélectionne deux fiches pour les comparer.","Select two entries to compare.")}</p>
    <div class="atlas-selection" hidden></div>
    <div class="atlas-grid"></div>
    <dialog aria-labelledby="${kind}-dialog-title">
      <header class="atlas-dialog-head"><h3 id="${kind}-dialog-title"></h3>
      <button autofocus>${tr("Fermer","Close")} ×</button></header>
      <div class="atlas-data"></div>
    </dialog>`;
  const input = root.querySelector("input");
  const [family,mohs] = root.querySelectorAll("select");
  let matchesObservation = () => true;
  let resetObservations = () => {};
  if (mohs) {
    const key = document.createElement("details");
    key.className = "mineral-key";
    key.innerHTML = `<summary>${tr("Identifier un minéral", "Identify a mineral")}</summary>
      <p>${tr("Commence par la dureté et le clivage. Ajoute la couleur et le système cristallin si tu les connais. Compare ensuite les fiches compatibles.", "Start with hardness and cleavage. Add colour and crystal system when known, then compare the matching entries.")}</p>
      <div class="key-fields"></div>`;
    root.querySelector(".atlas-controls").after(key);
    const fields = key.querySelector(".key-fields");
    function field(title, control) {
      const label = document.createElement("label");
      label.append(title, control);
      fields.append(label);
      return control;
    }
    function choices(title, values) {
      const control = document.createElement("select");
      control.add(new Option(tr("Inconnu", "Unknown"), ""));
      for (const [value, name] of values) control.add(new Option(name, value));
      control.onchange = draw;
      return field(title, control);
    }
    field(tr("Dureté Mohs", "Mohs hardness"), mohs);
    mohs.options[0].textContent = tr("Inconnue", "Unknown");
    const cleavage = choices(tr("Clivage", "Cleavage"), [
      ["none", tr("Absent", "Absent")],
      ["basal", tr("Basal", "Basal")],
      ["two", tr("Deux directions", "Two directions")],
      ["three", tr("Trois directions", "Three directions")],
      ["four", tr("Quatre directions", "Four directions")],
      ["six", tr("Six directions", "Six directions")],
      ["poor", tr("Imparfait ou indistinct", "Imperfect or indistinct")]
    ]);
    const system = choices(tr("Système cristallin","Crystal system"),
      [...new Set(entries.map(e=>e.x.sys))].sort().map(name=>[name,name]));
    const colour = document.createElement("input");
    colour.type = "search";
    colour.placeholder = tr("Ex. blanc", "e.g. white");
    colour.oninput = draw;
    field(tr("Couleur décrite", "Reported colour"), colour);
    const patterns = {
      none: /^(aucun|none)/, basal: /^(?!aucun|none).*basal/,
      two: /deux|two|2 dir/, three: /3 dir|rhombo/,
      four: /4 dir/, six: /6 dir/, poor: /^(imparfait|imperfect|indistinct)/
    };
    matchesObservation = mineral =>
      (!system.value || mineral.sys === system.value) &&
      (!cleavage.value || patterns[cleavage.value].test(fold(mineral.cl))) &&
      fold(mineral.col).includes(fold(colour.value.trim()));
    resetObservations = () => { system.value = cleavage.value = colour.value = ""; };
  }
  if (kind === "rocks") {
    const key = document.createElement("details");
    key.className = "mineral-key rock-key";
    key.innerHTML = `<summary>${tr("Identifier une roche", "Identify a rock")}</summary>
      <fieldset><legend>${tr("Minéraux observés", "Observed minerals")}</legend>
      <p>${tr("Coche les minéraux reconnus. Les fiches retenues mentionnent chacun d’eux comme constituant possible. Compare leur abondance et la texture de ton échantillon.", "Select the minerals you recognise. Matching entries list each as a possible constituent. Compare their abundance and the texture of your sample.")}</p>
      <div class="rock-observations"></div></fieldset>`;
    root.querySelector(".atlas-controls").after(key);
    const minerals = [
      ["Quartz", /quartz/],
      ["Plagioclase", /plagioclase|labradorite/],
      [tr("Feldspath potassique","K-feldspar"), /feldspath k|k-feldspar|sanidine/],
      ["Mica", /mica|biotite|muscovite/],
      ["Amphibole", /amphibole|hornblende|tremolite/],
      [tr("Pyroxène","Pyroxene"), /pyroxene|augite|diopside|jadeite/],
      ["Olivine", /olivine/], ["Calcite", /calcite/], ["Dolomite", /dolomite/],
      [tr("Grenat","Garnet"), /grenat|garnet/]
    ];
    const controls = minerals.map(([name, pattern]) => {
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.onchange = draw;
      label.append(box, name);
      key.querySelector(".rock-observations").append(label);
      return {box, pattern};
    });
    matchesObservation = rock => {
      // Les compositions signalent aussi certaines absences diagnostiques.
      // « Peu ou pas » reste compatible avec une présence en faible quantité.
      const composition = fold(rock.min)
        .replace("peu ou pas de", "peu de").replace("little to no", "little")
        .replace(/(?:pas de|no) (?:quartz|plagioclase)\b/g, "");
      return controls.every(({box, pattern}) => !box.checked || pattern.test(composition));
    };
    resetObservations = () => controls.forEach(({box}) => { box.checked = false; });
  }
  if (kind === "fossils") {
    const key = document.createElement("details");
    key.className = "mineral-key rock-key";
    key.innerHTML = `<summary>${tr("Identifier un fossile", "Identify a fossil")}</summary>
      <fieldset><legend>${tr("Caractères observés", "Observed features")}</legend>
      <p>${tr("Coche les caractères visibles. Chaque fiche retenue décrit un groupe pouvant présenter tous ces caractères. Compare ensuite la période et la description.", "Select visible features. Each matching group can display all selected features. Then compare its time range and description.")}</p>
      <div class="rock-observations"></div></fieldset>`;
    root.querySelector(".atlas-controls").after(key);
    const features = [
      ["coil", tr("Enroulement en spirale", "Spiral coiling")],
      ["chambers", tr("Loges successives", "Successive chambers")],
      ["valves", tr("Deux valves", "Two valves")],
      ["cone", tr("Forme conique", "Conical form")],
      ["segments", tr("Segments ou articles répétés", "Repeated segments or joints")],
      ["radial", tr("Motif rayonnant", "Radial pattern")],
      ["plant", tr("Feuille, fronde ou cicatrices foliaires", "Leaf, frond or leaf scars")],
      ["trace", tr("Piste, empreinte de pas ou terrier", "Trail, footprint or burrow")],
      ["layers", tr("Lames superposées", "Stacked layers")],
      ["skeleton", tr("Os ou dents", "Bones or teeth")],
      ["micro", tr("Détails visibles au microscope", "Features visible under a microscope")],
      ["colony", tr("Réseau ou colonie", "Network or colony")],
    ];
    const controls = features.map(([value, name]) => {
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = value;
      box.onchange = draw;
      label.append(box, name);
      key.querySelector(".rock-observations").append(label);
      return box;
    });
    matchesObservation = fossil => controls.every(box =>
      !box.checked || fossil.traits.includes(box.value));
    resetObservations = () => controls.forEach(box => { box.checked = false; });
  }
  const grid = root.querySelector(".atlas-grid");
  const tray = root.querySelector(".atlas-selection");
  const dialog = root.querySelector("dialog");
  const selected = new Set();
  dialog.querySelector("button").onclick = () => dialog.close();
  function inspect(items) {
    dialog.querySelector("h3").textContent = items.length===2 ? tr("Comparaison","Comparison") : tr("Identification","Identification");
    dialog.querySelector(".atlas-data").innerHTML =
      `<div class="atlas-pair">${items.map(e=>`<div><div class="atlas-art">${illustration(e)}</div><h4>${e.name}</h4><small>${e.group}</small></div>`).join("")}</div>`+
      labels.map((label,i)=>`<section><b>${label}</b><div class="atlas-pair">${items.map(e=>`<p>${e.values[i] ?? "—"}</p>`).join("")}</div></section>`).join("")+
      `<button class="atlas-course">${tr("Voir la fiche de cours","Open course sheet")} →</button>`;
    dialog.querySelector(".atlas-course").onclick = () => {
      dialog.close();
      go("fiches");
      document.getElementById("fiche-tid").value = {minerals:0,rocks:1,fossils:6}[kind];
      showFiche();
    };
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  const drill = root.querySelector(".atlas-drill");
  const board = drill.querySelector(".drill-body");
  function clues(entry) {
    const x = entry.x;
    if (kind === "minerals") return [x.f, "Mohs " + x.h, x.sys];
    if (kind === "rocks") return [x.min, x.fam];
    return [x.desc, x.peri];
  }
  // Garder les fiches dont les indices ne citent pas directement la réponse.
  const pool = entries.filter(entry => !fold(clues(entry).join(" ")).includes(fold(entry.name)));
  let deck = [];
  let previous;
  const attempts = [];
  const sessionKey = "atlas-practice-" + kind + "-" + state.lang;
  const entryKey = entry => JSON.stringify([entry.name, ...clues(entry)]);
  const byKey = new Map(entries.map(entry => [entryKey(entry), entry]));
  let storageAvailable = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey) || "[]");
    if (Array.isArray(saved)) {
      for (const record of saved) {
        const target = byKey.get(record?.target);
        const chosen = byKey.get(record?.chosen);
        if (target && chosen) attempts.push({target, chosen, correct: target === chosen});
      }
    }
  } catch {
    // Une sauvegarde illisible laisse la nouvelle séance disponible.
  }
  function saveSession() {
    try {
      sessionStorage.setItem(sessionKey, JSON.stringify(attempts.map(({target, chosen}) => ({
        target: entryKey(target), chosen: entryKey(chosen)
      }))));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
  }

  function round() {
    if (!deck.length) deck = shuf(pool);
    if (deck.length > 1 && deck.at(-1) === previous) deck.unshift(deck.pop());
    const target = deck.pop();
    previous = target;
    const hint = clues(target).join(" · ");
    const names = new Set([fold(target.name)]);
    const alternatives = shuf(entries).filter(entry => {
      const name = fold(entry.name);
      if (names.has(name) || clues(entry).join(" · ") === hint) return false;
      names.add(name);
      return true;
    }).slice(0,3);
    board.replaceChildren();
    const question = document.createElement("h3");
    question.textContent = tr("Quelle fiche correspond à ces indices ?", "Which entry matches these clues?");
    const description = document.createElement("p");
    description.textContent = hint;
    const choices = document.createElement("div");
    choices.className = "drill-choices";
    const feedback = document.createElement("p");
    feedback.setAttribute("role","status");
    const score = document.createElement("p");
    score.className = "drill-score";
    score.textContent = tr("Séance en cours", "Current session") + " · " +
      attempts.filter(attempt => attempt.correct).length + "/" + attempts.length;
    const finish = document.createElement("button");
    finish.textContent = tr("Bilan de la séance", "Session summary");
    finish.onclick = summary;
    board.append(score, question, description, choices, feedback, finish);
    for (const entry of shuf([target,...alternatives])) {
      const button = document.createElement("button");
      button.textContent = entry.name;
      choices.append(button);
      button.onclick = () => {
        if (button.disabled) return;
        attempts.push({target, chosen: entry, correct: entry === target});
        saveSession();
        score.textContent = tr("Séance en cours", "Current session") + " · " +
          attempts.filter(attempt => attempt.correct).length + "/" + attempts.length;
        for (const option of choices.children) option.disabled = true;
        feedback.textContent = entry === target ? tr("Bonne réponse ! ", "Correct! ") + target.name :
          tr("La fiche correspondante est ", "The matching entry is ") + target.name + ".";
        const sheet = document.createElement("button");
        sheet.textContent = tr("Vérifier sur la fiche", "View identification sheet");
        sheet.onclick = () => inspect([target]);
        const next = document.createElement("button");
        next.textContent = tr("Spécimen suivant", "Next specimen");
        next.onclick = () => { round(); choicesFocus(); };
        board.append(sheet, next);
        sheet.focus();
      };
    }
  }
  function summary() {
    board.replaceChildren();
    const title = document.createElement("h3");
    const correct = attempts.filter(attempt => attempt.correct).length;
    title.textContent = tr("Bilan de la séance", "Session summary") + " · " + correct + "/" + attempts.length;
    const note = document.createElement("p");
    note.textContent = attempts.length ? tr("Ouvre une fiche pour revoir ses critères.", "Open an entry to review its features.") :
      tr("Réponds à un premier spécimen pour commencer.", "Answer a first specimen to get started.");
    const storageNote = document.createElement("p");
    storageNote.className = "atlas-info";
    storageNote.textContent = storageAvailable
      ? tr("Bilan conservé dans cet onglet pour cette collection et cette langue.", "Summary saved in this tab for this collection and language.")
      : tr("La sauvegarde du navigateur est indisponible. Garde cette séance ouverte.", "Browser storage is unavailable. Keep this session open.");
    const list = document.createElement("div");
    list.className = "drill-review";
    attempts.forEach(attempt => {
      const row = document.createElement("button");
      row.textContent = (attempt.correct ? "✓ " : "✗ ") + attempt.target.name +
        (attempt.correct ? "" : " — " + tr("Ta réponse", "Your answer") + " · " + attempt.chosen.name);
      row.onclick = () => inspect([attempt.target]);
      list.append(row);
    });
    const resume = document.createElement("button");
    resume.textContent = tr("Continuer la séance", "Continue session");
    resume.onclick = () => { round(); choicesFocus(); };
    const restart = document.createElement("button");
    restart.textContent = tr("Nouvelle séance", "New session");
    restart.onclick = () => {
      attempts.length = 0;
      saveSession();
      deck = [];
      round();
      choicesFocus();
    };
    board.append(title, note, storageNote, list, resume, restart);
    title.tabIndex = -1;
    title.focus();
  }
  function choicesFocus() { board.querySelector(".drill-choices button")?.focus(); }
  drill.ontoggle = () => { if (drill.open && !board.childElementCount) {
    if (attempts.length) summary();
    else round();
  } };
  function updateSelection() {
    tray.hidden = !selected.size;
    tray.innerHTML = [...selected].map(e=>`<button data-remove="${e.id}">${e.name} ×</button>`).join("")+
      `<button class="atlas-compare" ${selected.size===2?"":"disabled"}>${tr("Comparer","Compare")} (${selected.size}/2)</button>`;
    grid.querySelectorAll("input").forEach(box=>{
      box.checked = selected.has(entries[box.value]);
      box.disabled = selected.size===2 && !box.checked;
    });
  }
  tray.onclick = event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-remove")) {
      selected.delete(entries[button.dataset.remove]);
      updateSelection();
    } else inspect([...selected]);
  };
  function draw() {
    const words = fold(input.value).trim().split(/\s+/);
    const results = entries.filter(e=>{
      if (!matchesObservation(e.x)) return false;
      if (family.value && e.group!==family.value) return false;
      if (mohs?.value) {
        const [low,high=low] = String(e.x.h).replace(",",".").split("–").map(Number);
        if (+mohs.value<low || +mohs.value>high) return false;
      }
      return words.every(w=>e.search.includes(w));
    });
    root.querySelector("[role=status]").textContent = `${results.length} / ${entries.length}`;
    grid.innerHTML = results.map(e=>`<article>
      <button data-entry="${e.id}"><span class="atlas-art" aria-hidden="true">${illustration(e)}</span>
      <small>${e.group}</small><strong>${e.name}</strong><span class="atlas-hint">${e.hint}</span></button>
      <label><input type="checkbox" value="${e.id}" aria-label="${tr("Comparer","Compare")} ${e.name}"> ${tr("Comparer","Compare")}</label>
    </article>`).join("") || `<p>${tr("Aucun résultat. Essaie un terme plus court ou enlève un filtre.","No matches. Try a shorter term or remove a filter.")}</p>`;
    updateSelection();
  }
  grid.onclick = event => {
    const card = event.target.closest("[data-entry]");
    if (card) inspect([entries[card.dataset.entry]]);
  };
  grid.onchange = ({target}) => {
    const item = entries[target.value];
    if (target.checked) selected.add(item);
    else selected.delete(item);
    updateSelection();
  };
  input.oninput = family.onchange = draw;
  if (mohs) {
    for (const n of [1.5,2.5,3.5,4.5,5.5,6.5,7.5,8.5,9.5])
      mohs.add(new Option("Mohs "+n,n),Math.floor(n)*2);
    mohs.onchange = draw;
  }
  root.querySelector(".atlas-reset").onclick = () => {
    resetObservations();
    input.value = family.value = "";
    if (mohs) mohs.value = "";
    draw();
    input.focus();
  };
  draw();
}
