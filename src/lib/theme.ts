export const STORAGE_KEY = "ak-portfolio-theme";
export const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("${STORAGE_KEY}");
    if (saved !== "light") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`;
