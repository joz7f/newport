/* Silent videos that respect the visitor's connection and settings.

   Films:  <div class="project-film" data-film="scanx-film"> with a <video> and a button
           -1080 for large sharp screens, -720 for the rest, -lite on slow connections
   Cards:  <video data-card-video="scanx-card" data-poster="...">
           the full loop, or -lite on slow connections
           wide cards also have data-card-video-mobile and data-poster-mobile (square, 600px and below)

   Slow connection:       the light version plays, and nothing loads until it is nearly on screen
   Data saver or 2G:      no video is downloaded; the still image shows, and films play on request
   Reduced motion:        the same: still image, films play on request */
(() => {
  const connection = navigator.connection; // not in every browser; those fall back on stalling
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const minimal = Boolean(connection && (connection.saveData || /2g/.test(connection.effectiveType || "")));
  // Browsers often guess the speed too low, and the normal versions need under 1 Mbps,
  // so only a clearly slow connection starts light. A stall catches the rest.
  let useLite = minimal || Boolean(connection && (connection.effectiveType === "3g" || connection.downlink < 0.7));

  const AUTOPLAY = !reduceMotion && !minimal;
  const STALL_LIMIT = 4000; // ms of waiting before dropping to the light version
  const NEAR = useLite ? "300px 0px" : "1000px 0px";

  const source = (name) => `/assets/videos/${name}.mp4`;

  /* Loads a video once, and swaps to the light version if it stalls */
  function prepare(video, fullName, liteName) {
    let isLite = false;
    let stallTimer;

    function load() {
      if (video.src) return;
      isLite = useLite;
      video.preload = "auto";
      video.src = source(isLite ? liteName : fullName());
    }

    function goLite() {
      if (isLite || video.paused) return;
      useLite = isLite = true; // later videos start light too
      const time = video.currentTime;
      video.src = source(liteName);
      video.currentTime = time;
      video.play().catch(() => {});
    }

    const clear = () => clearTimeout(stallTimer);
    video.addEventListener("waiting", () => { clear(); stallTimer = setTimeout(goLite, STALL_LIMIT); });
    video.addEventListener("playing", clear);
    video.addEventListener("pause", clear);
    return load;
  }

  function whenNear(element, run) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      run();
    }, { rootMargin: NEAR });
    observer.observe(element);
  }

  /* ---------- Project cards ---------- */

  // Also called by script.js, for cards inside sections that are included later
  window.initCardVideos = () => document.querySelectorAll("video[data-card-video]:not([data-ready])").forEach((video) => {
    video.dataset.ready = "";
    const small = video.dataset.cardVideoMobile && window.matchMedia("(max-width: 600px)").matches;
    const name = small ? video.dataset.cardVideoMobile : video.dataset.cardVideo;
    const poster = small ? video.dataset.posterMobile : video.dataset.poster;
    const load = prepare(video, () => name, `${name}-lite`);

    whenNear(video, () => {
      video.poster = poster;
      if (AUTOPLAY) load();
    });
    if (!AUTOPLAY) return;

    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        load();
        video.play().catch(() => {}); // blocked: the poster stays
      } else video.pause();
    }, { threshold: 0.2 }).observe(video);
  });
  window.initCardVideos();

  /* ---------- Case study film ---------- */

  const film = document.querySelector(".project-film");
  if (!film) return;

  const video = film.querySelector("video");
  const button = film.querySelector(".project-film__toggle");
  const name = film.dataset.film;
  const load = prepare(
    video,
    () => `${name}-${video.clientWidth * window.devicePixelRatio > 1300 ? 1080 : 720}`,
    `${name}-lite`
  );
  let wanted = AUTOPLAY;
  let onScreen = false;

  function update() {
    if (wanted && onScreen) {
      load();
      video.play().catch(() => {}); // blocked: the poster and play button stay
    } else video.pause();
  }

  function sync() {
    film.classList.toggle("is-playing", !video.paused);
    button.setAttribute("aria-label", video.paused ? "Play video" : "Pause video");
  }

  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);

  button.addEventListener("click", () => {
    wanted = video.paused;
    onScreen = true;
    update();
  });

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }, { threshold: 0.25 }).observe(film);
})();
