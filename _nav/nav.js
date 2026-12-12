/*
 * Repository navigator — renders window.NAV_TREE (from _nav/tree.js) as a
 * left sidebar. Tooling only, not part of the product UI.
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
  var tree = window.NAV_TREE || [];
  var root = document.body.getAttribute("data-root") || "./";
  if (root.charAt(root.length - 1) !== "/") root += "/";

  // Compare pages ignoring query, hash and a trailing index.html.
  function normalize(href) {
    var u = new URL(href, location.href);
    return (u.origin + u.pathname).replace(/index\.html$/, "");
  }
  var here = normalize(location.href);
  var sectionLinks = []; // anchor links that point into the current page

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

  var branchSeq = 0;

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

      // Branch: the link navigates, the disclosure only toggles the children.
      var row = document.createElement("div");
      row.className = "ednav__row";

      var children = renderList(node.children, depth + 1);
      branchSeq += 1;
      children.id = "ednav-branch-" + branchSeq;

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

  // On mobile, close the menu after a jump to a section.
  list.addEventListener("click", function (e) {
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

  document.body.insertBefore(nav, document.body.firstChild);
  document.documentElement.classList.add("has-ednav");
})();
