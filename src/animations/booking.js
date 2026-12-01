export function initBooking({ gsap }) {
  const section = document.querySelector("[data-booking-section]");
  if (!section) return;
  const btn = section.querySelector(".btn--magnetic");
  const aux = section.querySelector("[data-booking-aux]");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(section.querySelectorAll(".h2, .eyebrow"), {
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 65%" },
    });

    if (aux) {
      gsap.to(aux, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 40%" },
      });
    }
  });

  // Magnetic button (desktop only)
  const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)");
  if (btn && fine.matches) {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });

    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const relX = e.clientX - (r.left + r.width / 2);
      const relY = e.clientY - (r.top + r.height / 2);
      xTo(relX * 0.28);
      yTo(relY * 0.34);
      btn.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      btn.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    });

    btn.addEventListener("mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  }
}
