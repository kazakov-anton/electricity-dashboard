(function () {
  var LANG_KEY = "ednav:lang";

  function normalizeLang(lang) {
    return lang === "uk" ? "uk" : "en";
  }

  function readLang() {
    try {
      var stored = localStorage.getItem(LANG_KEY);
      if (stored === "uk" || stored === "en") return stored;
    } catch (e) {}
    return "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, normalizeLang(lang));
    } catch (e) {}
  }

  function getDict(lang) {
    var all = window.SITE_I18N || {};
    return all[normalizeLang(lang)] || {};
  }

  function applyI18n(lang) {
    var chosen = normalizeLang(lang);
    var dict = getDict(chosen);
    var fallback = getDict("en");
    document.documentElement.setAttribute("lang", chosen === "uk" ? "uk" : "en");

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var key = node.getAttribute("data-i18n");
      var value = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback[key];
      if (typeof value === "string") node.textContent = value;
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var htmlNode = htmlNodes[j];
      var htmlKey = htmlNode.getAttribute("data-i18n-html");
      var htmlValue = Object.prototype.hasOwnProperty.call(dict, htmlKey) ? dict[htmlKey] : fallback[htmlKey];
      if (typeof htmlValue === "string") htmlNode.innerHTML = htmlValue;
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attrs]");
    for (var k = 0; k < attrNodes.length; k++) {
      var attrNode = attrNodes[k];
      var spec = attrNode.getAttribute("data-i18n-attrs") || "";
      var pairs = spec.split(",");
      for (var p = 0; p < pairs.length; p++) {
        var pair = pairs[p].trim();
        if (!pair) continue;
        var parts = pair.split(":");
        if (parts.length < 2) continue;
        var attr = parts[0].trim();
        var attrKey = parts.slice(1).join(":").trim();
        var attrValue = Object.prototype.hasOwnProperty.call(dict, attrKey) ? dict[attrKey] : fallback[attrKey];
        if (typeof attrValue === "string") attrNode.setAttribute(attr, attrValue);
      }
    }

    document.dispatchEvent(new CustomEvent("ednav:langchange", { detail: { lang: chosen } }));
  }

  function setLang(lang) {
    var chosen = normalizeLang(lang);
    saveLang(chosen);
    applyI18n(chosen);
    return chosen;
  }

  window.__edI18n = {
    apply: applyI18n,
    setLang: setLang,
    getLang: readLang,
    normalizeLang: normalizeLang
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      applyI18n(readLang());
    });
  } else {
    applyI18n(readLang());
  }
})();
