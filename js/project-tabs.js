/* Case study / live prototype tabs for project pages. */
(() => {
  const tabs = [...document.querySelectorAll(".project-tabs [role='tab']")];
  if (!tabs.length) return;

  const frame = document.getElementById("prototype-frame");
  const stage = frame?.parentElement;
  const DESKTOP = { width: 1440, height: 900 };

  // Wide stages show the desktop design scaled to fit. Narrow stages let the
  // dashboard use its own tablet and mobile layouts at real size.
  function fitFrame() {
    if (!stage || !stage.clientWidth) return;
    const scaled = stage.clientWidth >= 900;
    const scale = scaled ? Math.min(stage.clientWidth / DESKTOP.width, 1) : 1;
    frame.style.width = scaled ? `${stage.clientWidth / scale}px` : "100%";
    frame.style.height = scaled ? `${DESKTOP.height}px` : "";
    frame.style.transform = scaled ? `scale(${scale})` : "";
    stage.style.height = scaled ? `${DESKTOP.height * scale}px` : "";
  }

  function selectTab(tab, { focus = false, updateUrl = true } = {}) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();

    const isPrototype = tab.id === "tab-prototype";
    if (isPrototype && frame) {
      if (!frame.src) frame.src = frame.dataset.src;
      fitFrame();
    }
    if (updateUrl) {
      history.replaceState(null, "", isPrototype ? "#panel-prototype" : window.location.pathname);
    }
    // Page height changed, so let scroll-based UI recalculate.
    window.dispatchEvent(new Event("scroll"));
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      selectTab(tabs[(index + step + tabs.length) % tabs.length], { focus: true });
    });
  });

  document.querySelectorAll("[data-open-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = document.getElementById(button.dataset.openTab);
      selectTab(tab, { focus: true });
      tab.scrollIntoView({ block: "center" });
    });
  });

  document.getElementById("prototype-restart")?.addEventListener("click", () => {
    frame.src = frame.dataset.src;
  });

  if (stage && "ResizeObserver" in window) new ResizeObserver(fitFrame).observe(stage);

  if (window.location.hash === "#panel-prototype") {
    selectTab(document.getElementById("tab-prototype"), { updateUrl: false });
  }
})();
