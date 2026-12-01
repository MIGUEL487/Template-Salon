export function initHero({ gsap, ScrollTrigger }) {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const img = hero.querySelector("[data-hero-img]");
  const overlay = hero.querySelector("[data-hero-overlay]");
  const eyebrow = hero.querySelector("[data-hero-eyebrow]");
  const titleLines = hero.querySelectorAll("[data-hero-title] .line > span");
  const text = hero.querySelector("[data-hero-text]");
  const actions = hero.querySelector("[data-hero-actions]");
  const rail = hero.querySelector("[data-hero-rail]");
  const cards = hero.querySelectorAll("[data-hero-card]");
  const bigword = hero.querySelector("[data-hero-bigword]");
  const progress = hero.querySelector("[data-hero-progress]");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set([eyebrow, text, actions, titleLines], { opacity: 1, clearProps: "transform" });
    return () => {};
  });

  mm.add("(min-width: 769px)", () => {
    // Intro (load, no scrub)
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(eyebrow, { opacity: 0, y: 20, duration: 0.8 }, 0.2)
      .from(titleLines, { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.3)
      .from(text, { opacity: 0, y: 24, duration: 0.8 }, 0.8)
      .from(actions, { opacity: 0, y: 24, duration: 0.8 }, 0.95)
      .from(img, { scale: 1.18, duration: 1.6, ease: "power2.out" }, 0);

    // Scrub timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(titleLines[0], { xPercent: -8, ease: "none", duration: 3 }, 0)
      .to(titleLines[1], { xPercent: 8, ease: "none", duration: 3 }, 0)
      .to(img, { scale: 1, ease: "none", duration: 3 }, 0)
      .to([text, actions], { y: -40, opacity: 0, ease: "none", duration: 2.5 }, 0)
      .to(hero.querySelector("[data-hero-title]"), { opacity: 0, ease: "none", duration: 5.5 }, 3);

    // Cards enter from the right with different speeds
    const multipliers = [1, 1.25, 1.5, 1.8];
    cards.forEach((card, i) => {
      tl.fromTo(
        card,
        { x: () => window.innerWidth * 0.9 * multipliers[i], rotate: -3, opacity: 0 },
        { x: () => -window.innerWidth * 1.6, rotate: 3, opacity: 1, ease: "none", duration: 4 },
        2
      );
    });

    // Giant word crosses opposite direction
    tl.fromTo(bigword, { x: "30vw" }, { x: "-60vw", ease: "none", duration: 2.5 }, 6)
      .to(bigword, { opacity: 0, ease: "none", duration: 1 }, 7.5);

    // Arch window + ivory transition
    tl.to(
      hero.querySelector(".hero__media"),
      {
        clipPath: "inset(8vh 12vw round 40vw 40vw 0 0)",
        ease: "power2.inOut",
        duration: 1.5,
      },
      8.5
    );

    // Progress line (spans the whole timeline)
    tl.to(progress, { scaleX: 1, ease: "none", transformOrigin: "left", duration: 10 }, 0);

    return () => {
      intro.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  });

  mm.add("(max-width: 768px)", () => {
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(eyebrow, { opacity: 0, y: 16, duration: 0.7 }, 0.15)
      .from(titleLines, { yPercent: 110, duration: 0.9, stagger: 0.1 }, 0.25)
      .from(text, { opacity: 0, y: 18, duration: 0.7 }, 0.7)
      .from(actions, { opacity: 0, y: 18, duration: 0.7 }, 0.85);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(titleLines[0], { xPercent: -5, ease: "none", duration: 3 }, 0)
      .to(titleLines[1], { xPercent: 5, ease: "none", duration: 3 }, 0)
      .to([text, actions], { y: -30, opacity: 0, ease: "none", duration: 2.5 }, 0)
      .to(hero.querySelector("[data-hero-title]"), { opacity: 0.15, ease: "none", duration: 3 }, 3);

    const mobileCards = [cards[0], cards[1]].filter(Boolean);
    mobileCards.forEach((card, i) => {
      tl.fromTo(
        card,
        { x: () => window.innerWidth * (0.8 + i * 0.3), rotate: -2, opacity: 0 },
        { x: () => -window.innerWidth * 1.4, rotate: 2, opacity: 1, ease: "none", duration: 4 },
        1.6
      );
    });

    tl.fromTo(bigword, { x: "20vw" }, { x: "-50vw", ease: "none", duration: 2.5 }, 4);

    return () => {
      intro.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  });
}
