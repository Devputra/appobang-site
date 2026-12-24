/* appobang: shared page script. Footer year, the one scroll reveal, and a helper for scroll stories.
   Nothing is hidden unless motion is allowed and IntersectionObserver exists, so the page reads with scripting off. */
(() => {
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
  window.appobangStill = still;
  if (still) return;
  document.documentElement.classList.add("motion");

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* Lines drawn on reveal: any svg with [data-draw] gets its stroke lengths measured once. */
  document.querySelectorAll("[data-draw] path, [data-draw] rect, [data-draw] circle, [data-draw] line, [data-draw] polyline").forEach((p) => {
    if (typeof p.getTotalLength !== "function") return;
    const len = Math.ceil(p.getTotalLength());
    p.style.setProperty("--len", String(len));
  });
})();
