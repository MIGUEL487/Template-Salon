export function initTestimonials({ gsap }) {
  const section = document.querySelector("[data-testimonials]");
  if (!section) return;
  const slides = Array.from(section.querySelectorAll(".testimonial"));
  const prev = section.querySelector("[data-testimonial-prev]");
  const next = section.querySelector("[data-testimonial-next]");
  const count = section.querySelector("[data-testimonial-count]");
  const progress = section.querySelector("[data-testimonial-progress]");
  const starsHost = section.querySelector(".testimonials__stars");
  if (!slides.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Split the stars so they can light up in stagger
  let stars = [];
  if (starsHost) {
    const chars = Array.from(starsHost.textContent.trim());
    starsHost.textContent = "";
    stars = chars.map((char) => {
      const span = document.createElement("span");
      span.className = "testimonials__star";
      span.textContent = char;
      starsHost.appendChild(span);
      return span;
    });
  }

  let index = 0;
  let animating = false;
  const pad = (n) => String(n).padStart(2, "0");

  const syncMeta = () => {
    if (count) count.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
    if (progress) {
      progress.style.transform = `scaleX(${(index + 1) / slides.length})`;
    }
  };

  const pulseStars = () => {
    if (!stars.length || reduced) return;
    gsap.fromTo(
      stars,
      { opacity: 0.25, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.06, ease: "back.out(2)", overwrite: "auto" }
    );
  };

  const go = (dir) => {
    if (animating) return;
    const target = (index + dir + slides.length) % slides.length;
    if (target === index) return;

    const current = slides[index];
    const incoming = slides[target];

    if (reduced) {
      current.classList.remove("is-active");
      incoming.classList.add("is-active");
      index = target;
      syncMeta();
      return;
    }

    animating = true;
    pulseStars();

    gsap.to(current, {
      xPercent: dir > 0 ? -12 : 12,
      y: dir > 0 ? -18 : 18,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
      onComplete: () => {
        current.classList.remove("is-active");
        gsap.set(current, { clearProps: "xPercent,y,opacity" });
        incoming.classList.add("is-active");
        gsap.fromTo(
          incoming,
          { xPercent: dir > 0 ? 12 : -12, y: dir > 0 ? 22 : -22, opacity: 0 },
          {
            xPercent: 0,
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            onComplete: () => {
              animating = false;
            },
          }
        );
        index = target;
        syncMeta();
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

  syncMeta();

  if (reduced) return;
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    if (stars.length) {
      gsap.from(stars, {
        opacity: 0,
        scale: 0.6,
        duration: 0.6,
        stagger: 0.07,
        ease: "back.out(2)",
        scrollTrigger: { trigger: section, start: "top 75%" },
      });
    }
  });
}
