/* =========================================
   MOTION PAGE — reel button, contact link, category filters, scroll reveal
========================================= */

(() => {
  /* "Watch the reel" opens the featured video in the player */
  const featured = document.querySelector("[data-reel]");
  document.querySelector("[data-watch-reel]")
    ?.addEventListener("click", () => featured?.click());

  /* This page has its own form, so the menu's Contact link stays here
     instead of going to the home page */
  document.addEventListener("click", (event) => {
    if (!event.target.closest('.navbar a[href$="#contact"]')) return;
    event.preventDefault();
    window.location.hash = "contact";
  });

  /* ---------- Filters ---------- */

  const grid = document.querySelector(".mp-grid");
  const items = [...document.querySelectorAll(".mp-item")];
  const filters = [...document.querySelectorAll(".mp-filter")];
  const count = document.querySelector("[data-count]");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let shown = 0;

      items.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.hidden = !match;
        if (!match) return;
        shown++;
        item.classList.add("is-visible");
      });

      grid.classList.toggle("is-filtered", filter !== "all");
      count.textContent = shown;
      filters.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    });
  });

  /* ---------- Scroll reveal ---------- */

  const targets = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });

  targets.forEach((target) => {
    target.classList.add("mp-reveal");
    observer.observe(target);
  });
})();
