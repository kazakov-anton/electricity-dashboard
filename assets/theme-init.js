(function () {
  // Dark theme only.
  document.documentElement.setAttribute("data-theme", "dark");
  document.documentElement.style.colorScheme = "dark";

  var lang = "en";
  try {
    var storedLang = localStorage.getItem("ednav:lang");
    if (storedLang === "uk" || storedLang === "en") lang = storedLang;
  } catch (e) {}
  document.documentElement.setAttribute("lang", lang === "uk" ? "uk" : "en");
})();
