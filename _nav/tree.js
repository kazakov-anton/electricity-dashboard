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
 * - Optional `uk: "…"` is the Ukrainian label.
 * - Every top-level node needs `icon`: a key of ICONS in _nav/nav.js (Lucide).
 */
window.NAV_TREE = [
  { title: "Electro Depo", icon: "house", path: "index.html" },
  { title: "Research", icon: "search", path: "research/index.html", children: [
    { title: "Competitors", path: "research/research.html#competitors" },
    { title: "Benchmark", path: "research/research.html#benchmark" },
    { title: "Patterns", path: "research/research.html#patterns" },
    { title: "Conclusions", path: "research/research.html#conclusions" },
    { title: "Screens", path: "research/research.html#screens" },
    { title: "Resources", path: "research/research.html#resources" }
  ] },
  { title: "Personas", icon: "users", path: "personas.html", children: [
    { title: "Personas", path: "personas.html#personas" },
    { title: "Jobs", path: "personas.html#jobs" },
    { title: "JTBD matrix", path: "personas.html#matrix" },
    { title: "MVP core", path: "personas.html#mvp" }
  ] },
  { title: "Structure", icon: "network", path: "ia.html", children: [
    { title: "Sitemap / job map", path: "ia.html#structure" },
    { title: "User flows", path: "ia.html#flows" },
    { title: "Tracing matrix", path: "ia.html#matrix" },
    { title: "Wireframe scope", path: "ia.html#wireframes" }
  ] },
  { title: "Wireframes", icon: "layout", uk: "Вайрфрейми", path: "review.html", children: [
    { title: "Overview", uk: "Огляд", path: "review.html" },
    { title: "Home", uk: "Головна", path: "wireframes/home.html", children: [
      { title: "Base (reading due)", uk: "Базовий (час передати показник)", path: "wireframes/home.html" },
      { title: "Empty (no contract)", uk: "Порожній (немає договору)", path: "wireframes/home-empty.html" },
      { title: "Loading", uk: "Завантаження", path: "wireframes/home-loading.html" },
      { title: "Error", uk: "Помилка", path: "wireframes/home-error.html" },
      { title: "Plausibility warning", uk: "Попередження про правдоподібність", path: "wireframes/home-plausibility-warning.html" },
      { title: "Sending", uk: "Надсилання", path: "wireframes/home-sending.html" },
      { title: "Send failed / saved", uk: "Не надіслано / збережено", path: "wireframes/home-send-failed.html" },
      { title: "Result (success)", uk: "Результат (успіх)", path: "wireframes/home-success.html" },
      { title: "Sent (no answer yet)", uk: "Надіслано (ще без відповіді)", path: "wireframes/home-sent.html" },
      { title: "Confirmation ready", uk: "Підтвердження готове", path: "wireframes/home-confirmation-ready.html" },
      { title: "Nothing due", uk: "Нічого не потрібно", path: "wireframes/home-nothing-due.html" }
    ] },
    { title: "Readings", uk: "Показники", path: "wireframes/readings.html", children: [
      { title: "Reading history", uk: "Історія показників", path: "wireframes/readings.html", children: [
        { title: "Base (list)", uk: "Базовий (список)", path: "wireframes/readings.html" },
        { title: "Empty", uk: "Порожній", path: "wireframes/readings-empty.html" },
        { title: "Loading", uk: "Завантаження", path: "wireframes/readings-loading.html" },
        { title: "Error", uk: "Помилка", path: "wireframes/readings-error.html" }
      ] },
      { title: "Reading", uk: "Показник", path: "wireframes/reading.html", children: [
        { title: "Base (accepted)", uk: "Базовий (прийнято)", path: "wireframes/reading.html" },
        { title: "Saved", uk: "Збережено", path: "wireframes/reading-saved.html" },
        { title: "Sent to supplier", uk: "Надіслано постачальнику", path: "wireframes/reading-sent.html" },
        { title: "Rejected (reason)", uk: "Відхилено (з причиною)", path: "wireframes/reading-rejected.html" },
        { title: "Rejected (no reason)", uk: "Відхилено (без причини)", path: "wireframes/reading-rejected-no-reason.html" },
        { title: "Confirmation ready", uk: "Підтвердження готове", path: "wireframes/reading-confirmation-ready.html" },
        { title: "Marked as submitted", uk: "Позначено як передане", path: "wireframes/reading-marked-submitted.html" },
        { title: "Under check [?]", uk: "На перевірці [?]", path: "wireframes/reading-under-check.html" },
        { title: "Correcting", uk: "Виправлення", path: "wireframes/reading-correcting.html" },
        { title: "Proof / confirmation", uk: "Доказ / підтвердження", path: "wireframes/reading-proof.html" },
        { title: "Proof/PDF error", uk: "Помилка доказу / PDF", path: "wireframes/reading-proof-error.html" },
        { title: "Loading", uk: "Завантаження", path: "wireframes/reading-loading.html" },
        { title: "Error", uk: "Помилка", path: "wireframes/reading-error.html" }
      ] }
    ] },
    { title: "Money", uk: "Гроші", path: "wireframes/forecast.html", children: [
      { title: "Forecast", uk: "Прогноз", path: "wireframes/forecast.html", children: [
        { title: "Base (refund expected)", uk: "Базовий (очікується повернення)", path: "wireframes/forecast.html" },
        { title: "Back-payment expected", uk: "Очікується доплата", path: "wireframes/forecast-back-payment.html" },
        { title: "Not updated (under check)", uk: "Не оновлено (на перевірці)", path: "wireframes/forecast-not-updated.html" },
        { title: "Abschlag change sent", uk: "Зміну Abschlag надіслано", path: "wireframes/forecast-success.html" },
        { title: "Loading", uk: "Завантаження", path: "wireframes/forecast-loading.html" },
        { title: "Error", uk: "Помилка", path: "wireframes/forecast-error.html" }
      ] },
      { title: "Bill", uk: "Рахунок", path: "wireframes/bill.html", children: [
        { title: "Base (due)", uk: "Базовий (до сплати)", path: "wireframes/bill.html" },
        { title: "Covered by direct debit", uk: "Покривається прямим дебетом", path: "wireframes/bill-direct-debit.html" },
        { title: "Paid", uk: "Сплачено", path: "wireframes/bill-paid.html" },
        { title: "Overdue", uk: "Прострочено", path: "wireframes/bill-overdue.html" },
        { title: "Pay panel open", uk: "Панель оплати відкрита", path: "wireframes/bill-pay-panel.html" },
        { title: "Payment done (success)", uk: "Платіж виконано (успіх)", path: "wireframes/bill-success.html" },
        { title: "Payment failed", uk: "Платіж не вдався", path: "wireframes/bill-payment-failed.html" },
        { title: "Expected (not issued) [?]", uk: "Очікується (ще не виставлено) [?]", path: "wireframes/bill-expected.html" },
        { title: "Loading", uk: "Завантаження", path: "wireframes/bill-loading.html" },
        { title: "Error", uk: "Помилка", path: "wireframes/bill-error.html" }
      ] }
    ] },
    { title: "Contract", uk: "Договір", path: "wireframes/contract.html", children: [
      { title: "Contract and meter", uk: "Договір і лічильник", path: "wireframes/contract.html", children: [
        { title: "Base (view / active)", uk: "Базовий (перегляд / активний)", path: "wireframes/contract.html" },
        { title: "Empty (add first contract)", uk: "Порожній (додати перший договір)", path: "wireframes/contract-empty.html" },
        { title: "Edit", uk: "Редагування", path: "wireframes/contract-edit.html" },
        { title: "Record meter change", uk: "Записати заміну лічильника", path: "wireframes/contract-meter-change.html" },
        { title: "Not started yet", uk: "Ще не почався", path: "wireframes/contract-not-started.html" },
        { title: "Ended", uk: "Завершений", path: "wireframes/contract-ended.html" },
        { title: "Saved (success)", uk: "Збережено (успіх)", path: "wireframes/contract-success.html" },
        { title: "Validation error", uk: "Помилка перевірки", path: "wireframes/contract-validation-error.html" },
        { title: "Error", uk: "Помилка", path: "wireframes/contract-error.html" }
      ] }
    ] }
  ] }
];
