/* =========================================
   HERO — 8-BIT MODE
   Starts as the pixel avatar, then swaps with the photo every 2 seconds.
   Also brings in the selection + heading panel once (is-ready), and lets the
   panel drift slightly with the mouse.
========================================= */

(() => {
  const hero = document.querySelector(".hero");
  if (!hero?.querySelector(".id-card-avatar")) return;

  const INTERVAL = 2000; // time between swaps
  const FLICKER = 90;    // length of each flicker frame

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let pixel = false;
  let onScreen = true;
  let timers = [];

  const later = (callback, delay) => timers.push(setTimeout(callback, delay));
  const show = (value) => hero.classList.toggle("is-showing-pixel", value);

  function swap() {
    timers = [];
    pixel = !pixel;

    // Photo flickers: new look, old look, then settle on the new one
    hero.classList.add("is-glitching");
    show(pixel);
    later(() => show(!pixel), FLICKER);
    later(() => show(pixel), FLICKER * 2);
    later(() => hero.classList.remove("is-glitching"), FLICKER * 3);

    later(swap, INTERVAL);
  }

  // Open in 8-bit mode, then begin swapping
  function start() {
    pixel = true;
    show(true);
    later(swap, INTERVAL);
  }

  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    pixel = false;
    hero.classList.remove("is-showing-pixel", "is-glitching");
  }

  // Run only while the hero can be seen and motion is allowed
  function update() {
    const shouldRun = onScreen && !document.hidden && !reducedMotion.matches;

    if (!shouldRun) stop();
    else if (!timers.length) start();
  }

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(hero);

  document.addEventListener("visibilitychange", update);
  reducedMotion.addEventListener("change", update);
  update();

  /* ---------- Selection + panel: arrive once, then stay ---------- */

  setTimeout(() => hero.classList.add("is-ready"), 300);

  // -1 to 1 from the centre of the hero; the CSS transition smooths it
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reducedMotion.matches) return;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty("--px", ((e.clientX - box.left) / box.width * 2 - 1).toFixed(3));
    hero.style.setProperty("--py", ((e.clientY - box.top) / box.height * 2 - 1).toFixed(3));
  });
  hero.addEventListener("pointerleave", () => {
    hero.style.removeProperty("--px");
    hero.style.removeProperty("--py");
  });
})();
