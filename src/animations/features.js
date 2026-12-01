export function initFeatures({ gsap }) {
  const section = document.querySelector("[data-features]");
  if (!section) return;
  const items = section.querySelectorAll(".feature");
  const nums = section.querySelectorAll(".feature__num");
  const titles = section.querySelectorAll(".feature h3");
  const texts = section.querySelectorAll(".feature p");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(nums, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 75%" },
    });

    gsap.from(titles, {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 72%" },
    });

    gsap.from(texts, {
      y: 20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 70%" },
    });

    const lines = section.querySelectorAll(".feature__line");
    lines.forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.inOut",
          scrollTrigger: { trigger: line.parentElement, start: "top 85%" },
        }
      );
    });
  });
}
