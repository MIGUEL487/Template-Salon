export function initPreloader({ gsap, reduced, lenis }) {
  const el = document.querySelector("[data-preloader]");

  // The shell lives in index.html so the very first paint is covered. It is
  // already gone when the visit is a repeat or reduced motion is requested.
  if (!el || reduced) {
    el && el.remove();
    return Promise.resolve();
  }

  let seen = false;
  try {
    seen = sessionStorage.getItem("salon-preloader") === "1";
  } catch (err) {
    seen = false;
  }
  if (seen) {
    el.remove();
    return Promise.resolve();
  }

  const mark = el.querySelector("[data-preloader-mark]");
  lenis && lenis.stop && lenis.stop();

  return new Promise((resolve) => {
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(failsafe);
      try {
        sessionStorage.setItem("salon-preloader", "1");
      } catch (err) {
        /* private mode — keep going */
      }
      el.remove();
      tl.kill();
      lenis && lenis.start && lenis.start();
      resolve();
    };

    const tl = gsap.timeline({ onComplete: finish });

    tl.fromTo(
      mark,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.4, ease: "expo.out" },
      0
    )
      .to(mark, { yPercent: -110, opacity: 0, duration: 0.3, ease: "power2.in" }, 0.52)
      // Arch-shaped curtain rising to reveal the hero
      .fromTo(
        el,
        { clipPath: "inset(0% 0% 0% 0% round 0% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 100% 0% round 0% 0% 60vw 60vw)",
          duration: 0.5,
          ease: "expo.inOut",
          immediateRender: false,
        },
        0.56
      );

    // Hard ceiling (1.4s budget): a stalled frame must never trap the hero.
    const failsafe = setTimeout(() => {
      if (!done) tl.progress(1);
    }, 1200);
  });
}
