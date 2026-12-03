import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.VERIFY_URL || "http://localhost:4173/";
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const SECTIONS = [
  [".hero", "hero"],
  [".services", "services"],
  [".about", "about"],
  [".features", "features"],
  [".gallery", "gallery"],
  [".manifesto", "manifesto"],
  [".testimonials", "testimonials"],
  [".booking", "booking"],
  [".location", "location"],
  [".site-footer", "footer"],
];

const browser = await chromium.launch();
const report = {};

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  const failures = [];
  const consoleErrors = [];
  page.on("response", (r) => {
    const u = r.url();
    if (u.includes("/images/") && r.status() >= 400) failures.push({ url: u, status: r.status() });
  });
  page.on("requestfailed", (r) => {
    if (r.url().includes("/images/")) failures.push({ url: r.url(), status: "failed" });
  });
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  page.on("pageerror", (e) => consoleErrors.push("PAGEERROR " + e.message));

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);

  // Document offsets measured from the top, before any pin transform is applied.
  const offsets = await page.evaluate((sections) => {
    const out = {};
    for (const [sel, name] of sections) {
      const el = document.querySelector(sel);
      out[name] = el ? Math.round(el.getBoundingClientRect().top + scrollY) : null;
    }
    return out;
  }, SECTIONS);

  await page.screenshot({ path: `test-results/images/${vp.name}-01-hero.png` });

  // Scroll the whole page so every lazy image is requested.
  const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let i = 1; i <= 26; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round((total * i) / 26));
    await page.waitForTimeout(220);
  }
  await page.waitForTimeout(1000);
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), null, { timeout: 15000 }).catch(() => {});

  const images = await page.evaluate(() =>
    Array.from(document.images).map((img) => {
      const r = img.getBoundingClientRect();
      const cs = getComputedStyle(img);
      return {
        src: img.getAttribute("src"),
        currentSrc: img.currentSrc,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        complete: img.complete,
        visible: cs.display !== "none" && r.width > 0 && r.height > 0,
        loading: img.getAttribute("loading") || "eager",
        fetchpriority: img.getAttribute("fetchpriority"),
        ratio: img.naturalHeight ? +(img.naturalWidth / img.naturalHeight).toFixed(3) : null,
      };
    })
  );

  const broken = images.filter((i) => i.visible && !i.naturalWidth);
  const hidden = images.filter((i) => !i.visible).map((i) => i.src);
  const hero = await page.evaluate(() => {
    const img = document.querySelector("[data-hero-img]");
    return { currentSrc: img.currentSrc, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight };
  });

  // One screenshot per section, always measured from the top.
  let index = 2;
  for (const [sel, name] of SECTIONS) {
    const y = offsets[name];
    if (y == null) continue;
    await page.evaluate((v) => window.scrollTo(0, v), Math.max(0, y - 40));
    await page.waitForTimeout(950);
    await page.screenshot({ path: `test-results/images/${vp.name}-${String(index++).padStart(2, "0")}-${name}.png` });
  }

  const overflow = await page.evaluate(() => {
    const out = [];
    const total = document.documentElement.scrollHeight - innerHeight;
    for (const f of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
      window.scrollTo(0, Math.round(total * f));
      out.push({ f, x: window.scrollX, sw: document.documentElement.scrollWidth, iw: innerWidth });
    }
    return out;
  });

  report[vp.name] = {
    images: images.length,
    broken,
    hidden,
    failures,
    consoleErrors,
    hero,
    overflow: overflow.filter((o) => o.x !== 0 || o.sw > o.iw),
    list: images.map((i) => `${i.src?.split("/").pop()} ${i.naturalWidth}x${i.naturalHeight} ${i.loading}${i.fetchpriority ? " " + i.fetchpriority : ""}${i.visible ? "" : " (hidden)"}`),
  };
  await ctx.close();
}

fs.mkdirSync("test-results/images", { recursive: true });
fs.writeFileSync("test-results/images/report.json", JSON.stringify(report, null, 2));
for (const [name, r] of Object.entries(report)) {
  console.log(
    `${name}: ${r.images} imgs | broken ${r.broken.length} | 404 ${r.failures.length} | console ${r.consoleErrors.length} | overflow ${r.overflow.length} | hero ${r.hero.naturalWidth}x${r.hero.naturalHeight} ${r.hero.currentSrc.split("/").pop()}`
  );
}
await browser.close();
