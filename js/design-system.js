/* Design system case study: lets the tabs example switch between its options. */
document.querySelectorAll("[data-ds-toggle]").forEach((group) => {
  const options = [...group.querySelectorAll("button")];
  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
        item.setAttribute("aria-pressed", String(item === option));
      });
    });
  });
});
