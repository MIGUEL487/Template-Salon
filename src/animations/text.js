export function initTextEffects({ gsap, SplitText, ScrollTrigger, reduced }) {
  if (reduced || !SplitText) return;

  const run = () => {
    const targets = Array.from(document.querySelectorAll(".h2")).filter(
      (el) => !el.querySelector(".line")
    );
    const splits = [];

    targets.forEach((el) => {
      let split;
      try {
        split = new SplitText(el, {
          type: "lines",
          linesClass: "split-line",
          mask: "lines",
        });
      } catch (err) {
        return;
      }
      splits.push(split);
      gsap.from(split.lines, {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    if (splits.length) ScrollTrigger.refresh();
  };

  document.fonts.ready.then(run);
}
