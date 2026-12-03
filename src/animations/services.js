export function initServices({ gsap, ScrollTrigger }) {
  const section = document.querySelector("[data-services]");
  if (!section) return;
  const track = section.querySelector("[data-services-track]");
  const bar = section.querySelector("[data-services-bar]");
  const count = section.querySelector("[data-services-count]");
  const cards = section.querySelectorAll(".service-card");
  if (!track) return;

  const mm = gsap.matchMedia();

  mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
    const distance = () => track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
          if (count) {
            const total = cards.length;
            const idx = Math.min(total, Math.max(1, Math.round(self.progress * (total - 1)) + 1));
            count.textContent = `${String(idx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
          }
        },
      },
    });

    // Per-card reveal inside the horizontal scroll
    cards.forEach((card) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        scale: 0.94,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          containerAnimation: tween,
          start: "left 90%",
          end: "center center",
          scrub: true,
        },
      });

      const media = card.querySelector(".service-card__media");
      if (media) {
        gsap.fromTo(
          media,
          { clipPath: "inset(0 0 100% 0 round 999px 999px 28px 28px)" },
          {
            clipPath: "inset(0 0 0% 0 round 999px 999px 28px 28px)",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 92%",
              end: "center center",
              scrub: true,
            },
          }
        );
      }
    });

    return () => {
      tween.scrollTrigger && tween.scrollTrigger.kill();
      tween.kill();
      gsap.set(track, { clearProps: "x" });
    };
  });

  // Mobile: native snap carousel — no JS needed, just progress on scroll
  mm.add("(max-width: 768px)", () => {
    const host = section.querySelector(".services__cards");
    if (!host) return;
    const onScroll = () => {
      const max = host.scrollWidth - host.clientWidth;
      const p = max > 0 ? host.scrollLeft / max : 0;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };
    host.addEventListener("scroll", onScroll, { passive: true });
    return () => host.removeEventListener("scroll", onScroll);
  });
}
