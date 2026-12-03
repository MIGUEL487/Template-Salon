export function initHero({ gsap, ScrollTrigger, preloaderReady, reduced }) {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const img = hero.querySelector("[data-hero-img]");
  const overlay = hero.querySelector("[data-hero-overlay]");
  const eyebrow = hero.querySelector("[data-hero-eyebrow]");
  const content = hero.querySelector("[data-hero-content]");
  const titleLines = hero.querySelectorAll("[data-hero-title] .line > span");
  const text = hero.querySelector("[data-hero-text]");
  const actions = hero.querySelector("[data-hero-actions]");
  const cards = hero.querySelectorAll("[data-hero-card]");
  const caps = hero.querySelectorAll("[data-hero-card] figcaption");
  const bigword = hero.querySelector("[data-hero-bigword]");
  const progress = hero.querySelector("[data-hero-progress]");
  const ready = preloaderReady || Promise.resolve();

  // Reduced motion: keep the hero static and never pin it.
  if (reduced) {
    gsap.set([eyebrow, content, text, actions, titleLines], {
      opacity: 1,
      visibility: "visible",
      clearProps: "transform",
    });
    return;
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 769px)", () => {
    let alive = true;

    // Intro (no scrub) — waits for the preloader curtain
    const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    intro
      .from(eyebrow, { opacity: 0, y: 20, duration: 0.8 }, 0.1)
      .from(titleLines, { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.2)
      .from(text, { opacity: 0, y: 24, duration: 0.8 }, 0.7)
      .from(actions, { opacity: 0, y: 24, duration: 0.8 }, 0.85);

    ready.then(() => alive && intro.play(0));

    // Scrub timeline — 10 units, no overlap between text and cards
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

    // 0–3 — text leaves before anything crosses it
    tl.fromTo(
      img,
      { scale: 1.08 },
      { scale: 1, ease: "none", duration: 3, immediateRender: false },
      0
    )
      .to(titleLines[0], { xPercent: -14, ease: "none", duration: 3 }, 0)
      .to(titleLines[1], { xPercent: 14, ease: "none", duration: 3 }, 0)
      .to(content, { autoAlpha: 0, ease: "none", duration: 3 }, 0)
      .fromTo(
        overlay,
        { opacity: 0.8 },
        { opacity: 1, ease: "none", duration: 3, immediateRender: false },
        0
      );

    // 3–7 — cards cross from right to left at different speeds
    const multipliers = [1, 1.25, 1.5, 1.8];
    cards.forEach((card, i) => {
      const arch = (i - (cards.length - 1) / 2) ** 2 * 26 - 34;
      tl.fromTo(
        card,
        {
          x: () => window.innerWidth * 1.15 + i * window.innerWidth * 0.5,
          y: arch,
          rotate: -3,
          opacity: 1,
        },
        {
          x: () => -window.innerWidth * 1.15 * multipliers[i],
          rotate: 3,
          ease: "none",
          duration: 3.5,
        },
        3 + i * 0.22
      );
    });

    if (caps.length) {
      tl.fromTo(
        caps,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 1, stagger: 0.12, ease: "power2.out" },
        4
      );
    }

    // Giant outlined word crosses the opposite direction, behind the cards
    tl.fromTo(
      bigword,
      { x: "28vw", opacity: 0 },
      { x: "-62vw", opacity: 0.55, ease: "none", duration: 4 },
      3
    ).to(bigword, { opacity: 0, ease: "none", duration: 0.6 }, 7.4);

    // 8.5–10 — arch window closes the hero into ivory (clean pin release)
    tl.to(
      hero.querySelector(".hero__media"),
      {
        clipPath: "inset(14vh 25vw round 30vw 30vw 0 0)",
        ease: "power2.inOut",
        duration: 1.5,
      },
      8.5
    );

    // Progress line spans the full timeline
    tl.to(progress, { scaleX: 1, ease: "none", transformOrigin: "left", duration: 10 }, 0);

    // Expose the pin end so the header can start exactly after the hero
    if (typeof window !== "undefined") {
      window.__heroPinST = tl.scrollTrigger;
    }
    hero.__pinST = tl.scrollTrigger;

    return () => {
      alive = false;
      intro.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
      hero.__pinST = null;
      window.__heroPinST = null;
    };
  });

  mm.add("(max-width: 768px)", () => {
    let alive = true;

    const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    intro
      .from(eyebrow, { opacity: 0, y: 16, duration: 0.7 }, 0.1)
      .from(titleLines, { yPercent: 110, duration: 0.9, stagger: 0.1 }, 0.2)
      .from(text, { opacity: 0, y: 18, duration: 0.7 }, 0.65)
      .from(actions, { opacity: 0, y: 18, duration: 0.7 }, 0.8);

    ready.then(() => alive && intro.play(0));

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

    tl.fromTo(
      img,
      { scale: 1.08 },
      { scale: 1, ease: "none", duration: 3, immediateRender: false },
      0
    )
      .to(titleLines[0], { xPercent: -8, ease: "none", duration: 3 }, 0)
      .to(titleLines[1], { xPercent: 8, ease: "none", duration: 3 }, 0)
      .to(content, { autoAlpha: 0, ease: "none", duration: 3 }, 0);

    const mobileCards = [cards[0], cards[1]].filter(Boolean);
    mobileCards.forEach((card, i) => {
      tl.fromTo(
        card,
        { x: () => window.innerWidth * 1.05 + i * window.innerWidth * 0.35, y: i === 0 ? -16 : 16, rotate: -2, opacity: 1 },
        {
          x: () => -window.innerWidth * (1.15 + i * 0.15),
          rotate: 2,
          ease: "none",
          duration: 3.5,
        },
        3
      );
    });

    tl.fromTo(
      bigword,
      { x: "18vw", opacity: 0 },
      { x: "-52vw", opacity: 0.45, ease: "none", duration: 4 },
      3
    ).to(bigword, { opacity: 0, ease: "none", duration: 0.6 }, 7.4);

    // 8.5–10 — the same arch window closes the pinned hero on small screens
    tl.to(
      hero.querySelector(".hero__media"),
      {
        clipPath: "inset(18vh 12vw round 28vw 28vw 0 0)",
        ease: "power2.inOut",
        duration: 1.5,
      },
      8.5
    );

    tl.to(progress, { scaleX: 1, ease: "none", transformOrigin: "left", duration: 10 }, 0);

    hero.__pinST = tl.scrollTrigger;
    window.__heroPinST = tl.scrollTrigger;

    return () => {
      alive = false;
      intro.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
      hero.__pinST = null;
      window.__heroPinST = null;
    };
  });
}
