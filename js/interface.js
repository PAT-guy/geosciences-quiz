function openSB() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sb-overlay").style.display = "block";
  var b = document.getElementById("burger-btn");
  if (b) b.setAttribute("aria-expanded", "true");
}
function closeSB() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sb-overlay").style.display = "none";
  var b = document.getElementById("burger-btn");
  if (b) b.setAttribute("aria-expanded", "false");
}
function toggleSidebar() {
  var s = document.getElementById("sidebar");
  if (window.innerWidth <= 768) {
    if (s.classList.contains("open")) closeSB();
    else openSB();
  } else {
    s.classList.toggle("collapsed");
    try {
      localStorage.setItem(
        "sidebarCollapsed",
        s.classList.contains("collapsed") ? "1" : "0",
      );
    } catch (e) {}
    var b = document.getElementById("burger-btn");
    if (b)
      b.setAttribute(
        "aria-expanded",
        s.classList.contains("collapsed") ? "false" : "true",
      );
  }
}
(function () {
  var _go = go;
  window.go = function (sec) {
    _go(sec);
    recordAddress(sec);
    document.querySelectorAll(".nb").forEach(function (b) {
      b.classList.remove("active");
    });
    var a = document.getElementById("nb-" + sec);
    if (a) a.classList.add("active");
    if (window.innerWidth < 769) closeSB();
    if (typeof translateNode === "function")
      translateNode(document.querySelector(".content-area"));
  };
  go = window.go;
})();
var _glsIndex = null;
var _glsRegex = null;
function _buildGlsIndex() {
  if (_glsIndex) return _glsIndex;
  _glsIndex = {};
  GLOSSARY.forEach(function (g) {
    var key = g.t.toLowerCase();
    _glsIndex[key] = g;
    var short = g.t
      .replace(/\s*\([^)]+\)/g, "")
      .trim()
      .toLowerCase();
    if (short !== key && short.length > 3) _glsIndex[short] = g;
  });
  return _glsIndex;
}
function linkifyGlossary(container) {
  if (!container) return;
  var idx = _buildGlsIndex();
  if (!_glsRegex) {
    var terms = Object.keys(idx).sort(function (a, b) {
      return b.length - a.length;
    });
    if (!terms.length) return;
    var pattern = terms
      .map(function (t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("|");
    _glsRegex = new RegExp(
      "(?<![a-zàâäéèêëîïôöùûüçœ])(" + pattern + ")(?![a-zàâäéèêëîïôöùûüçœ])",
      "gi",
    );
  }
  var re = _glsRegex;
  var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode: function (node) {
      var parent = node.parentNode;
      if (!parent) return NodeFilter.FILTER_REJECT;
      var tag = parent.tagName ? parent.tagName.toUpperCase() : "";
      if (
        tag === "A" ||
        tag === "SCRIPT" ||
        tag === "STYLE" ||
        (parent.classList &&
          (parent.classList.contains("gls-link") ||
            parent.classList.contains("formula") ||
            parent.classList.contains("gls-tip")))
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      // Les nœuds texte à l'intérieur d'un <svg> ne peuvent pas recevoir un
      // <span> HTML (mauvais namespace) : le texte disparaîtrait silencieusement.
      // closest() n'existe pas sur les nœuds SVG dans tous les navigateurs, donc
      // on remonte l'arbre manuellement.
      var anc = parent;
      while (anc) {
        if (anc.namespaceURI === "http://www.w3.org/2000/svg")
          return NodeFilter.FILTER_REJECT;
        anc = anc.parentNode;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  var nodes = [];
  var node;
  while ((node = walker.nextNode())) nodes.push(node);
  nodes.forEach(function (textNode) {
    var text = textNode.nodeValue;
    if (!text || text.trim().length < 4) return;
    re.lastIndex = 0;
    var m;
    var lastEnd = 0;
    var frag = null;
    while ((m = re.exec(text))) {
      if (!frag) frag = document.createDocumentFragment();
      var g = idx[m[0].toLowerCase()];
      if (!g) {
        if (re.lastIndex === m.index) re.lastIndex++;
        continue;
      }
      if (m.index > lastEnd)
        frag.appendChild(document.createTextNode(text.slice(lastEnd, m.index)));
      var span = document.createElement("span");
      span.className = "gls-link";
      span.setAttribute("tabindex", "0");
      span.textContent = m[0];
      var tip = document.createElement("span");
      tip.className = "gls-tip";
      tip.innerHTML = '<span class="gls-tip-term">' + g.t + "</span>" + g.d;
      span.appendChild(tip);
      frag.appendChild(span);
      lastEnd = m.index + m[0].length;
      if (re.lastIndex === m.index) re.lastIndex++;
    }
    if (!frag) return;
    if (lastEnd < text.length)
      frag.appendChild(document.createTextNode(text.slice(lastEnd)));
    textNode.parentNode.replaceChild(frag, textNode);
  });
}
function toggleIntent(id) {
  var card = document.getElementById("ic-" + id);
  if (!card) return;
  var isOpen = card.classList.contains("open");
  document.querySelectorAll(".intent-card").forEach(function (c) {
    c.classList.remove("open");
    c.setAttribute("aria-expanded", "false");
  });
  if (!isOpen) {
    card.classList.add("open");
    card.setAttribute("aria-expanded", "true");
  }
}
function toggleProgression(show) {
  var wrap = document.getElementById("hero-prog-wrap");
  if (wrap) wrap.style.display = show ? "block" : "none";
  if (show) _updateHomeProgress();
  try {
    localStorage.setItem("showProgress", show ? "1" : "0");
  } catch (e) {}
}
function _updateHomeProgress() {
  var c = document.getElementById("hp-correct");
  var d = document.getElementById("hp-done");
  var s = document.getElementById("hp-streak");
  if (c) c.textContent = state.stats.correct || 0;
  if (d)
    d.textContent = Object.keys(state.progress).filter(function (k) {
      return state.progress[k].done;
    }).length;
  if (s) s.textContent = state.stats.streak || 0;
}
function startSurprise() {
  var incomplete = THEMES.filter(function (t) {
    return !Array.from({ length: 5 }, function (_, l) {
      return (
        state.progress[t.id + "_" + l] && state.progress[t.id + "_" + l].done
      );
    }).every(Boolean);
  });
  var pool = incomplete.length ? incomplete : THEMES;
  var t = pool[Math.floor(Math.random() * pool.length)];
  var lvl = 0;
  for (var l = 0; l < 5; l++) {
    if (
      !(state.progress[t.id + "_" + l] && state.progress[t.id + "_" + l].done)
    ) {
      lvl = l;
      break;
    }
  }
  var toast = document.createElement("div");
  toast.style.cssText =
    "position:fixed;top:70px;left:50%;transform:translateX(-50%);background:var(--surface-dark);color:var(--gold);font-family:var(--serif);font-size:.95rem;padding:12px 22px;border:2px solid var(--gold);z-index:9999;border-radius:3px;box-shadow:0 4px 16px rgba(0,0,0,.3);text-align:center;pointer-events:none";
  setLabel(
    toast,
    t.icon,
    t.name +
      " · Niveau " +
      ["Initié", "Apprenti", "Confirmé", "Expert", "Maître"][lvl],
  );
  document.body.appendChild(toast);
  setTimeout(function () {
    toast.style.opacity = "0";
    toast.style.transition = "opacity .4s";
  }, 1400);
  setTimeout(function () {
    document.body.removeChild(toast);
  }, 1900);
  setTimeout(function () {
    startTheme(t.id);
  }, 300);
}
