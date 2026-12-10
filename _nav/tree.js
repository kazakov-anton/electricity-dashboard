/*
 * Repository page tree — the single source for the navigator.
 *
 * Rules (see CLAUDE.md → Navigator):
 * - List only pages that exist. A branch appears when its first page is added.
 * - `path` is relative to the repository root and points to an .html file.
 * - Nested pages (e.g. screen states) go in `children` and render indented.
 *
 * - Sections of a page use the page path plus an anchor ("dir/page.html#id").
 *   The navigator highlights the section that is in view on that page.
 *
 * Node shape: { title: "…", path: "dir/page.html", children: [ …nodes ] }
 */
window.NAV_TREE = [
  { title: "Electro Depo", path: "index.html" },
  { title: "Research", path: "research/index.html", children: [
    { title: "Synthesis (03–06)", path: "research/research.html", children: [
      { title: "Competitors", path: "research/research.html#competitors" },
      { title: "Benchmark", path: "research/research.html#benchmark" },
      { title: "Patterns", path: "research/research.html#patterns" },
      { title: "Conclusions", path: "research/research.html#conclusions" },
      { title: "Screens", path: "research/research.html#screens" }
    ] }
  ] }
];
