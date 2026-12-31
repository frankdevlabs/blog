/* The small things that every page does on a click. Astro puts this script in the page itself. */
document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  /* The button in the header that switches between light and dark. */
  if (target.closest("[data-color-mode-toggle]")) {
    const colorMode = window.__colorMode;
    colorMode.set(colorMode.get() === "dark" ? "light" : "dark");
    return;
  }

  /* A post on another website: tell Personal Analytics, if its script is loaded. */
  const post = target.closest<HTMLAnchorElement>("a[data-external-post]");
  const { trackEvent } = window;
  if (post && trackEvent) {
    trackEvent("external_link_click", {
      destination_url: post.dataset.externalPost,
      article_title: post.textContent,
      utm_tagged: true,
    });
    return;
  }

  /* "Toon alle" below a topic on the homepage. */
  const button = target.closest<HTMLButtonElement>("[data-show-all]");
  const list = button && document.getElementById(button.getAttribute("aria-controls") || "");
  if (!button || !list) return;
  const isOpen = button.getAttribute("aria-expanded") !== "true";
  const limit = Number(button.dataset.limit);
  Array.from(list.children).forEach((item, index) => {
    (item as HTMLElement).hidden = !isOpen && index >= limit;
  });
  button.setAttribute("aria-expanded", String(isOpen));
  button.textContent = isOpen ? "Toon minder" : `Toon alle ${button.dataset.showAll}`;
});
