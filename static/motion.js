// The motion script (what each attribute does, and the CSS: styles/input.css).
// It marks what has scrolled into view (data-shown), once each. With it off,
// or when it fails, every page is whole.
(() => {
  try {
    const arrive = new IntersectionObserver((entries) => {
      for (const e of entries) {
        // an eighth of it on screen (half of a wipe), or that much of the screen when it is taller.
        // Measured from its box: a wipe's own clip would otherwise count as out of view.
        const box = e.boundingClientRect;
        const seen = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
        const need = e.target.hasAttribute("data-wipe") ? 0.5 : 0.12;
        if (!e.isIntersecting || seen < need * Math.min(box.height, innerHeight)) continue;
        e.target.setAttribute("data-shown", "");
        arrive.unobserve(e.target);
      }
    }, { threshold: Array.from({ length: 51 }, (_, i) => i / 100) });
    document.querySelectorAll("[data-reveal], [data-rise], [data-wipe]").forEach((el) => arrive.observe(el));
  } catch {
    delete document.documentElement.dataset.js;
  }
})();
