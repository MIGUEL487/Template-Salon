export function initCursor({ gsap, lenis, reduced }) {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!fine.matches || reduced) return;

  document.documentElement.classList.add("has-custom-cursor");

  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = '<span class="cursor__bg"></span><span class="cursor__label"></span>';
  document.body.appendChild(cursor);
  cursor.dataset.state = "idle";

  const bg = cursor.querySelector(".cursor__bg");
  const label = cursor.querySelector(".cursor__label");

  gsap.set(cursor, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
  gsap.set(bg, { scale: 0, opacity: 0 });
  gsap.set(label, { autoAlpha: 0, y: 6 });

  const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });

  let lastX = 0;
  let lastY = 0;
  let hasPos = false;
  let visible = true;
  let state = "idle";

  const setState = (next) => {
    if (next === state) return;
    state = next;
    cursor.dataset.state = next;

    if (next === "view") {
      label.textContent = "View";
      gsap.to(bg, {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: "expo.out",
        overwrite: "auto",
      });
      gsap.to(label, {
        autoAlpha: 1,
        y: 0,
        duration: 0.35,
        delay: 0.08,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else if (next === "drag") {
      label.textContent = "Drag";
      gsap.to(bg, {
        scale: 0.8,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(label, {
        autoAlpha: 1,
        y: 0,
        duration: 0.3,
        delay: 0.05,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else if (next === "dot") {
      gsap.to(bg, {
        scale: 0.11,
        opacity: 1,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(label, { autoAlpha: 0, y: 0, duration: 0.18, overwrite: "auto" });
    } else {
      gsap.to(bg, { scale: 0, opacity: 0, duration: 0.3, ease: "power3.in", overwrite: "auto" });
      gsap.to(label, { autoAlpha: 0, y: 6, duration: 0.2, overwrite: "auto" });
    }
  };

  let ticking = false;
  const resolve = () => {
    if (!hasPos || !visible) return;
    const hit = document.elementFromPoint(lastX, lastY);
    if (!hit) {
      setState("idle");
      return;
    }
    if (hit.closest('[data-cursor="view"]')) setState("view");
    else if (hit.closest('[data-cursor="drag"]')) setState("drag");
    else if (hit.closest("a, button, [role='button']")) setState("dot");
    else setState("idle");
  };

  const schedule = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      resolve();
    });
  };

  const show = () => {
    visible = true;
    gsap.to(cursor, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
  };
  const hide = () => {
    visible = false;
    gsap.to(cursor, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
  };

  // Position follows the real mouse; state is re-evaluated on scroll too.
  window.addEventListener(
    "pointermove",
    (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!hasPos) {
        hasPos = true;
        gsap.set(cursor, { x: lastX, y: lastY, autoAlpha: 1 });
        if (!visible) visible = true;
        schedule();
      } else {
        xTo(lastX);
        yTo(lastY);
        if (!visible) show();
        schedule();
      }
    },
    { passive: true }
  );

  // Requirement: pointerenter/pointerleave (not mouseover) per photo.
  document.querySelectorAll('[data-cursor="view"], [data-cursor="drag"]').forEach((el) => {
    el.addEventListener("pointerenter", schedule);
    el.addEventListener("pointerleave", schedule);
  });

  // Lenis moves content under a still mouse — re-check hover state.
  lenis && lenis.on && lenis.on("scroll", schedule);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);

  document.addEventListener("pointerleave", hide);
  document.addEventListener("pointerenter", show);
  window.addEventListener("blur", hide);
  window.addEventListener("focus", () => {
    if (hasPos) show();
  });

  return () => {
    cursor.remove();
    document.documentElement.classList.remove("has-custom-cursor");
  };
}
