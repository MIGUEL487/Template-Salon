export function initTestimonials({ gsap }) {
  const section = document.querySelector("[data-testimonials]");
  if (!section) return;
  const slides = section.querySelectorAll(".testimonial");
  const prev = section.querySelector("[data-testimonial-prev]");
  const next = section.querySelector("[data-testimonial-next]");
  const count = section.querySelector("[data-testimonial-count]");
  if (!slides.length) return;

  let index = 0;
  let animating = false;

  const pad = (n) => String(n).padStart(2, "0");

  const go = (dir) => {
    if (animating) return;
    const target = (index + dir + slides.length) % slides.length;
    if (target === index) return;
    animating = true;

    const current = slides[index];
    const incoming = slides[target];

    gsap.to(current, {
      xPercent: dir > 0 ? -12 : 12,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
      onComplete: () => {
        current.classList.remove("is-active");
        gsap.set(current, { clearProps: "xPercent,opacity" });
        incoming.classList.add("is-active");
        gsap.fromTo(
          incoming,
          { xPercent: dir > 0 ? 12 : -12, opacity: 0 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            onComplete: () => {
              animating = false;
            },
          }
        );
        index = target;
        if (count) count.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
      },
    });
  };

  prev && prev.addEventListener("click", () => go(-1));
  next && next.addEventListener("click", () => go(1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });

  // Swipe
  let startX = null;
  const stage = section.querySelector("[data-testimonials-stage]");
  if (stage) {
    stage.addEventListener("pointerdown", (e) => (startX = e.clientX));
    stage.addEventListener("pointerup", (e) => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      startX = null;
    });
  }

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(section.querySelectorAll(".testimonials__stars"), {
      opacity: 0,
      y: 16,
      duration: 0.7,
      scrollTrigger: { trigger: section, start: "top 75%" },
    });
  });
}
