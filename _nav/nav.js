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
 * - One fixed dark style on every page (the sidebar ignores the page theme).
 * - Any node with children is a collapsible branch: the row is the link
 *   (it navigates to node.path) plus a separate disclosure button that only
 *   expands/collapses. Works at any depth.
 * - The branch holding the current page (or a section of it) is expanded on
 *   load. The user's choice per branch is remembered in localStorage, wrapped
 *   in try/catch, and overridden by the current-page rule above.
 * - The current page and the section in view (scroll spy) share one highlight.
 * - The sidebar's own scroll position survives page navigation
 *   (sessionStorage, saved on pagehide/click, restored right after mounting).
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

  // Compare pages ignoring query, hash and a trailing index.html.
  function normalize(href) {
    var u = new URL(href, location.href);
    return (u.origin + u.pathname).replace(/index\.html$/, "");
  }

  function hashOf(href) {
    var h = new URL(href, location.href).hash;
    return h ? decodeURIComponent(h.slice(1)) : "";
  }

  // Remembered branch choices, keyed by node.path. Storage may be blocked.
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

  // Sidebar scroll position across page loads.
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

  function mount() {
    if (mounted || document.getElementById("ednav-host")) return;
    mounted = true;

    var tree = window.NAV_TREE || [];
    var root = (document.body && document.body.getAttribute("data-root")) || "./";
    if (root.charAt(root.length - 1) !== "/") root += "/";

    var here = normalize(location.href);
    var sectionLinks = []; // anchor links that point into the current page

    // True when the node itself or any descendant points at the current page.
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

    function renderList(nodes, depth) {
      var ul = document.createElement("ul");
      ul.className = "ednav__list" + (depth ? " ednav__list--nested" : "");
      nodes.forEach(function (node) {
        var li = document.createElement("li");
        li.className = "ednav__item";

        var a = document.createElement("a");
        a.className = "ednav__link";
        a.href = root + node.path;
        a.textContent = node.title;
        var id = hashOf(a.href);
        if (id) {
          // Section of a page: highlighted by scroll position, not by URL.
          a.className += " ednav__link--section";
          if (normalize(a.href) === here) {
            var target = document.getElementById(id); // page DOM, not the shadow root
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

        // Branch: the link navigates, the disclosure only toggles the children.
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
          button.setAttribute("aria-expanded", open ? "true" : "false");
          button.setAttribute("aria-label", (open ? "Collapse " : "Expand ") + node.title);
          if (open) children.removeAttribute("hidden");
          else children.setAttribute("hidden", "");
          if (persist) saveChoice(node.path, open);
        };

        // Current-page branches always open; otherwise the stored choice wins.
        setOpen(pointsHere(node) || readChoice(node.path) === true, false);

        button.addEventListener("click", function () {
          setOpen(button.getAttribute("aria-expanded") !== "true", true);
        });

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
    head.innerHTML =
      '<span class="ednav__label">Repository</span>' +
      '<button class="ednav__toggle" type="button" aria-expanded="false" aria-controls="ednav-tree">Menu</button>';
    nav.appendChild(head);

    var list = renderList(tree, 0);
    list.id = "ednav-tree";
    nav.appendChild(list);

    head.querySelector(".ednav__toggle").addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      this.setAttribute("aria-expanded", String(open));
    });

    // On mobile, close the menu after a jump to a section. Saving the
    // sidebar's own scroll here never moves it: this path does not re-render
    // or scroll the navigator.
    list.addEventListener("click", function (e) {
      saveScroll(nav);
      var a = e.target.closest && e.target.closest(".ednav__link--section");
      if (a && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        head.querySelector(".ednav__toggle").setAttribute("aria-expanded", "false");
      }
    });

    // Scroll spy: mark the section whose heading was passed last.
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
        // At the very bottom, the last section is the active one.
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          current = sectionLinks[sectionLinks.length - 1];
        }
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

    // Host + open shadow root: page styles cannot reach inside.
    var host = document.createElement("div");
    host.id = "ednav-host";
    var shadow = host.attachShadow({ mode: "open" });

    // Critical positioning only, so the nav cannot sit in page flow for a
    // frame while nav.css loads. Values mirror nav.css; that file supplies
    // the real palette and layout.
    var critical = document.createElement("style");
    critical.textContent =
      ':host{all:initial;display:block;--ednav-width:232px;--ednav-mobile-height:46px;--ednav-bg:#151714;' +
      'color:#c9cdc6;font:400 13px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}' +
      '.ednav{position:fixed;inset:0 auto 0 0;width:var(--ednav-width);box-sizing:border-box;' +
      'overflow-y:auto;background:var(--ednav-bg);color:inherit;font:inherit;z-index:1000}' +
      '@media (max-width:760px){.ednav{inset:0 0 auto 0;width:auto;height:var(--ednav-mobile-height)}}';
    shadow.appendChild(critical);

    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = root + "_nav/nav.css";
    shadow.appendChild(css);
    shadow.appendChild(nav);

    document.body.insertBefore(host, document.body.firstChild);
    document.documentElement.classList.add("has-ednav");

    // Restore the sidebar scroll position right after mounting. The shadow
    // stylesheet may not be applied yet, so retry when it loads (still before
    // the shadow tree paints) and once more on the next frame.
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
