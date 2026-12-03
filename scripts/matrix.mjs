import { chromium } from "playwright";
const b = await chromium.launch();
const sizes = [
  [1920, 1080], [1366, 768], [1024, 768], [390, 844], [360, 800],
];
const out = [];
for (const [w, h] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  p.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  p.on("pageerror", e => errors.push("PAGEERROR " + e.message));
  await p.goto(process.env.VERIFY_URL || "http://localhost:5173/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1900);
  const heroTop = await p.evaluate(() => {
    const hero = document.querySelector("[data-hero]");
    return { pin: hero.__pinST ? Math.round(hero.__pinST.end) : null, heroH: hero.offsetHeight, innerH: innerHeight };
  });
  const start = heroTop.pin || heroTop.heroH;
  await p.evaluate(y => window.scrollTo(0, y), start + 220);
  await p.waitForTimeout(1300);
  const header = await p.evaluate(() => {
    const el = document.querySelector("[data-header]");
    const r = el.getBoundingClientRect();
    const nav = document.querySelector(".nav").getBoundingClientRect();
    return {
      top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width),
      innerWidth, navDelta: +(nav.left + nav.width / 2 - innerWidth / 2).toFixed(2),
      vis: getComputedStyle(el).visibility, op: +getComputedStyle(el).opacity,
    };
  });
  const hs = await p.evaluate(() => {
    const res = [];
    const total = document.documentElement.scrollHeight - innerHeight;
    for (const f of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
      window.scrollTo(0, Math.round(total * f));
      window.scrollTo(9999, window.scrollY);
      res.push({ f, x: window.scrollX, sw: document.documentElement.scrollWidth, iw: innerWidth });
      window.scrollTo(0, window.scrollY);
    }
    return res;
  });
  // mobile menu (header is visible after the hero)
  let menu = null;
  if (w <= 768) {
    await p.evaluate(y => window.scrollTo(0, y), start + 260);
    await p.waitForTimeout(900);
    await p.click("[data-menu-toggle]");
    await p.waitForTimeout(600);
    menu = await p.evaluate(() => {
      const m = document.querySelector("[data-mobile-menu]");
      const t = document.querySelector("[data-menu-toggle]");
      const first = m.querySelector("a");
      return { open: m.classList.contains("is-open"), aria: m.getAttribute("aria-hidden"), expanded: t.getAttribute("aria-expanded"), linkOpacity: +getComputedStyle(first).opacity, bodyOverflow: getComputedStyle(document.documentElement).overflow };
    });
    await p.click("[data-menu-toggle]");
    await p.waitForTimeout(500);
    menu.afterClose = await p.evaluate(() => ({
      open: document.querySelector("[data-mobile-menu]").classList.contains("is-open"),
      expanded: document.querySelector("[data-menu-toggle]").getAttribute("aria-expanded"),
    }));
  }
  out.push({ size: `${w}x${h}`, heroTop, header, horizontal: hs, menu, errors });
  await p.close();
}
console.log(JSON.stringify(out, null, 2));
await b.close();
