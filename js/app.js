function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  var btn = document.getElementById("theme-toggle-btn");
  if (btn) {
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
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
    var _hcc = document.getElementById("home-careers-count");
    if (_hcc) _hcc.textContent = CAREERS.length;
    var _ccc = document.getElementById("careers-count");
    if (_ccc) _ccc.textContent = CAREERS.length;
    var _imc = document.getElementById("ia-metiers-count");
    if (_imc) _imc.textContent = CAREERS.length;
  } catch (e) {}
  go("home");
  setTimeout(() => {
    window._navFocusEnabled = true;
  }, 0);
});

(function () {
  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol))
    return;
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .catch(function (err) {
        console.warn(
          "SW registration échouée (normal si sw.js n'est pas hébergé à côté de cette page) :",
          err,
        );
      });
  });
})();
