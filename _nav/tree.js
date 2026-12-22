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
    { title: "Competitors", path: "research/research.html#competitors" },
    { title: "Benchmark", path: "research/research.html#benchmark" },
    { title: "Patterns", path: "research/research.html#patterns" },
    { title: "Conclusions", path: "research/research.html#conclusions" },
    { title: "Screens", path: "research/research.html#screens" },
    { title: "Resources", path: "research/research.html#resources" }
  ] },
  { title: "Personas", path: "personas.html", children: [
    { title: "Personas", path: "personas.html#personas" },
    { title: "Jobs", path: "personas.html#jobs" },
    { title: "JTBD matrix", path: "personas.html#matrix" },
    { title: "MVP core", path: "personas.html#mvp" }
  ] },
  { title: "Structure", path: "ia.html", children: [
    { title: "Sitemap / job map", path: "ia.html#structure" },
    { title: "User flows", path: "ia.html#flows" },
    { title: "Tracing matrix", path: "ia.html#matrix" },
    { title: "Wireframes", path: "ia.html#wireframes" }
  ] },
  { title: "Wireframes review", path: "review.html" },
  { title: "Screens", path: "wireframes/home.html", children: [
    { title: "Overview", path: "wireframes/home.html", children: [
      { title: "Home — main", path: "wireframes/home.html", children: [
        { title: "Base (reading due)", path: "wireframes/home.html" },
        { title: "Empty (no contract)", path: "wireframes/home-empty.html" },
        { title: "Loading", path: "wireframes/home-loading.html" },
        { title: "Error", path: "wireframes/home-error.html" },
        { title: "Plausibility warning", path: "wireframes/home-plausibility-warning.html" },
        { title: "Sending", path: "wireframes/home-sending.html" },
        { title: "Send failed / saved", path: "wireframes/home-send-failed.html" },
        { title: "Result (success)", path: "wireframes/home-success.html" },
        { title: "Sent (no answer yet)", path: "wireframes/home-sent.html" },
        { title: "Confirmation ready", path: "wireframes/home-confirmation-ready.html" },
        { title: "Nothing due", path: "wireframes/home-nothing-due.html" }
      ] }
    ] },
    { title: "Readings", path: "wireframes/readings.html", children: [
      { title: "Reading history", path: "wireframes/readings.html", children: [
        { title: "Base (list)", path: "wireframes/readings.html" },
        { title: "Empty", path: "wireframes/readings-empty.html" },
        { title: "Loading", path: "wireframes/readings-loading.html" },
        { title: "Error", path: "wireframes/readings-error.html" }
      ] },
      { title: "Reading", path: "wireframes/reading.html", children: [
        { title: "Base (accepted)", path: "wireframes/reading.html" },
        { title: "Saved", path: "wireframes/reading-saved.html" },
        { title: "Sent to supplier", path: "wireframes/reading-sent.html" },
        { title: "Rejected (reason)", path: "wireframes/reading-rejected.html" },
        { title: "Rejected (no reason)", path: "wireframes/reading-rejected-no-reason.html" },
        { title: "Confirmation ready", path: "wireframes/reading-confirmation-ready.html" },
        { title: "Marked as submitted", path: "wireframes/reading-marked-submitted.html" },
        { title: "Under check [?]", path: "wireframes/reading-under-check.html" },
        { title: "Correcting", path: "wireframes/reading-correcting.html" },
        { title: "Proof / confirmation", path: "wireframes/reading-proof.html" },
        { title: "Proof/PDF error", path: "wireframes/reading-proof-error.html" },
        { title: "Loading", path: "wireframes/reading-loading.html" },
        { title: "Error", path: "wireframes/reading-error.html" }
      ] }
    ] },
    { title: "Money", path: "wireframes/forecast.html", children: [
      { title: "Forecast", path: "wireframes/forecast.html", children: [
        { title: "Base (refund expected)", path: "wireframes/forecast.html" },
        { title: "Back-payment expected", path: "wireframes/forecast-back-payment.html" },
        { title: "Not updated (under check)", path: "wireframes/forecast-not-updated.html" },
        { title: "Abschlag change sent", path: "wireframes/forecast-success.html" },
        { title: "Loading", path: "wireframes/forecast-loading.html" },
        { title: "Error", path: "wireframes/forecast-error.html" }
      ] },
      { title: "Bill", path: "wireframes/bill.html", children: [
        { title: "Base (due)", path: "wireframes/bill.html" },
        { title: "Covered by direct debit", path: "wireframes/bill-direct-debit.html" },
        { title: "Paid", path: "wireframes/bill-paid.html" },
        { title: "Overdue", path: "wireframes/bill-overdue.html" },
        { title: "Pay panel open", path: "wireframes/bill-pay-panel.html" },
        { title: "Payment done (success)", path: "wireframes/bill-success.html" },
        { title: "Payment failed", path: "wireframes/bill-payment-failed.html" },
        { title: "Expected (not issued) [?]", path: "wireframes/bill-expected.html" },
        { title: "Loading", path: "wireframes/bill-loading.html" },
        { title: "Error", path: "wireframes/bill-error.html" }
      ] }
    ] },
    { title: "Contract", path: "wireframes/contract.html", children: [
      { title: "Contract and meter", path: "wireframes/contract.html", children: [
        { title: "Base (view / active)", path: "wireframes/contract.html" },
        { title: "Empty (add first contract)", path: "wireframes/contract-empty.html" },
        { title: "Edit", path: "wireframes/contract-edit.html" },
        { title: "Record meter change", path: "wireframes/contract-meter-change.html" },
        { title: "Not started yet", path: "wireframes/contract-not-started.html" },
        { title: "Ended", path: "wireframes/contract-ended.html" },
        { title: "Saved (success)", path: "wireframes/contract-success.html" },
        { title: "Validation error", path: "wireframes/contract-validation-error.html" },
        { title: "Error", path: "wireframes/contract-error.html" }
      ] }
    ] }
  ] }
];
