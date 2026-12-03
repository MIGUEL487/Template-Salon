export function initButtons({ gsap, reduced }) {
  const buttons = Array.from(document.querySelectorAll(".btn"));

  buttons.forEach((btn) => {
    if (!btn.querySelector(".btn__label")) {
      const label = document.createElement("span");
      label.className = "btn__label";
      while (btn.firstChild) label.appendChild(btn.firstChild);
      btn.appendChild(label);
    }

    const setOrigin = (e) => {
      const r = btn.getBoundingClientRect();
      if (!r.width || !r.height) return;
      btn.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      btn.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };

    btn.addEventListener("pointerenter", setOrigin);
    btn.addEventListener("pointerdown", setOrigin);
  });

  if (reduced) return;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)");
  if (!fine.matches) return;

  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });

    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.24);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
    });

    btn.addEventListener("mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}
