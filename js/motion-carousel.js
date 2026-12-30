/* =========================================
   MOTION CAROUSEL (homepage)
   Cards sit on the inside of a cylinder: the centre one is smallest and
   the outer ones turn toward the viewer. Loops in both directions.
   Drifts slowly on its own; arrows, drag / swipe and arrow keys move it.
   Previews and the full player come from js/motion.js.

   Every frame is positioned from `position` here (no CSS transition), so a
   card that wraps to the other end jumps there while hidden instead of
   sliding across the other cards.
========================================= */

(() => {
  const root = document.querySelector(".motion-carousel");
  if (!root) return;

  const stage = root.querySelector(".motion-stage");
  const slides = [...root.querySelectorAll(".motion-slide")];

  // The arc needs at least 6 cards to loop without gaps, so repeat a short
  // list. Must run before js/motion.js, which attaches the previews + player.
  const MIN_SLIDES = 6;
  const originals = [...slides];
  while (originals.length && slides.length < MIN_SLIDES) {
    originals.forEach((slide) => {
      const copy = slide.cloneNode(true);
      copy.querySelector(".motion-card").tabIndex = -1; // one tab stop per video
      stage.append(copy);
      slides.push(copy);
    });
  }

  const current = root.querySelector(".motion-current");
  const title = root.querySelector("[data-carousel-title]");
  const subtitle = root.querySelector("[data-carousel-subtitle]");
  const total = slides.length;
  const GAP = 16;           // px between neighbouring cards
  const DEPTH = 2.4;        // cylinder radius, in card widths
  const FADE_ANGLE = 56;    // degrees; cards start fading out here...
  const MAX_ANGLE = 66;     // ...and are hidden here (wrap happens beyond)
  const SPEED = 0.12;       // auto-scroll, in cards per second
  const RESUME_DELAY = 2500; // ms of rest after the visitor moves it

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let position = 0;         // which slide is at the centre (fractional)
  let target = null;        // where an arrow / drag release is easing to
  let holdUntil = 0;        // auto-scroll waits until this time
  let activeIndex = -1;
  let radius = 0;
  let step = 0;             // angle between cards, radians
  let spacing = 0;          // drag distance that equals one card
  let drag = null;
  let suppressClick = false;
  let hovering = false;     // mouse is over a card
  let onScreen = false;
  let lastTime = 0;

  const wrap = (n) => ((n % total) + total) % total;
  const offsetOf = (i) => wrap(i - position + total / 2) - total / 2;

  function measure() {
    const width = slides[0].offsetWidth;
    radius = width * DEPTH;
    step = 2 * Math.atan((width + GAP) / (2 * radius));
    spacing = width + GAP;
    stage.style.perspective = `${radius}px`;
    render();
  }

  function render() {
    slides.forEach((slide, i) => {
      // Shortest way round the loop, so the range is centred on 0
      const angle = offsetOf(i) * step;
      const degrees = Math.abs(angle) * (180 / Math.PI);
      const x = radius * Math.sin(angle);
      const z = radius * (1 - Math.cos(angle));
      slide.style.transform =
        `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad)`;
      slide.style.opacity =
        Math.min(1, Math.max(0, (MAX_ANGLE - degrees) / (MAX_ANGLE - FADE_ANGLE)));
      const visibility = degrees >= MAX_ANGLE ? "hidden" : "visible";
      if (slide.style.visibility !== visibility) {
        slide.style.visibility = visibility;
        // Lets motion.js pause the preview of a card nobody can see
        slide.querySelector(".motion-card").dispatchEvent(new CustomEvent("motion:visibility"));
      }
    });

    const index = wrap(Math.round(position));
    if (index === activeIndex) return;
    activeIndex = index;
    const active = slides[index].querySelector(".motion-card");
    title.textContent = active.dataset.title;
    subtitle.textContent = `[${active.dataset.kind}]`;
  }

  // A move asked for by the visitor: ease there, then rest before drifting on
  function goTo(next) {
    current.setAttribute("aria-live", "polite");
    target = next;
    if (reduceMotion.matches) {
      position = next;
      target = null;
      render();
    }
    holdUntil = performance.now() + RESUME_DELAY;
  }

  const stepBy = (n) => goTo(Math.round(target ?? position) + n);

  function isPaused() {
    return (
      reduceMotion.matches ||
      hovering ||
      drag !== null ||
      root.querySelector(":focus-visible") !== null ||
      document.querySelector(".motion-modal.is-open") !== null
    );
  }

  function frame(time) {
    const seconds = Math.min((time - lastTime) / 1000, 0.05); // no jump after a background tab
    lastTime = time;

    if (onScreen && !drag) {
      if (target !== null) {
        position += (target - position) * (1 - Math.exp(-9 * seconds));
        if (Math.abs(target - position) < 0.001) {
          position = target;
          target = null;
        }
        render();
      } else if (time > holdUntil && !isPaused()) {
        current.setAttribute("aria-live", "off"); // don't announce every auto step
        position += SPEED * seconds;
        render();
      }
    }

    requestAnimationFrame(frame);
  }

  root.querySelector("[data-carousel-prev]").addEventListener("click", () => stepBy(-1));
  root.querySelector("[data-carousel-next]").addEventListener("click", () => stepBy(1));

  root.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    stepBy(e.key === "ArrowRight" ? 1 : -1);
    if (stage.contains(document.activeElement)) {
      slides[wrap(target ?? position)].querySelector(".motion-card").focus({ preventScroll: true });
    }
  });

  slides.forEach((slide, i) => {
    // Hold still under the mouse so the preview can be watched
    slide.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") hovering = true;
    });
    slide.addEventListener("pointerleave", () => { hovering = false; });

    // Tabbing to a card brings it to the centre
    slide.addEventListener("focusin", (e) => {
      if (e.target.matches(":focus-visible")) goTo(Math.round(position + offsetOf(i)));
    });
  });

  /* ---------- Drag / swipe ---------- */

  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    suppressClick = false;
    drag = { x: e.clientX, start: position, moved: false };
  });

  stage.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      drag.moved = true;
      target = null;
      stage.setPointerCapture(e.pointerId);
      root.classList.add("is-dragging");
    }
    position = drag.start - dx / spacing;
    render();
  });

  function endDrag() {
    if (!drag) return;
    if (drag.moved) {
      suppressClick = true;
      root.classList.remove("is-dragging");
      goTo(Math.round(position));
    }
    drag = null;
  }

  // On window, so a press released outside the stage can't leave it stuck
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  // A drag must not also open the player
  stage.addEventListener("click", (e) => {
    if (!suppressClick) return;
    suppressClick = false;
    e.stopPropagation();
  }, true);

  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; }).observe(stage);
  new ResizeObserver(measure).observe(stage);
  measure();
  requestAnimationFrame(frame);
})();
