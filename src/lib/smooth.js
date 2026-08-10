import Lenis from "lenis";

let lenis = null;

// Buttery Apple-style inertia scrolling. Skipped for reduced-motion
// users and in headless browsers (so automated checks use native scroll).
export function initSmoothScroll() {
  if (typeof window === "undefined") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || window.navigator.webdriver) return;

  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // ease in-page anchors through Lenis (skip the a11y skip-link)
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id || id === "main") return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: -76, duration: 1.4 });
  });

  return lenis;
}

export function destroySmoothScroll() {
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}
