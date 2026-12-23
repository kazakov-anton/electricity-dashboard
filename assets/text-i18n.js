/*
 * Text-based translation for pages without data-i18n keys
 * (review.html and wireframes/*.html).
 *
 * The dictionary (window.TEXT_I18N.uk) maps the exact English text of a
 * text node or attribute (whitespace collapsed) to its Ukrainian text.
 * Load order: dictionary → this file → assets/i18n.js → _nav/tree.js → _nav/nav.js.
 * The language comes from localStorage "ednav:lang" (same key as the navigator).
 */
(function () {
  var LANG_KEY = "ednav:lang";
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var originals = new WeakMap();
  var attrOriginals = new WeakMap();

  function readLang() {
    try {
      return localStorage.getItem(LANG_KEY) === "uk" ? "uk" : "en";
    } catch (e) {
      return "en";
    }
  }

  function dict(lang) {
    var all = window.TEXT_I18N || {};
    return lang === "uk" ? all.uk || {} : null;
  }

  function norm(s) {
    return s.replace(/\s+/g, " ").trim();
  }

  function translateText(node, d) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    var orig = originals.get(node);
    if (!d) {
      if (node.nodeValue !== orig) node.nodeValue = orig;
      return;
    }
    var key = norm(orig);
    if (!key || !Object.prototype.hasOwnProperty.call(d, key)) return;
    var lead = /^\s/.test(orig) ? " " : "";
    var trail = /\s$/.test(orig) ? " " : "";
    node.nodeValue = lead + d[key] + trail;
  }

  function translateAttrs(el, d) {
    var saved = attrOriginals.get(el);
    if (!saved) {
      saved = {};
      for (var i = 0; i < ATTRS.length; i++) {
        if (el.hasAttribute(ATTRS[i])) saved[ATTRS[i]] = el.getAttribute(ATTRS[i]);
      }
      attrOriginals.set(el, saved);
    }
    for (var a in saved) {
      var orig = saved[a];
      var key = norm(orig);
      var value = d && Object.prototype.hasOwnProperty.call(d, key) ? d[key] : orig;
      if (el.getAttribute(a) !== value) el.setAttribute(a, value);
    }
  }

  function apply(lang) {
    var d = dict(lang);
    document.documentElement.setAttribute("lang", lang === "uk" ? "uk" : "en");
    if (!document.body) return;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return p === "SCRIPT" || p === "STYLE" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) translateText(n, d);

    var els = document.body.querySelectorAll("[placeholder],[aria-label],[title],[alt]");
    for (var i = 0; i < els.length; i++) translateAttrs(els[i], d);

    if (!originals.has(document)) originals.set(document, document.title);
    var t = originals.get(document);
    document.title = d && Object.prototype.hasOwnProperty.call(d, norm(t)) ? d[norm(t)] : t;
  }

  window.__edTextI18n = { apply: apply };

  // The navigator's EN/UA switch calls assets/i18n.js, which dispatches this event.
  document.addEventListener("ednav:langchange", function (e) {
    apply(e && e.detail && e.detail.lang === "uk" ? "uk" : "en");
  });

  // A change in another document of this site (for example the parent of the
  // review preview iframe) updates this page too.
  window.addEventListener("storage", function (e) {
    if (e.key === LANG_KEY) apply(readLang());
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { apply(readLang()); });
  } else {
    apply(readLang());
  }
})();
