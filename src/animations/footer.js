export function initFooter({ gsap, reduced }) {
  const footer = document.querySelector("[data-footer]");
  if (!footer) return;
  const wordmark = footer.querySelector("[data-footer-wordmark]");
  if (!wordmark) return;

  if (reduced) return;

  // Split the wordmark into letters for a staggered arrival
  const text = wordmark.textContent;
  wordmark.textContent = "";
  const chars = Array.from(text).map((char) => {
    const span = document.createElement("span");
    span.className = "char";
    span.textContent = char === " " ? "\u00A0" : char;
    wordmark.appendChild(span);
    return span;
  });

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(chars, {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      stagger: 0.035,
      ease: "power3.out",
      scrollTrigger: { trigger: footer, start: "top 82%" },
    });

    gsap.fromTo(
      wordmark,
      { xPercent: -6 },
      {
        xPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true },
      }
    );
  });
}
