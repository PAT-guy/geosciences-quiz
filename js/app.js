function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  var btn = document.getElementById("theme-toggle-btn");
  if (btn) {
    btn.innerHTML = svgIcon(theme === "dark" ? "sun" : "moon");
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre",
    );
  }
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
}
function toggleTheme() {
  var cur =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  applyTheme(cur === "dark" ? "light" : "dark");
}
document.addEventListener("DOMContentLoaded", () => {
  load();
  try {
    var savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") applyTheme("dark");
  } catch (e) {}
  try {
    if (
      window.innerWidth > 768 &&
      localStorage.getItem("sidebarCollapsed") === "1"
    ) {
      var sb = document.getElementById("sidebar");
      if (sb) sb.classList.add("collapsed");
    }
  } catch (e) {}
  try {
    var savedLang = localStorage.getItem("lang");
    if (savedLang === "en") {
      setTimeout(function () {
        try {
          if (typeof setLanguage === "function") setLanguage("en");
        } catch (e) {}
      }, 0);
    }
  } catch (e) {}
  try {
    for (const id of ["home-careers-count", "careers-count", "ia-metiers-count", "about-careers-count"])
      document.getElementById(id).textContent = CAREERS.length;
    for (const id of ["ia-orientation-count", "orientation-count"])
      document.getElementById(id).textContent = CAREER_QUIZ_V2.questions.length;
  } catch (e) {}
  go("home");
  setTimeout(() => {
    window._navFocusEnabled = true;
  }, 0);
});

(function () {
  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol))
    return;
  // Une page déjà servie par le cache affiche encore l'ancienne version quand la
  // nouvelle prend la main : on propose de recharger, sans interrompre un quiz.
  if (navigator.serviceWorker.controller)
    navigator.serviceWorker.addEventListener("controllerchange", offerReload);
  function offerReload() {
    if (document.getElementById("maj")) return;
    const english = state.lang === "en";
    const bar = document.createElement("div");
    bar.id = "maj";
    bar.setAttribute("role", "status");
    const text = document.createElement("span");
    text.textContent = english
      ? "A new version is ready."
      : "Une nouvelle version est prête.";
    const button = document.createElement("button");
    button.className = "btn-p";
    button.textContent = english ? "Reload" : "Recharger";
    button.onclick = () => location.reload();
    bar.append(text, button);
    document.body.append(bar);
  }
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((registration) =>
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) registration.update().catch(() => {});
        }),
      )
      .catch(function (err) {
        console.warn(
          "SW registration échouée (normal si sw.js n'est pas hébergé à côté de cette page) :",
          err,
        );
      });
  });
})();
