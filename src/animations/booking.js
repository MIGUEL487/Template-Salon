export function initBooking({ gsap }) {
  const section = document.querySelector("[data-booking-section]");
  if (!section) return;
  const aux = section.querySelector("[data-booking-aux]");
  const media = section.querySelector(".booking__media");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(
      section.querySelectorAll(".eyebrow, .booking__content > p:not(.booking__aux)"),
      {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 65%" },
      }
    );

    if (media) {
      gsap.fromTo(
        media,
        { clipPath: "circle(0% at 50% 50%)" },
        {
          clipPath: "circle(120% at 50% 50%)",
          duration: 1.4,
          ease: "power3.inOut",
          onComplete: () => gsap.set(media, { clearProps: "clipPath" }),
          scrollTrigger: { trigger: section, start: "top 72%", once: true },
        }
      );
    }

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
}
