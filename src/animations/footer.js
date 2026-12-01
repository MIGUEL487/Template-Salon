export function initFooter({ gsap }) {
  const footer = document.querySelector("[data-footer]");
  if (!footer) return;
  const wordmark = footer.querySelector("[data-footer-wordmark]");
  if (!wordmark) return;

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      wordmark,
      { xPercent: -8 },
      {
        xPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true },
      }
    );
  });
}
