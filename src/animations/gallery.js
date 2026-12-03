export function initGallery({ gsap, lenis, reduced }) {
  const section = document.querySelector("[data-gallery]");
  if (!section) return;
  const rowA = section.querySelector("[data-gallery-row-a]");
  const rowB = section.querySelector("[data-gallery-row-b]");
  if (!rowA || !rowB) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const shift = () => rowA.scrollWidth * 0.2;

    gsap.fromTo(
      rowA,
      { x: 0 },
      {
        x: () => -shift(),
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
      }
    );

    gsap.fromTo(
      rowB,
      { x: () => -shift() },
      {
        x: 0,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
      }
    );

    // Slight scale as items pass the viewport center
    section.querySelectorAll(".gallery__item").forEach((item) => {
      gsap.fromTo(
        item,
        { scale: 1 },
        {
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    });
  });

  // Skew follows the scroll velocity and eases back to zero
  if (!reduced && lenis && lenis.on) {
    let target = 0;
    let current = 0;

    lenis.on("scroll", (e) => {
      target = gsap.utils.clamp(-3, 3, (e.velocity || 0) * 0.14);
    });

    gsap.ticker.add(() => {
      target *= 0.92;
      current += (target - current) * 0.1;
      gsap.set([rowA, rowB], { skewY: current });
    });
  }
}
