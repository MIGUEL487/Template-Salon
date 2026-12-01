export function initManifesto({ gsap }) {
  const section = document.querySelector("[data-manifesto]");
  if (!section) return;
  const lines = section.querySelectorAll("[data-manifesto-line]");
  const img = section.querySelector("[data-manifesto-img]");
  const textHost = section.querySelector("[data-manifesto-text]");
  if (!lines.length) return;

  // Split paragraphs into words for the reveal
  const words = [];
  if (textHost) {
    textHost.querySelectorAll("p").forEach((p) => {
      const parts = p.textContent.trim().split(/\s+/);
      p.textContent = "";
      parts.forEach((word, i) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.className = "manifesto__word";
        p.appendChild(span);
        if (i < parts.length - 1) p.appendChild(document.createTextNode(" "));
        words.push(span);
      });
    });
  }

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: isMobile ? "+=140%" : "+=180%",
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.fromTo(lines[0], { xPercent: -10 }, { xPercent: 0, ease: "power2.out" }, 0)
      .fromTo(lines[1], { xPercent: 10 }, { xPercent: 0, ease: "power2.out" }, 0.1)
      .fromTo(lines[2], { xPercent: -10 }, { xPercent: 0, ease: "power2.out" }, 0.2);

    if (img) tl.fromTo(img, { scale: 1.1 }, { scale: 1, ease: "none" }, 0);

    if (words.length) {
      tl.fromTo(
        words,
        { opacity: 0.15 },
        { opacity: 1, stagger: 0.02, ease: "none" },
        0.6
      );
    }

    return () => {
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  });
}
