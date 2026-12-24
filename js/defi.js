// Jour du calendrier de l'utilisateur : toISOString donnerait la date UTC, en
// retard d'une à deux heures sur minuit en France.
function dayKey(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const two = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}
function buildDaily() {
  const en = state.lang === "en";
  const today = dayKey();
  const tidToday =
    Math.floor(new Date(today).getTime() / 86400000) % THEMES.length;
  document.getElementById("d-date").textContent = new Date().toLocaleDateString(
    en ? "en-GB" : "fr-FR",
    { weekday: "long", day: "numeric", month: "long" },
  );
  setLabel(
    document.getElementById("d-title"),
    THEMES[tidToday].icon,
    THEMES[tidToday].name,
  );
  document.getElementById("d-sub").textContent =
    en
      ? "10 questions on the theme of the day. To review what you have studied, use today's session on the home page."
      : "10 questions sur le thème du jour. Pour revoir ce que tu as étudié, prends la séance du jour sur l'accueil.";
  const streak = state.daily.streak || 0;
  document.getElementById("d-streak").innerHTML =
    svgIcon("flame") +
    (en ? " Streak: " : " Série : ") +
    streak +
    (en ? " day" : " jour") +
    (streak > 1 || (en && streak === 0) ? "s" : "") +
    " &nbsp;" +
    Array.from(
      { length: Math.min(streak, 7) },
      (_, i) => `<span class="sd on"></span>`,
    ).join("") +
    Array.from(
      { length: Math.max(0, 7 - streak) },
      () => `<span class="sd"></span>`,
    ).join("");
  const done = state.daily.date === today && state.daily.done;
  document.getElementById("d-done").style.display = done ? "block" : "none";
  document.getElementById("d-btn").style.display = done ? "none" : "block";
  document.getElementById("d-btn").onclick = () => startDaily(tidToday, today);
  // Urgence/rareté : le défi d'aujourd'hui expire à minuit, pas de rattrapage —
  // le rendre visible pousse à jouer maintenant plutôt que "plus tard" (= jamais).
  if (dailyCountdownInterval) {
    clearInterval(dailyCountdownInterval);
    dailyCountdownInterval = null;
  }
  const cdEl = document.getElementById("d-countdown");
  if (cdEl) {
    if (done) {
      cdEl.textContent = "";
    } else {
      const tick = () => {
        setLabel(cdEl, "hourglass", (en ? "Expires in " : "Expire dans ") + formatCountdown(msUntilMidnight()));
      };
      tick();
      dailyCountdownInterval = setInterval(tick, 30000);
    }
  }
}
let dailyCountdownInterval = null;
function startDaily(tid, date) {
  const today = date || dayKey();
  const t =
    tid !== undefined
      ? tid
      : Math.floor(new Date(today).getTime() / 86400000) % THEMES.length;
  let qs = getQ(t, -1, 10);
  if (!qs || !qs.length) {
    for (let l = 0; l < 5; l++) {
      qs = getQ(t, l, 10);
      if (qs && qs.length) break;
    }
  }
  if (!qs || !qs.length) {
    alert("Aucune question disponible pour ce thème aujourd'hui.");
    return;
  }
  state.daily.date = today;
  state.daily.done = false;
  const prevDate = state.daily.lastDate || "";
  const yesterday = dayKey(-1);
  if (prevDate === yesterday || prevDate === "")
    state.daily.streak = (state.daily.streak || 0) + 1;
  else if (prevDate !== today) state.daily.streak = 1;
  state.daily.lastDate = today;
  save();
  const qs2 = qs.map((q) => ({ ...q, tid: t, lvl: 0 }));
  startQuizWith(qs2, "daily", svgIcon(THEMES[t].icon) + " Défi du jour", "Défi du jour");
  const origShow = showResults;
  window._origShowResults = origShow;
  window.showResults = function () {
    state.daily.done = true;
    save();
    origShow();
    window.showResults = window._origShowResults;
  };
}
// Calcule si la série du Défi du jour est "en jeu" : encore intacte mais pas
// encore rejouée aujourd'hui (donc perdue si on ne joue pas avant minuit).
function getDailyStreakStatus() {
  const today = dayKey();
  const yesterday = dayKey(-1);
  const streak = state.daily.streak || 0;
  const lastDate = state.daily.lastDate || "";
  const playedToday = lastDate === today;
  const atRisk = streak > 0 && !playedToday && lastDate === yesterday;
  return { streak, playedToday, atRisk };
}
function msUntilMidnight() {
  const now = new Date();
  const midnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    0,
  );
  return midnight - now;
}
function formatCountdown(ms) {
  const totalMin = Math.max(0, Math.floor(ms / 60000));
  const h = Math.floor(totalMin / 60),
    m = totalMin % 60;
  return h + "h" + m.toString().padStart(2, "0");
}
let streakRiskInterval = null;
// Aversion à la perte : le levier de rétention le plus efficace pour une
// habitude quotidienne (c'est celui de Duolingo) — on ne montre jamais juste
// "tu as une série", on montre "tu es sur le point de la PERDRE".
function renderStreakRiskBanner() {
  const banner = document.getElementById("streak-risk-banner");
  if (!banner) return;
  const { streak, atRisk } = getDailyStreakStatus();
  if (streakRiskInterval) {
    clearInterval(streakRiskInterval);
    streakRiskInterval = null;
  }
  if (!atRisk) {
    banner.style.display = "none";
    return;
  }
  banner.style.display = "flex";
  document.getElementById("srb-text").textContent =
    state.lang === "en"
      ? `Your ${streak}-day streak is at stake: play the daily challenge before midnight to keep it!`
      : `Ta série de ${streak} jour${streak > 1 ? "s" : ""} est en jeu : joue le défi du jour avant minuit pour la garder !`;
  const tick = () => {
    const el = document.getElementById("srb-countdown");
    if (el)
      setLabel(el, "hourglass", formatCountdown(msUntilMidnight()) + (state.lang === "en" ? " until midnight" : " avant minuit"));
  };
  tick();
  streakRiskInterval = setInterval(tick, 30000);
}
// Effet IKEA : un objectif tapé par l'utilisateur lui-même est défendu plus
// fort qu'un objectif suggéré par l'appli — même s'il ne sert à rien
// techniquement, le fait de l'avoir écrit crée un engagement.
function renderGoalWidget() {
  const txt = document.getElementById("gw-text");
  if (!txt) return;
  txt.textContent = state.goal || "";
}
function editGoal() {
  const txt = document.getElementById("gw-text"),
    input = document.getElementById("gw-input");
  if (!txt || !input) return;
  input.value = state.goal || "";
  txt.style.display = "none";
  input.style.display = "inline-block";
  input.focus();
  input.select();
}
function saveGoalInput() {
  const txt = document.getElementById("gw-text"),
    input = document.getElementById("gw-input");
  if (!txt || !input) return;
  state.goal = input.value.trim().slice(0, 80);
  save();
  txt.textContent = state.goal;
  input.style.display = "none";
  txt.style.display = "inline";
}
