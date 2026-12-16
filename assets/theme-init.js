(function () {
  var theme = "light";
  try {
    var stored = localStorage.getItem("ednav:theme");
    if (stored === "dark" || stored === "light") {
      theme = stored;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
  } catch (e) {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) theme = "dark";
    } catch (e2) {}
  }
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;

  var lang = "en";
  try {
    var storedLang = localStorage.getItem("ednav:lang");
    if (storedLang === "uk" || storedLang === "en") lang = storedLang;
  } catch (e3) {}
  document.documentElement.setAttribute("lang", lang === "uk" ? "uk" : "en");
})();
