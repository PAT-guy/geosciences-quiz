(function () {
  // Le dictionnaire fait partie du lot anglais : vide tant qu'il n'est pas chargé.
  var UI_DICT = {};
  var UI_DICT_REV = {};
  function readDictionary() {
    if (!window.UI_DICT || UI_DICT === window.UI_DICT) return;
    UI_DICT = window.UI_DICT;
    Object.keys(UI_DICT).forEach(function (fr) {
      if (UI_DICT_REV[UI_DICT[fr]] === undefined) UI_DICT_REV[UI_DICT[fr]] = fr;
    });
    // Les libellés dont l'émoji est devenu une icône : même texte, sans l'émoji.
    var mark = /^\p{Extended_Pictographic}\uFE0F?\s*/u;
    Object.keys(UI_DICT).forEach(function (fr) {
      var text = fr.replace(mark, "");
      if (text === fr) return;
      var en = UI_DICT[fr].replace(mark, "");
      if (UI_DICT[text] === undefined) UI_DICT[text] = en;
      if (UI_DICT_REV[en] === undefined) UI_DICT_REV[en] = text;
    });
  }
  function _translateText(trimmed) {
    if (!trimmed) return null;
    if (state.lang === "en") {
      return UI_DICT[trimmed] !== undefined ? UI_DICT[trimmed] : null;
    }
    return UI_DICT_REV[trimmed] !== undefined ? UI_DICT_REV[trimmed] : null;
  }
  function translateNode(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node,
      toChange = [];
    while ((node = walker.nextNode())) {
      var raw = node.nodeValue;
      var trimmed = raw.trim();
      var target = _translateText(trimmed);
      if (target !== null && target !== trimmed) {
        toChange.push([node, raw.replace(trimmed, target)]);
      }
    }
    toChange.forEach(function (pair) {
      pair[0].nodeValue = pair[1];
    });
    root.querySelectorAll
      ? ["placeholder", "title", "aria-label"].forEach(function (attr) {
          root.querySelectorAll("[" + attr + "]").forEach(function (el) {
            var v = el.getAttribute(attr);
            var trimmedV = v ? v.trim() : "";
            var target = _translateText(trimmedV);
            if (target !== null && target !== trimmedV)
              el.setAttribute(attr, target);
          });
        })
      : null;
  }
  window.translateNode = translateNode;
  // Les messages du navigateur passent par le même dictionnaire que la page.
  ["alert", "confirm"].forEach(function (kind) {
    var native = window[kind].bind(window);
    window[kind] = function (text) {
      return native(_translateText(text) || text);
    };
  });

  var LANG_DATA_LOADED = false;
  function loadLangData() {
    if (LANG_DATA_LOADED) return;
    window.QDB_FR = QDB;
    window.THEMES_FR = THEMES;
    window.LEVELS_FR = LEVELS;
    window.MINERALS_FR = MINERALS;
    window.ROCKS_FR = ROCKS;
    window.GLOSSARY_FR = GLOSSARY;
    window.FOSSILS_FR = FOSSILS;
    window.STRAT_FR = STRAT;
    window.CAREERS_FR = CAREERS;
    window.HISTORY_FR = HISTORY;
    window.TERRAIN_FR = TERRAIN;
    window.LINKS_FR = LINKS;
    window.ASSOC_FR = ASSOC;
    // Ces variables *_EN sont injectées séparément (bloc de données de traduction).
    // Repli sur les données FR si la traduction n'est pas (encore) disponible,
    // pour ne jamais planter l'appli.
    window.QDB_EN = window.QDB_EN || QDB;
    window.THEMES_EN = window.THEMES_EN || THEMES;
    window.LEVELS_EN = window.LEVELS_EN || LEVELS;
    window.MINERALS_EN = window.MINERALS_EN || MINERALS;
    window.ROCKS_EN = window.ROCKS_EN || ROCKS;
    window.GLOSSARY_EN = window.GLOSSARY_EN || GLOSSARY;
    window.FOSSILS_EN = window.FOSSILS_EN || FOSSILS;
    window.STRAT_EN = window.STRAT_EN || STRAT;
    window.CAREERS_EN = window.CAREERS_EN || CAREERS;
    window.HISTORY_EN = window.HISTORY_EN || HISTORY;
    window.TERRAIN_EN = window.TERRAIN_EN || TERRAIN;
    window.LINKS_EN = window.LINKS_EN || LINKS;
    window.ASSOC_EN = window.ASSOC_EN || ASSOC;
    LANG_DATA_LOADED = true;
  }
  window.loadLangData = loadLangData;

  var _langSwitchBusy = false;
  function loadEnglish() {
    var btn = document.getElementById("lang-toggle-btn");
    btn.disabled = true;
    return loadPack("en")
      .then(
        function () {
          setLanguage("en");
        },
        function (error) {
          console.warn(error);
          alert(
            "The English version could not be downloaded. Check your connection.\n" +
              "La version anglaise n'a pas pu être téléchargée. Vérifiez votre connexion.",
          );
        },
      )
      .finally(function () {
        btn.disabled = false;
      });
  }
  function setLanguage(lang) {
    if (_langSwitchBusy) return;
    if (lang === "en" && !packReady("en")) return loadEnglish();
    _langSwitchBusy = true;
    readDictionary();
    try {
      loadLangData();
      state.lang = lang;
      try {
        localStorage.setItem("lang", lang);
      } catch (e) {}
      if (lang === "en") {
        QDB = QDB_EN;
        THEMES = THEMES_EN;
        LEVELS = LEVELS_EN;
        MINERALS = MINERALS_EN;
        ROCKS = ROCKS_EN;
        GLOSSARY = (function () {
          var tr = GLOSSARY_EN || [];
          // « fr » : terme français traduit par la fiche, quand il s'écrit autrement.
          var trTerms = tr.map(function (g) {
            return (g.fr || g.t).toLowerCase();
          });
          var missing = (window.GLOSSARY_FR || []).filter(function (g) {
            return trTerms.indexOf(g.t.toLowerCase()) === -1;
          });
          return tr.concat(missing);
        })();
        FOSSILS = FOSSILS_EN;
        STRAT = STRAT_EN;
        _glsIndex = null;
        _glsRegex = null;
        CAREERS = (function () {
          var tr = CAREERS_EN || [];
          var trIds = tr.map(function (c) {
            return c.id;
          });
          var missing = window.CAREERS_FR.filter(function (c) {
            return trIds.indexOf(c.id) === -1;
          });
          return tr.concat(missing);
        })();
        HISTORY = HISTORY_EN;
        TERRAIN = TERRAIN_EN;
        LINKS = LINKS_EN;
        ASSOC = ASSOC_EN;
      } else {
        QDB = QDB_FR;
        THEMES = THEMES_FR;
        LEVELS = LEVELS_FR;
        MINERALS = MINERALS_FR;
        ROCKS = ROCKS_FR;
        GLOSSARY = GLOSSARY_FR;
        FOSSILS = FOSSILS_FR;
        STRAT = STRAT_FR;
        _glsIndex = null;
        _glsRegex = null;
        CAREERS = CAREERS_FR;
        HISTORY = HISTORY_FR;
        TERRAIN = TERRAIN_FR;
        LINKS = LINKS_FR;
        ASSOC = ASSOC_FR;
      }
      document.documentElement.setAttribute("lang", lang);
      var btn = document.getElementById("lang-toggle-btn");
      if (btn) {
        btn.textContent = lang === "en" ? "FR" : "EN";
        btn.setAttribute(
          "aria-label",
          lang === "en" ? "Passer en français" : "Switch to English",
        );
      }
      translateNode(document.getElementById("sidebar"));
      translateNode(document.querySelector("header"));
      translateNode(document.querySelector("title"));
      var activeNb = document.querySelector(".nb.active");
      if (activeNb) {
        go(activeNb.id.replace("nb-", ""));
      } else {
        var visEl = Array.prototype.slice
          .call(document.querySelectorAll('[id^="s-"]'))
          .find(function (el) {
            return el.style.display !== "none";
          });
        var visId = visEl ? visEl.id.replace(/^s-/, "") : null;
        var quizLive =
          visId === "quiz" &&
          state.cur &&
          state.cur.qs &&
          state.cur.qs.length &&
          !state.cur.done;
        if (quizLive) {
          // Une question de quiz est en cours : les objets déjà piochés ne portent pas
          // leurs coordonnées (tid/lvl/idx), donc impossible de les remapper vers l'autre
          // langue sans perdre la progression. On ne touche pas à l'écran de quiz — seuls
          // le menu et l'en-tête changent de langue — plutôt que de renvoyer à l'accueil.
        } else if (visId) {
          go(visId);
        } else {
          go("home");
        }
      }
    } catch (e) {
      console.error(
        "setLanguage a échoué, retour à l'accueil pour éviter un blocage :",
        e,
      );
      try {
        go("home");
      } catch (e2) {}
    } finally {
      _langSwitchBusy = false;
    }
  }
  window.setLanguage = setLanguage;
  function toggleLanguage() {
    setLanguage(state.lang === "en" ? "fr" : "en");
  }
  window.toggleLanguage = toggleLanguage;
  // Sur iOS Safari, revenir à l'app (changer d'appli puis revenir, ou sortir de veille)
  // peut restaurer la page depuis le cache arrière/avant (bfcache) sans ré-exécuter
  // DOMContentLoaded : l'écran reste figé tel qu'il était au moment de la mise en veille,
  // ce qui peut donner l'impression que l'app est "bloquée". On force un re-rendu propre
  // de la section courante à la reprise pour éviter cet effet.
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      try {
        var activeNb = document.querySelector(".nb.active");
        var visEl = Array.prototype.slice
          .call(document.querySelectorAll('[id^="s-"]'))
          .find(function (el) {
            return el.style.display !== "none";
          });
        var visId = activeNb
          ? activeNb.id.replace("nb-", "")
          : visEl
            ? visEl.id.replace(/^s-/, "")
            : "home";
        var quizLive =
          visId === "quiz" &&
          state.cur &&
          state.cur.qs &&
          state.cur.qs.length &&
          !state.cur.done;
        if (!quizLive) go(visId || "home");
      } catch (err) {
        console.error("Re-sync après reprise bfcache a échoué :", err);
      }
    }
  });
})();
