export function initMarquee({ gsap, lenis, reduced }) {
  const marquee = document.querySelector("[data-marquee]");
  const track = document.querySelector("[data-marquee-track]");
  if (!marquee || !track || reduced) return;

  const firstRun = track.firstElementChild;
  if (!firstRun) return;

  let runWidth = firstRun.offsetWidth || 1;
  let x = 0;
  let targetVel = 0;
  let vel = 0;

  const measure = () => {
    runWidth = firstRun.offsetWidth || 1;
  };

  lenis &&
    lenis.on &&
    lenis.on("scroll", (e) => {
      targetVel = e.velocity || 0;
    });

  gsap.ticker.add((time, deltaTime) => {
    const dt = Math.min(deltaTime, 50) / 1000;
    vel += (targetVel - vel) * 0.08;
    targetVel *= 0.92;

    const speed = 55 + Math.min(340, Math.abs(vel) * 9);
    x -= speed * dt;
    if (x <= -runWidth) x += runWidth;

    gsap.set(track, { x, skewX: gsap.utils.clamp(-3.5, 3.5, vel * 0.16) });
  });

  window.addEventListener("resize", measure);

  return () => {
    window.removeEventListener("resize", measure);
  };
}
