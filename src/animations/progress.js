export function initProgress({ gsap, ScrollTrigger, reduced }) {
  const el = document.createElement("div");
  el.className = "scroll-progress";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = "<i></i>";
  document.body.appendChild(el);
  const bar = el.firstElementChild;

  if (reduced) {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return;
  }

  gsap.to(bar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
      invalidateOnRefresh: true,
    },
  });
}
