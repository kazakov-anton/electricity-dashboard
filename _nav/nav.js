/*
 * Repository navigator — renders window.NAV_TREE (from _nav/tree.js) as a
 * left sidebar. Tooling only, not part of the product UI.
 *
 * Isolation: the navigator is mounted into #ednav-host and lives in an open
 * shadow root with its own copy of _nav/nav.css. Page CSS (resets, li/ul/a
 * margins, body fonts) cannot reach into the shadow root, so the sidebar has
 * exactly the same geometry on every page. nav.css reserves its space
 * (body margin / top padding, scrollbar gutter) before this script runs.
 *
 * Behaviour:
 * - Dark theme only (site tokens are dark; nav follows them).
 * - Any node with children is a collapsible branch: the row is the link
 *   (it navigates to node.path) plus a separate disclosure button that only
 *   expands/collapses. Works at any depth.
 * - The branch holding the current page (or a section of it) is expanded on
 *   load. The user's choice per branch is remembered in localStorage, wrapped
 *   in try/catch, and overridden by the current-page rule above.
 * - The current page and the section in view (scroll spy) share one highlight.
 * - The sidebar's own scroll position survives page navigation
 *   (sessionStorage, saved on pagehide/click, restored right after mounting).
 * - EN/UA toggle lives in the nav head and is available on mobile.
 * - Top-level items show an icon (node.icon, see ICONS). On desktop the
 *   whole sidebar collapses to an icon rail; the choice is remembered in
 *   localStorage ("ednav:collapsed").
 *
 * Usage on every page (adjust data-root to the page's depth):
 *   <head> … <link rel="stylesheet" href="./_nav/nav.css"> </head>
 *   <body data-root="./">
 *     …page content…
 *     <script src="./_nav/tree.js"></script>
 *     <script src="./_nav/nav.js"></script>
 *   </body>
 *
 * Classic scripts (no fetch, no modules) so it works from file:// and on
 * GitHub Pages alike.
 */
(function () {
  var mounted = false;

  function normalize(href) {
    var u = new URL(href, location.href);
    return (u.origin + u.pathname).replace(/index\.html$/, "");
  }

  function hashOf(href) {
    var h = new URL(href, location.href).hash;
    return h ? decodeURIComponent(h.slice(1)) : "";
  }

  var STORAGE_PREFIX = "ednav:branch:";
  function readChoice(key) {
    try {
      var v = window.localStorage.getItem(STORAGE_PREFIX + key);
      if (v === "open") return true;
      if (v === "closed") return false;
    } catch (e) {}
    return null;
  }
  function saveChoice(key, open) {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + key, open ? "open" : "closed");
    } catch (e) {}
  }

  var SCROLL_KEY = "ednav:scroll";
  function readScroll() {
    try {
      var n = parseInt(window.sessionStorage.getItem(SCROLL_KEY), 10);
      return n > 0 ? n : 0;
    } catch (e) {
      return 0;
    }
  }
  function saveScroll(nav) {
    try {
      window.sessionStorage.setItem(SCROLL_KEY, String(nav.scrollTop));
    } catch (e) {}
  }

  var COLLAPSED_KEY = "ednav:collapsed";
  function readCollapsed() {
    try { return localStorage.getItem(COLLAPSED_KEY) === "1"; } catch (e) { return false; }
  }
  function saveCollapsed(v) {
    try { localStorage.setItem(COLLAPSED_KEY, v ? "1" : "0"); } catch (e) {}
  }
  // Set the page-level class at once, so the reserved width matches the rail.
  if (readCollapsed()) document.documentElement.classList.add("ednav-collapsed");

  // Icons of top-level items (Lucide, 24x24, stroke). Key = node.icon in tree.js.
  var ICONS = {
    house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
    layout: '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>'
  };
  function iconSvg(name) {
    return '<svg class="ednav__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      ICONS[name] + '</svg>';
  }

  var LANG_KEY = "ednav:lang";

  function readLang() {
    try {
      var l = localStorage.getItem(LANG_KEY);
      if (l === "uk" || l === "en") return l;
    } catch (e) {}
    return "en";
  }

  function saveLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  var UI = {
    en: {
      repository: "Repository",
      menu: "Menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      collapse: "Collapse",
      expand: "Expand",
      langToUk: "Switch to Ukrainian",
      langToEn: "Switch to English",
      langLabel: "Language",
      collapseNav: "Collapse navigation",
      expandNav: "Expand navigation"
    },
    uk: {
      repository: "Репозиторій",
      menu: "Меню",
      openMenu: "Відкрити меню",
      closeMenu: "Закрити меню",
      collapse: "Згорнути",
      expand: "Розгорнути",
      langToUk: "Перемкнути на українську",
      langToEn: "Перемкнути на англійську",
      langLabel: "Мова",
      collapseNav: "Згорнути навігацію",
      expandNav: "Розгорнути навігацію"
    }
  };

  var NAV_LABELS = {
    uk: {
      "index.html": "Electro Depo",
      "research/index.html": "Дослідження",
      "research/research.html#competitors": "Конкуренти",
      "research/research.html#benchmark": "Порівняння",
      "research/research.html#patterns": "Патерни",
      "research/research.html#conclusions": "Висновки",
      "research/research.html#screens": "Екрани",
      "research/research.html#resources": "Джерела",
      "personas.html": "Персони",
      "personas.html#personas": "Персони",
      "personas.html#jobs": "Завдання",
      "personas.html#matrix": "Матриця JTBD",
      "personas.html#mvp": "Ядро MVP",
      "ia.html": "Структура",
      "ia.html#structure": "Карта сайту / карта завдань",
      "ia.html#flows": "Шляхи користувача",
      "ia.html#matrix": "Матриця трасування",
      "ia.html#wireframes": "Обсяг вайрфреймів"
    }
  };

  function getUi(lang) {
    return UI[lang] || UI.en;
  }

  function labelFor(path, lang, uk) {
    if (lang === "uk" && uk) return uk;
    if (lang === "uk" && NAV_LABELS.uk && NAV_LABELS.uk[path]) return NAV_LABELS.uk[path];
    return null;
  }

  function mount() {
    if (mounted || document.getElementById("ednav-host")) return;
    mounted = true;

    var tree = window.NAV_TREE || [];
    var root = (document.body && document.body.getAttribute("data-root")) || "./";
    if (root.charAt(root.length - 1) !== "/") root += "/";

    var here = normalize(location.href);
    var sectionLinks = [];
    var lang = readLang();

    function pointsHere(node) {
      if (normalize(root + node.path) === here) return true;
      if (node.children && node.children.length) {
        for (var i = 0; i < node.children.length; i++) {
          if (pointsHere(node.children[i])) return true;
        }
      }
      return false;
    }

    var uid = 0;
    var linkNodes = [];
    var disclosureNodes = [];

    function renderList(nodes, depth) {
      var ul = document.createElement("ul");
      ul.className = "ednav__list" + (depth ? " ednav__list--nested" : "");
      nodes.forEach(function (node) {
        var li = document.createElement("li");
        li.className = "ednav__item";

        var a = document.createElement("a");
        a.className = "ednav__link";
        a.href = root + node.path;
        var textEl = a;
        if (depth === 0 && node.icon && ICONS[node.icon]) {
          a.className += " ednav__link--top";
          a.innerHTML = iconSvg(node.icon);
          textEl = document.createElement("span");
          textEl.className = "ednav__text";
          a.appendChild(textEl);
        } else if (depth === 0 && window.console) {
          console.warn("nav: top-level node without icon:", node.title);
        }
        textEl.textContent = labelFor(node.path, lang, node.uk) || node.title;
        a.setAttribute("data-nav-path", node.path);
        linkNodes.push({ el: textEl, link: a, top: depth === 0, path: node.path, title: node.title, uk: node.uk });

        var id = hashOf(a.href);
        if (id) {
          a.className += " ednav__link--section";
          if (normalize(a.href) === here) {
            a.className += " is-on-page";
            var target = document.getElementById(id);
            if (target) sectionLinks.push({ link: a, target: target });
          }
        } else if (normalize(a.href) === here) {
          a.className += " is-current";
          a.setAttribute("aria-current", "page");
        }

        if (!node.children || !node.children.length) {
          li.appendChild(a);
          ul.appendChild(li);
          return;
        }

        var row = document.createElement("div");
        row.className = "ednav__row";

        var children = renderList(node.children, depth + 1);
        uid += 1;
        children.id = "ednav-branch-" + uid;

        var button = document.createElement("button");
        button.type = "button";
        button.className = "ednav__disclosure";
        button.setAttribute("aria-controls", children.id);
        button.innerHTML =
          '<svg class="ednav__chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">' +
          '<path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" ' +
          'stroke-linecap="round" stroke-linejoin="round"/></svg>';

        var setOpen = function (open, persist) {
          var ui = getUi(lang);
          button.setAttribute("aria-expanded", open ? "true" : "false");
          button.setAttribute("aria-label", (open ? ui.collapse : ui.expand) + " " + (labelFor(node.path, lang, node.uk) || node.title));
          button.title = (open ? ui.collapse : ui.expand);
          if (open) children.removeAttribute("hidden");
          else children.setAttribute("hidden", "");
          if (persist) saveChoice(node.path, open);
        };

        setOpen(pointsHere(node) || readChoice(node.path) === true, false);

        button.addEventListener("click", function () {
          setOpen(button.getAttribute("aria-expanded") !== "true", true);
        });

        disclosureNodes.push({ button: button, node: node, setOpen: setOpen, children: children });

        row.appendChild(a);
        row.appendChild(button);
        li.appendChild(row);
        li.appendChild(children);
        ul.appendChild(li);
      });
      return ul;
    }

    var nav = document.createElement("nav");
    nav.className = "ednav";
    nav.setAttribute("aria-label", "Repository navigator");

    var head = document.createElement("div");
    head.className = "ednav__head";

    var headMain = document.createElement("div");
    headMain.className = "ednav__head-main";

    var label = document.createElement("span");
    label.className = "ednav__label";
    label.textContent = getUi(lang).repository;
    headMain.appendChild(label);

    var utilities = document.createElement("div");
    utilities.className = "ednav__utilities";

    var langBtn = document.createElement("button");
    langBtn.type = "button";
    langBtn.className = "ednav__util-btn";

    utilities.appendChild(langBtn);
    headMain.appendChild(utilities);

    var toggle = document.createElement("button");
    toggle.className = "ednav__toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "ednav-tree");

    var collapseBtn = document.createElement("button");
    collapseBtn.type = "button";
    collapseBtn.className = "ednav__collapse";
    collapseBtn.setAttribute("aria-controls", "ednav-tree");
    collapseBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>' +
      '<path class="ednav__collapse-arrow" d="m16 15-3-3 3-3"/></svg>';

    var collapsed = readCollapsed();
    function applyCollapsed() {
      nav.classList.toggle("is-collapsed", collapsed);
      document.documentElement.classList.toggle("ednav-collapsed", collapsed);
      var ui = getUi(lang);
      var t = collapsed ? ui.expandNav : ui.collapseNav;
      collapseBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
      collapseBtn.setAttribute("aria-label", t);
      collapseBtn.title = t;
      for (var i = 0; i < linkNodes.length; i++) {
        var n = linkNodes[i];
        if (!n.top) continue;
        if (collapsed) n.link.title = n.el.textContent;
        else n.link.removeAttribute("title");
      }
    }
    collapseBtn.addEventListener("click", function () {
      collapsed = !collapsed;
      saveCollapsed(collapsed);
      applyCollapsed();
    });

    head.appendChild(headMain);
    head.appendChild(collapseBtn);
    head.appendChild(toggle);
    nav.appendChild(head);

    var list = renderList(tree, 0);
    list.id = "ednav-tree";
    nav.appendChild(list);

    function refreshTexts() {
      var ui = getUi(lang);
      label.textContent = ui.repository;
      toggle.textContent = ui.menu;
      toggle.setAttribute("aria-label", nav.classList.contains("is-open") ? ui.closeMenu : ui.openMenu);

      langBtn.textContent = lang === "en" ? "UA" : "EN";
      langBtn.setAttribute("aria-label", lang === "en" ? ui.langToUk : ui.langToEn);
      langBtn.title = lang === "en" ? ui.langToUk : ui.langToEn;

      for (var i = 0; i < linkNodes.length; i++) {
        var item = linkNodes[i];
        item.el.textContent = labelFor(item.path, lang, item.uk) || item.title;
      }
      for (var j = 0; j < disclosureNodes.length; j++) {
        var d = disclosureNodes[j];
        var open = d.button.getAttribute("aria-expanded") === "true";
        d.setOpen(open, false);
      }
      applyCollapsed();
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      this.setAttribute("aria-expanded", String(open));
      var ui = getUi(lang);
      this.setAttribute("aria-label", open ? ui.closeMenu : ui.openMenu);
    });

    langBtn.addEventListener("click", function () {
      lang = lang === "en" ? "uk" : "en";
      saveLang(lang);
      if (window.__edI18n && typeof window.__edI18n.setLang === "function") {
        window.__edI18n.setLang(lang);
      } else {
        document.documentElement.setAttribute("lang", lang === "uk" ? "uk" : "en");
      }
      refreshTexts();
    });

    list.addEventListener("click", function (e) {
      saveScroll(nav);
      var a = e.target.closest && e.target.closest(".ednav__link--section");
      if (a && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", getUi(lang).openMenu);
      }
    });

    if (sectionLinks.length) {
      var active = null;
      var ticking = false;
      var update = function () {
        ticking = false;
        var offset = 120;
        var current = null;
        sectionLinks.forEach(function (s) {
          if (s.target.getBoundingClientRect().top - offset <= 0) current = s;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          current = sectionLinks[sectionLinks.length - 1];
        }
        // A page with no own nav link (e.g. research.html) still shows one highlighted item at the top.
        if (!current && !list.querySelector(".is-current")) current = sectionLinks[0];
        if (current === active) return;
        if (active) {
          active.link.classList.remove("is-active");
          active.link.removeAttribute("aria-current");
        }
        active = current;
        if (active) {
          active.link.classList.add("is-active");
          active.link.setAttribute("aria-current", "location");
        }
      };
      window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
      window.addEventListener("resize", update);
      window.addEventListener("hashchange", update);
      update();
    }

    var host = document.createElement("div");
    host.id = "ednav-host";
    var shadow = host.attachShadow({ mode: "open" });

    var critical = document.createElement("style");
    critical.textContent =
      ':host{all:initial;display:block;--ednav-width:312px;--ednav-mobile-height:46px;--ednav-bg:#f6f8f5;' +
      'color:#2a3029;font:400 13px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}' +
      '.ednav{position:fixed;inset:0 auto 0 0;width:var(--ednav-width);box-sizing:border-box;' +
      'overflow-y:auto;background:var(--ednav-bg);color:inherit;font:inherit;z-index:1000}' +
      '.ednav.is-collapsed{width:var(--ednav-rail,56px)}' +
      '@media (max-width:760px){.ednav,.ednav.is-collapsed{inset:0 0 auto 0;width:auto;height:var(--ednav-mobile-height)}}';
    shadow.appendChild(critical);

    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = root + "_nav/nav.css";
    shadow.appendChild(css);
    shadow.appendChild(nav);

    document.body.insertBefore(host, document.body.firstChild);
    document.documentElement.classList.add("has-ednav");

    refreshTexts();

    if (window.__edI18n && typeof window.__edI18n.apply === "function") {
      window.__edI18n.apply(lang);
    } else {
      document.documentElement.setAttribute("lang", lang === "uk" ? "uk" : "en");
    }

    var savedScroll = readScroll();
    function restoreScroll() {
      if (savedScroll > 0 && nav.scrollTop !== savedScroll) nav.scrollTop = savedScroll;
    }
    restoreScroll();
    css.addEventListener("load", restoreScroll);
    requestAnimationFrame(restoreScroll);

    window.addEventListener("pagehide", function () {
      saveScroll(nav);
    });

    document.addEventListener("ednav:langchange", function (e) {
      if (e && e.detail && (e.detail.lang === "en" || e.detail.lang === "uk")) {
        lang = e.detail.lang;
        refreshTexts();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
