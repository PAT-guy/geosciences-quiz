function buildDashboard() {
  const { correct, total, streak, bestStreak } = state.stats;
  // Panneau prioritaire : thèmes jamais ouverts + thèmes faibles
  const allThemeScores = THEMES.map((t) => {
    const keys = Object.keys(state.progress).filter((k) =>
      k.startsWith(t.id + "_"),
    );
    const done = keys.filter((k) => state.progress[k].done).length;
    const tot = keys.reduce((s, k) => s + (state.progress[k].score || 0), 0);
    const max = keys.length * 10;
    const pct = max > 0 ? Math.round((tot / max) * 100) : null;
    return {
      tid: t.id,
      name: t.icon + " " + t.name,
      done,
      pct,
      never: done === 0,
    };
  });
  const jamaisOuverts = allThemeScores.filter((t) => t.never).slice(0, 3);
  const faibles = allThemeScores
    .filter((t) => !t.never && t.pct !== null && t.pct < 60)
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 3);
  const prioriteEl = document.getElementById("dash-priorite");
  if (prioriteEl) {
    let html = "";
    if (jamaisOuverts.length === 0 && faibles.length === 0) {
      html =
        '<p style="font-size:.78rem;color:var(--muted);font-style:italic">Excellent ! Tous les thèmes ont été explorés. Continuez à pratiquer pour consolider.</p>';
    } else {
      if (jamaisOuverts.length) {
        html +=
          '<div style="font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.07em;margin-bottom:8px">Jamais ouverts</div>';
        html += jamaisOuverts
          .map(
            (
              t,
            ) => `<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:var(--cream);border:1px solid var(--lt-border);margin-bottom:6px">
<div style="flex:1;font-size:.8rem;color:var(--ink)">${t.name}</div>
<button onclick="startTheme(${t.tid})" style="padding:5px 12px;border:none;background:var(--surface-dark);color:var(--gold);font-size:.72rem;cursor:pointer;font-family:inherit;white-space:nowrap">Commencer →</button>
</div>`,
          )
          .join("");
      }
      if (faibles.length) {
        html +=
          '<div style="font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.07em;margin:10px 0 8px">À renforcer</div>';
        html += faibles
          .map(
            (
              t,
            ) => `<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:#fff8f5;border:1px solid var(--lt-border);border-left:3px solid var(--rust);margin-bottom:6px">
<div style="flex:1">
<div style="font-size:.8rem;color:var(--ink)">${t.name}</div>
<div style="height:4px;background:var(--lt-border);margin-top:5px;border-radius:2px;overflow:hidden"><div style="height:100%;width:${t.pct}%;background:var(--rust)"></div></div>
</div>
<div style="font-family:'JetBrains Mono',monospace;font-size:.75rem;color:var(--rust);min-width:30px;text-align:right">${t.pct}%</div>
<button onclick="startTheme(${t.tid})" style="padding:5px 12px;border:none;background:var(--rust);color:white;font-size:.72rem;cursor:pointer;font-family:inherit;white-space:nowrap">Réviser →</button>
</div>`,
          )
          .join("");
      }
    }
    prioriteEl.innerHTML = html;
  }
  document.getElementById("dash-stats").innerHTML = [
    { v: total || 0, l: "Questions" },
    { v: correct || 0, l: "Correctes" },
    {
      v: total ? Math.round(((correct || 0) / total) * 100) + "%" : "0%",
      l: "Réussite",
    },
    { v: streak || 0, l: "Série actuelle" },
    { v: bestStreak || 0, l: "Meilleure série" },
    {
      v: Object.keys(state.progress).filter((k) => state.progress[k].done)
        .length,
      l: "Niveaux finis",
    },
  ]
    .map(
      (s) =>
        `<div class="rs"><div class="rs-v">${s.v}</div><div class="rs-l">${s.l}</div></div>`,
    )
    .join("");
  const themeScores = THEMES.map((t) => {
    const keys = Object.keys(state.progress).filter((k) =>
      k.startsWith(t.id + "_"),
    );
    const tot = keys.reduce((s, k) => s + (state.progress[k].score || 0), 0);
    const max = keys.length * 10;
    const pct = max > 0 ? Math.round((tot / max) * 100) : 0;
    return {
      name: t.icon + " " + t.name,
      pct,
      done: keys.filter((k) => state.progress[k].done).length,
    };
  })
    .filter((t) => t.done > 0)
    .sort((a, b) => b.pct - a.pct);
  const row = (t) =>
    `<div class="stat-row"><span class="sr-name">${t.name}</span><div class="stat-bar-w"><div class="stat-bar" style="width:${t.pct}%"></div></div><span class="stat-val">${t.pct}%</span></div>`;
  document.getElementById("dash-strong").innerHTML =
    themeScores.slice(0, 5).map(row).join("") ||
    '<p style="font-size:.78rem;color:var(--muted);font-style:italic">Pas encore de données.</p>';
  document.getElementById("dash-weak").innerHTML =
    themeScores.slice(-5).reverse().map(row).join("") ||
    '<p style="font-size:.78rem;color:var(--muted);font-style:italic">Pas encore de données.</p>';
  const tgEl = document.getElementById("dash-themes-grid");
  if (tgEl) {
    var lvlC = ["#7a9e7e", "#5b8c5a", "#3d7a45", "#2c6032", "#1a4a22"];
    var lvlN = ["Initié", "Apprenti", "Confirmé", "Expert", "Maître"];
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
        ')}" style="background:var(--card-bg);border:1px solid var(--lt-border);padding:10px 12px;cursor:pointer">';
      gridHtml +=
        '<div style="display:flex;align-items:center;gap:7px;margin-bottom:6px">';
      gridHtml += '<span style="font-size:1.05rem">' + t.icon + "</span>";
      gridHtml +=
        '<b style="font-size:.78rem;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        t.name +
        "</b>";
      gridHtml +=
        '<span style="font-size:.62rem;color:var(--muted)">' + dc + "/5</span>";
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
    const max = keys.length * 10;
    const pct = max > 0 ? Math.round((tot / max) * 100) : 101;
    return { tid: t.id, pct };
  })
    .filter((t) => t.pct < 70)
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 5);
  if (!weak.length) {
    alert("Aucun point faible identifié ! Continuez à pratiquer.");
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
    "🎯 Quiz points faibles",
    "Points faibles",
  );
}
function exportData() {
  const data = {
    app: "geosciences_quiz",
    formatVersion: 1,
    exportDate: new Date().toISOString(),
    progress: state.progress,
    stats: state.stats,
    errors: state.errors,
    sm2: state.sm2,
    daily: state.daily,
    goal: state.goal,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  const d = new Date();
  const stamp =
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0");
  a.download = "geosciences_progression_" + stamp + ".json";
  a.click();
}
function importData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    let data;
    try {
      data = JSON.parse(e.target.result);
    } catch (err) {
      alert("❌ Fichier invalide : ce n'est pas un JSON valide.");
      return;
    }
    if (
      !data ||
      typeof data !== "object" ||
      (data.app && data.app !== "geosciences_quiz")
    ) {
      alert(
        "❌ Ce fichier ne semble pas être une sauvegarde du GéoSciences Quiz.",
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
      alert("❌ Ce fichier ne contient aucune donnée de progression reconnue.");
      return;
    }
    if (
      !confirm(
        "Importer cette sauvegarde va remplacer ta progression actuelle sur cet appareil (score, séries, révisions espacées, objectif). Continuer ?",
      )
    )
      return;
    if (data.progress) state.progress = data.progress;
    if (data.stats) state.stats = data.stats;
    if (data.errors) state.errors = data.errors;
    if (data.sm2) state.sm2 = data.sm2;
    if (data.daily) state.daily = data.daily;
    if (data.goal) state.goal = data.goal;
    save();
    updateHdrStats();
    buildDashboard();
    alert(
      "✅ Sauvegarde importée avec succès" +
        (data.exportDate
          ? " (exportée le " +
            new Date(data.exportDate).toLocaleDateString("fr-FR") +
            ")"
          : "") +
        ".",
    );
  };
  reader.onerror = function () {
    alert("❌ Impossible de lire le fichier.");
  };
  reader.readAsText(file);
}
function resetAll() {
  if (
    confirm(
      "⚠️ Réinitialiser TOUTE la mémoire de cette page (progression, langue, thème, préférences) ? Cette action est irréversible et la page va recharger.",
    )
  ) {
    try {
      localStorage.clear();
    } catch (e) {}
    location.reload();
  }
}
