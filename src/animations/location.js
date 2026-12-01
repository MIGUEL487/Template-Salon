export function initLocation({ gsap }) {
  const section = document.querySelector("[data-location]");
  if (!section) return;
  const rows = section.querySelectorAll(".location__list > div");

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(section.querySelectorAll(".h2, .eyebrow, .section-sub"), {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 70%" },
    });

    rows.forEach((row) => {
      gsap.fromTo(
        row,
        { scaleX: 0, transformOrigin: "left" },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power2.inOut",
          scrollTrigger: { trigger: row, start: "top 88%" },
        }
      );
    });
  });
}
