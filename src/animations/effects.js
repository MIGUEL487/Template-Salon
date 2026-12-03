export function initEffects({ gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // ── Soft parallax ────────────────────────────────────────
    document.querySelectorAll("[data-parallax], [data-speed]").forEach((el) => {
      const raw = el.dataset.parallax || el.dataset.speed;
      const speed = parseFloat(raw);
      const factor = Number.isFinite(speed) ? (speed > 2 ? speed / 100 : speed) : 0.9;
      const amount = Math.min(9, Math.max(2, (1 - factor) * 70));
      gsap.fromTo(
        el,
        { yPercent: -amount, scale: 1.06 },
        {
          yPercent: amount,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    // ── Background colour transitions between sections ───────
    // Opacity-only overlays (compositor friendly) keep the palette intact.
    const transitions = [
      [".services", "#e7cfc7"],
      [".features", "#eaddd0"],
      [".gallery", "#e7cfc7"],
    ];

    transitions.forEach(([selector, to]) => {
      const section = document.querySelector(selector);
      if (!section) return;
      section.style.isolation = "isolate";
      const tone = document.createElement("div");
      tone.className = "tone";
      tone.setAttribute("aria-hidden", "true");
      tone.style.cssText = `position:absolute;inset:0;z-index:-1;background:${to};opacity:0;pointer-events:none;will-change:opacity;`;
      section.appendChild(tone);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      tl.to(tone, { opacity: 0.55, ease: "none", duration: 1 }).to(tone, {
        opacity: 0,
        ease: "none",
        duration: 1,
      });
    });

    // ── Decorative arcs draw on scroll ───────────────────────
    document.querySelectorAll("[data-arc]").forEach((path) => {
      const length = path.getTotalLength ? path.getTotalLength() : 0;
      if (!length) return;
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: path.closest("section") || path,
          start: "top 85%",
          end: "bottom 55%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });

    // ── Arch clip reveals for gallery items ──────────────────
    document.querySelectorAll('[data-reveal="arch"]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0 0 100% 0 round 45% 45% 0 0)" },
        {
          clipPath: "inset(0 0 0% 0 round 0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.inOut",
          onComplete: () => gsap.set(el, { clearProps: "clipPath" }),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        }
      );
    });
  });
}
