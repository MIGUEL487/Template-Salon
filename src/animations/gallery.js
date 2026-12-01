export function initGallery({ gsap }) {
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
    const items = section.querySelectorAll(".gallery__item");
    items.forEach((item) => {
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

  // Cursor label (desktop only)
  const cursor = document.querySelector(".gallery__cursor");
  if (!cursor) return;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)");
  if (!fine.matches) return;

  const move = (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  };

  section.addEventListener("mouseenter", () => {
    cursor.style.opacity = "1";
    window.addEventListener("mousemove", move);
  });
  section.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
    window.removeEventListener("mousemove", move);
  });
}
