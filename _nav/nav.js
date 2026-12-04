/*
 * Repository navigator — renders window.NAV_TREE (from _nav/tree.js) as a
 * left sidebar. Tooling only, not part of the product UI.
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
      if (normalize(a.href) === here) {
        a.className += " is-current";
        a.setAttribute("aria-current", "page");
      }
      li.appendChild(a);

      if (node.children && node.children.length) {
        li.appendChild(renderList(node.children, depth + 1));
      }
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

  document.body.insertBefore(nav, document.body.firstChild);
  document.documentElement.classList.add("has-ednav");
})();
