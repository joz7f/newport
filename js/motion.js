/* =========================================
   MOTION GRAPHICS — autoplaying previews + lightbox player
   Cards: <button class="motion-card" data-video-id="YOUTUBE_ID">
   Optional: data-title, and data-preview="name" to autoplay a short silent
   loop of assets/videos/name-preview.mp4 (or name-preview-lite.mp4 on slow
   connections). Without it, or until it can play, the thumbnail shows.
   Works on motion.html and the homepage carousel.
========================================= */

(() => {
  const cards = document.querySelectorAll(".motion-card[data-video-id]");
  if (!cards.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STALL_LIMIT = 4000; // ms to wait for the full clip before using the lite one

  const embedUrl = (id, params) =>
    `https://www.youtube-nocookie.com/embed/${id}?${new URLSearchParams(params)}`;

  /* ---------- Autoplaying previews ---------- */

  // Not every browser reports the connection; those start with the full clip
  // and drop to the lite one if it stalls.
  const connection = navigator.connection;
  let useLite = Boolean(connection && (
    connection.saveData ||
    /2g|3g/.test(connection.effectiveType || "") ||
    connection.downlink < 1.5
  ));

  function setupPreview(card) {
    const slide = card.closest(".motion-slide"); // carousel only
    const video = document.createElement("video");
    let onScreen = false;
    let stopped = false; // the full player is open
    let stallTimer;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.disablePictureInPicture = true;
    video.tabIndex = -1;
    card.querySelector(".motion-preview").append(video);

    const load = () => {
      video.src = `/assets/videos/${card.dataset.preview}-preview${useLite ? "-lite" : ""}.mp4`;
    };

    function update() {
      clearTimeout(stallTimer);
      if (!onScreen || stopped || slide?.style.visibility === "hidden") {
        video.pause();
        return;
      }
      if (!video.src) load();
      video.play().catch(() => {}); // blocked (e.g. low power mode): thumbnail stays
      if (!useLite && !card.classList.contains("is-previewing")) {
        stallTimer = setTimeout(() => {
          useLite = true;
          load();
          update();
        }, STALL_LIMIT);
      }
    }

    // Fade in only once frames are really moving
    video.addEventListener("playing", () => {
      clearTimeout(stallTimer);
      card.classList.add("is-previewing");
    });

    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    }, { threshold: 0.1 }).observe(card);

    card.addEventListener("motion:visibility", update); // from motion-carousel.js
    card.addEventListener("motion:stop", () => { stopped = true; update(); });
    card.addEventListener("motion:resume", () => { stopped = false; update(); });
  }

  if (!reduceMotion) {
    cards.forEach((card) => { if (card.dataset.preview) setupPreview(card); });
  }

  /* ---------- Lightbox player ---------- */

  const modal = document.createElement("div");
  modal.className = "motion-modal";
  modal.dataset.theme = "light"; // dark backdrop in both themes
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Video player");
  modal.innerHTML = `
    <div class="motion-modal-inner">
      <div class="motion-modal-bar">
        <h2 class="motion-modal-title"></h2>
        <div class="motion-modal-actions">
          <a class="motion-modal-link" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
          <button type="button" class="motion-modal-close">Close</button>
        </div>
      </div>
      <div class="motion-modal-frame"></div>
    </div>`;
  document.body.append(modal);

  const frame = modal.querySelector(".motion-modal-frame");
  const titleEl = modal.querySelector(".motion-modal-title");
  const linkEl = modal.querySelector(".motion-modal-link");
  const closeBtn = modal.querySelector(".motion-modal-close");
  let lastTrigger = null;

  function openModal(card) {
    const id = card.dataset.videoId;
    lastTrigger = card;
    titleEl.textContent = card.dataset.title || "";
    linkEl.href = `https://www.youtube.com/watch?v=${id}`;

    // Pause the previews while the full video plays
    cards.forEach((other) => other.dispatchEvent(new CustomEvent("motion:stop")));

    const iframe = document.createElement("iframe");
    iframe.title = card.dataset.title || "Motion graphics video";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.src = embedUrl(id, { autoplay: 1, rel: 0, modestbranding: 1 });
    frame.replaceChildren(iframe);

    modal.classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    frame.replaceChildren(); // unloading the iframe stops playback
    document.documentElement.style.overflow = "";
    lastTrigger?.focus({ preventScroll: true });
    cards.forEach((card) => card.dispatchEvent(new CustomEvent("motion:resume")));
  }

  cards.forEach((card) => card.addEventListener("click", () => openModal(card)));
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
})();
