/* Dark / light theme. Loaded in <head> without defer, so a saved dark theme
   applies before the first paint. The switch lives in components/nav.html. */
(() => {
  const root = document.documentElement;
  let current = "light"; // the chosen theme; the page may still be fading towards it

  function savedTheme() {
    try { return localStorage.getItem("theme"); } catch { return null; }
  }

  function syncButtons() {
    const dark = root.dataset.theme === "dark";
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      button.setAttribute("aria-checked", String(dark));
    });
  }

  function applyTheme(theme) {
    current = theme === "dark" ? "dark" : "light";
    root.dataset.theme = current;
    syncButtons();
  }

  applyTheme(savedTheme());

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".theme-toggle")) return;
    const theme = current === "dark" ? "light" : "dark";
    current = theme;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cross-fade the page where the browser supports it, otherwise switch at once
    if (document.startViewTransition && !still) {
      document.startViewTransition(() => applyTheme(current))
        .ready.catch(() => {}); // a second quick click cuts the first fade short
    } else applyTheme(theme);
    try { localStorage.setItem("theme", theme); } catch { /* storage blocked: lasts for this page only */ }
  });

  // Pages restored by the back button may hold the previous theme
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) applyTheme(savedTheme());
  });

  // script.js calls this once the nav has been included
  window.syncThemeButtons = syncButtons;
})();
