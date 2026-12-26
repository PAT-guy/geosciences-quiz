function renderSkills() {
  const panel = document.getElementById("dash-priorite");
  const tr = (fr, en) => state.lang === "en" ? en : fr;
  const categories = [...new Set(THEMES.map(t => t.cat))];
  panel.innerHTML = `
    <div class="skills-head"><h3>${tr("Radar des compétences","Skills radar")}</h3>
      <select aria-label="${tr("Niveau du radar","Radar level")}">
        <option value="-1">${tr("Tous les niveaux","All levels")}</option>
        ${LEVELS.map((l,i) => `<option value="${i}">${l.name}</option>`).join("")}
      </select>
    </div>
    <div class="skills-grid">
      <div class="radar"></div>
      <div class="skills-bars"></div>
    </div>
    <p class="skills-note">${tr(
      "Meilleurs scores des quiz thématiques, pondérés par le nombre de questions. Les fractions indiquent les thèmes évalués. Un tiret indique une famille sans résultat. Sélectionne une famille pour cibler tes révisions.",
      "Best theme quiz scores weighted by question count. Fractions show themes assessed. A dash means no results. Select a family to focus your practice."
    )}</p>
    <div class="skills-plan" aria-live="polite"></div>`;
  const select = panel.querySelector("select");
  const bars = panel.querySelector(".skills-bars");
  const plan = panel.querySelector(".skills-plan");

  function draw() {
    const level = Number(select.value);
    const groups = categories.map(cat => {
      const themes = THEMES.filter(t => t.cat === cat);
      const entries = themes.flatMap(t => LEVELS.flatMap((l,i) => {
        if (level !== -1 && level !== i) return [];
        const record = state.progress[t.id + "_" + i];
        return [{ t, i, record }];
      }));
      const played = entries.filter(e => e.record);
      const total = played.reduce((sum,e) => sum + (e.record.total || 10),0);
      const score = played.reduce((sum,e) => sum + e.record.score,0);
      const count = new Set(played.map(e => e.t.id)).size;
      return {cat, entries, count, size: themes.length, pct: total ? Math.round(100 * score / total) : null};
    });
    const point = (i,r) => {
      const angle = 2*Math.PI*i/groups.length;
      return [150+r*Math.sin(angle),136-r*Math.cos(angle)];
    };
    const ring = radii => radii.map((r,i) => point(i,r).join(",")).join(" ");
    const axes = groups.map((g,i) => {
      const [x,y] = point(i,100);
      const [u,v] = point(i,119);
      const [a,b] = point(i,g.pct);
      return `<line x1="150" y1="136" x2="${x}" y2="${y}"/>
        <text x="${u}" y="${v+5}">${i+1}</text>
        ${g.pct === null ? "" : `<circle cx="${a}" cy="${b}" r="5"/>`}`;
    }).join("");
    const complete = groups.every(g => g.pct !== null);
    panel.querySelector(".radar").innerHTML = `<svg viewBox="0 0 300 272" aria-hidden="true">
      ${[25,50,75,100].map(r => `<polygon points="${ring(groups.map(()=>r))}"/>`).join("")}
      ${complete ? `<polygon class="profile" points="${ring(groups.map(g=>g.pct))}"/>` : ""}
      ${axes}</svg>`;
    bars.innerHTML = groups.map((g,i) => `<button type="button" aria-pressed="false">
      <b>${i+1}</b><span>${g.cat} <small>${g.count}/${g.size}</small>
      <span class="skills-track"><span style="width:${g.pct ?? 0}%"></span></span></span>
      <strong>${g.pct === null ? "–" : g.pct+"%"}</strong></button>`).join("");
    const buttons = [...bars.children];
    function recommend(index) {
      buttons.forEach((b,i) => b.setAttribute("aria-pressed",String(index===i)));
      const candidates = (index === null ? groups : [groups[index]]).flatMap(g => g.entries);
      // Un seul niveau par thème, en privilégiant les scores sous le seuil de validation.
      const priority = e => !e.record ? 1 + e.i/10 :
        (e.record.done ? 2 : 0) + e.record.score/(e.record.total || 10);
      const chosen = [];
      for (const e of candidates.sort((a,b) => priority(a)-priority(b))) {
        if (!chosen.some(other => other.t.id === e.t.id)) chosen.push(e);
        if (chosen.length === 3) break;
      }
      plan.innerHTML = `<h3>${index === null ? tr("Révisions conseillées","Suggested practice") : groups[index].cat}</h3>` +
        chosen.map(({t,i,record}) => {
          const action = !record ? tr("Découvrir","Explore") : record.done ? tr("Consolider","Practise") : tr("Renforcer","Review");
          return `<button type="button" onclick="startTheme(${t.id},${i})">
            <span>${svgIcon(t.icon)} ${t.name}<small>${LEVELS[i].name}${record ? " · "+record.score+"/"+(record.total || 10) : ""}</small></span>
            <strong>${action} →</strong></button>`;
        }).join("");
    }
    buttons.forEach((button,i) => button.onclick = () =>
      recommend(button.getAttribute("aria-pressed")==="true" ? null : i));
    recommend(null);
  }
  select.onchange = draw;
  draw();
}

function buildDashboard() {
  const { correct, total, streak, bestStreak } = state.stats;
  // Panneau prioritaire : thèmes jamais ouverts + thèmes faibles
  const allThemeScores = THEMES.map((t) => {
    const keys = Object.keys(state.progress).filter((k) =>
      k.startsWith(t.id + "_"),
    );
    const done = keys.filter((k) => state.progress[k].done).length;
    const tot = keys.reduce((s, k) => s + (state.progress[k].score || 0), 0);
    const max = keys.reduce(
      (sum, k) => sum + (state.progress[k].total || 10),
      0,
    );
    const pct = max > 0 ? Math.round((tot / max) * 100) : null;
    return {
      tid: t.id,
      name: svgIcon(t.icon) + " " + t.name,
      done,
      pct,
      never: keys.length === 0,
    };
  });
  renderSkills();
  renderWeakNotions();
  const en = state.lang === "en";
  document.getElementById("dash-stats").innerHTML = [
    { v: total || 0, l: "Questions" },
    { v: correct || 0, l: en ? "Correct" : "Correctes" },
    {
      v: total ? Math.round(((correct || 0) / total) * 100) + "%" : "0%",
      l: en ? "Accuracy" : "Réussite",
    },
    { v: streak || 0, l: en ? "Current streak" : "Série actuelle" },
    { v: bestStreak || 0, l: en ? "Best streak" : "Meilleure série" },
    {
      v: Object.keys(state.progress).filter((k) => state.progress[k].done)
        .length,
      l: en ? "Levels passed" : "Niveaux finis",
    },
  ]
    .map(
      (s) =>
        `<div class="rs"><div class="rs-v">${s.v}</div><div class="rs-l">${s.l}</div></div>`,
    )
    .join("");
  const themeScores = allThemeScores
    .filter((t) => !t.never)
    .sort((a, b) => b.pct - a.pct);
  const row = (t) =>
    `<div class="stat-row"><span class="sr-name">${t.name}</span><div class="stat-bar-w"><div class="stat-bar" style="width:${t.pct}%"></div></div><span class="stat-val">${t.pct}%</span></div>`;
  document.getElementById("dash-strong").innerHTML =
    themeScores
      .filter((t) => t.pct >= 70)
      .slice(0, 5)
      .map(row)
      .join("") ||
    '<p style="font-size:.87rem;color:var(--muted);font-style:italic">Pas encore de données.</p>';
  document.getElementById("dash-weak").innerHTML =
    themeScores
      .filter((t) => t.pct < 70)
      .slice(-5)
      .reverse()
      .map(row)
      .join("") ||
    '<p style="font-size:.87rem;color:var(--muted);font-style:italic">Pas encore de données.</p>';
  const tgEl = document.getElementById("dash-themes-grid");
  if (tgEl) {
    var lvlC = ["#7a9e7e", "#5b8c5a", "#3d7a45", "#2c6032", "#1a4a22"];
    var lvlN = LEVELS.map(level => level.name);
    var gridHtml =
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:8px">';
    THEMES.forEach(function (t) {
      var dc = 0;
      var dots = "";
      for (var l = 0; l < 5; l++) {
        var d = !!(
          state.progress[t.id + "_" + l] && state.progress[t.id + "_" + l].done
        );
        if (d) dc++;
        var col = d ? lvlC[l] : "transparent";
        var bor = d ? lvlC[l] : "var(--lt-border)";
        dots +=
          '<span title="' +
          lvlN[l] +
          (d ? " OK" : "") +
          '" style="display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:3px;background:' +
          col +
          ";border:2px solid " +
          bor +
          '"></span>';
      }
      var pct = Math.round((dc / 5) * 100);
      var bc =
        pct === 100
          ? "var(--correct)"
          : pct >= 40
            ? "var(--gold)"
            : "var(--rust)";
      gridHtml +=
        '<div onclick="startTheme(' +
        t.id +
        ')" role="button" tabindex="0" aria-label="Quiz du thème ' +
        t.name +
        "\" onkeydown=\"if(event.key==='Enter'||event.key===' '){event.preventDefault();startTheme(" +
        t.id +
        ')}" class="card" style="cursor:pointer">';
      gridHtml +=
        '<div style="display:flex;align-items:center;gap:7px;margin-bottom:6px">';
      gridHtml += '<span style="font-size:1.05rem">' + svgIcon(t.icon) + "</span>";
      gridHtml +=
        '<b style="font-size:.87rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        t.name +
        "</b>";
      gridHtml +=
        '<span style="font-size:.75rem;color:var(--muted)">' + dc + "/5</span>";
      gridHtml += "</div>";
      gridHtml +=
        '<div style="height:4px;background:var(--lt-border);border-radius:2px;margin-bottom:6px;overflow:hidden">';
      gridHtml +=
        '<div style="height:100%;width:' +
        pct +
        "%;background:" +
        bc +
        ';border-radius:2px"></div></div>';
      gridHtml += "<div>" + dots + "</div></div>";
    });
    gridHtml += "</div>";
    tgEl.innerHTML = gridHtml;
  }
}
function startWeakQuiz() {
  const weak = THEMES.map((t) => {
    const keys = Object.keys(state.progress).filter((k) =>
      k.startsWith(t.id + "_"),
    );
    const tot = keys.reduce((s, k) => s + (state.progress[k].score || 0), 0);
    const max = keys.reduce(
      (sum, k) => sum + (state.progress[k].total || 10),
      0,
    );
    const pct = max > 0 ? Math.round((tot / max) * 100) : 101;
    return { tid: t.id, pct };
  })
    .filter((t) => t.pct < 70)
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 5);
  if (!weak.length) {
    alert("Aucun point faible identifié ! Continue à t'entraîner.");
    return;
  }
  let qs = [];
  weak.forEach(({ tid }) => {
    for (let l = 0; l < 3; l++)
      qs.push(...getQ(tid, l, 4).map((q) => ({ ...q, tid, lvl: l })));
  });
  startQuizWith(
    shuf(qs).slice(0, 15),
    "weak",
    svgIcon("target") + " Quiz points faibles",
    "Points faibles",
  );
}
function exportData() {
  try {
    localStorage.removeItem("geo_sans_export");
  } catch (e) {}
  const data = {
    app: "geosciences_quiz",
    formatVersion: 1,
    exportDate: new Date().toISOString(),
    progress: state.progress,
    stats: state.stats,
    errors: savedErrors(),
    sm2: state.sm2,
    daily: state.daily,
    goal: state.goal,
    study: state.study,
    last: state.last,
    session: state.session,
  };
  const d = new Date();
  const stamp =
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0");
  downloadText(
    JSON.stringify(data, null, 2),
    "geosciences_progression_" + stamp + ".json",
    "application/json",
  );
}
function downloadText(text, name, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function importData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    let data;
    try {
      data = JSON.parse(e.target.result);
    } catch (err) {
      alert("Fichier invalide : ce n'est pas un JSON valide.");
      return;
    }
    if (
      !data ||
      typeof data !== "object" ||
      (data.app && data.app !== "geosciences_quiz")
    ) {
      alert(
        "Ce fichier ne semble pas être une sauvegarde de RévisTerre.",
      );
      return;
    }
    const hasAny =
      data.progress ||
      data.stats ||
      data.errors ||
      data.sm2 ||
      data.daily ||
      data.goal;
    if (!hasAny) {
      alert("Ce fichier ne contient aucune donnée de progression reconnue.");
      return;
    }
    if (
      !confirm(
        "Importer cette sauvegarde va remplacer ta progression actuelle sur cet appareil (score, séries, révisions espacées, objectif). Continuer ?",
      )
    )
      return;
    try {
      applySavedData(data);
    } catch (err) {
      alert("Ce fichier est abîmé : l'import n'est pas complet.");
      return;
    }
    const saved = save();
    updateHdrStats();
    buildDashboard();
    if (!saved) {
      alert(
        "Sauvegarde lue, mais le navigateur refuse de l'enregistrer. Elle sera perdue à la fermeture de la page.",
      );
      return;
    }
    const en = state.lang === "en";
    const date = data.exportDate && new Date(data.exportDate).toLocaleDateString(en ? "en-GB" : "fr-FR");
    alert(
      (en ? "Backup imported" : "Sauvegarde importée avec succès") +
        (date ? (en ? ` (exported on ${date})` : ` (exportée le ${date})`) : "") +
        ".",
    );
  };
  reader.onerror = function () {
    alert("Impossible de lire le fichier.");
  };
  reader.readAsText(file);
}
function resetAll() {
  if (
    confirm(
      "Réinitialiser TOUTE la mémoire de cette page (progression, langue, thème, préférences) ? Cette action est irréversible et la page va recharger.",
    )
  ) {
    try {
      localStorage.clear();
    } catch (e) {}
    location.reload();
  }
}
