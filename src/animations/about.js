export function initAbout({ gsap }) {
  const section = document.querySelector("[data-about]");
  if (!section) return;

  const titleLines = section.querySelectorAll("[data-about-title] .line > span");
  const paragraphs = section.querySelectorAll("[data-about-p]");
  const main = section.querySelector("[data-about-main]");
  const mainImg = main ? main.querySelector("img") : null;
  const secondary = section.querySelector("[data-about-secondary]");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(titleLines, {
      yPercent: 110,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 70%" },
    });

    gsap.from(paragraphs, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 65%" },
    });

    if (main) {
      gsap.fromTo(
        main,
        { clipPath: "inset(0 0 0 100%)" },
        {
          clipPath: "inset(0 0 0 0%)",
          duration: 1.3,
          ease: "power3.inOut",
          onComplete: () => gsap.set(main, { clearProps: "clipPath" }),
          scrollTrigger: { trigger: main, start: "top 80%" },
        }
      );
    }

    if (mainImg) {
      gsap.fromTo(
        mainImg,
        { scale: 1.15, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: main, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }

    if (secondary) {
      gsap.fromTo(
        secondary,
        { yPercent: 14 },
        {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        }
      );

      gsap.fromTo(
        secondary,
        { clipPath: "circle(0% at 50% 50%)" },
        {
          clipPath: "circle(75% at 50% 50%)",
          duration: 1.1,
          ease: "power3.inOut",
          onComplete: () => gsap.set(secondary, { clearProps: "clipPath" }),
          scrollTrigger: { trigger: secondary, start: "top 88%", once: true },
        }
      );
    }
  });
}
