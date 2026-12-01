import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "test-results";
mkdirSync(OUT, { recursive: true });

const URL = "http://localhost:5173/";

async function runViewport(browser, name, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  const warnings = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
    if (msg.type() === "warning") warnings.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push("PAGEERROR: " + err.message));

  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  const info = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyHeight: document.body.scrollHeight,
    hasH1: document.querySelectorAll("h1").length,
    title: document.title,
  }));

  const total = info.bodyHeight;
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const y = Math.round((total - height) * (i / steps));
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(350);
  }
  await page.screenshot({ path: `${OUT}/${name}-end.png`, fullPage: false });

  // Back to top and capture hero at several progress points
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const heroPin = await page.evaluate(() => {
    const hero = document.querySelector("[data-hero]");
    return hero ? hero.offsetHeight : 0;
  });
  for (const p of [0, 0.25, 0.5, 0.75, 1]) {
    const y = Math.round(heroPin * 3 * p);
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/${name}-hero-${Math.round(p * 100)}.png` });
  }

  await page.close();
  return { name, info, errors, warnings };
}

async function runReduced(browser) {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    reducedMotion: "reduce",
  });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const visible = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const style = getComputedStyle(h1);
    return { opacity: style.opacity, text: h1.textContent.trim().slice(0, 40) };
  });
  await page.screenshot({ path: `${OUT}/reduced-motion.png` });
  await page.close();
  return visible;
}

const browser = await chromium.launch();
const results = [];
results.push(await runViewport(browser, "desktop-1920", 1920, 1080));
results.push(await runViewport(browser, "tablet-1024", 1024, 768));
results.push(await runViewport(browser, "mobile-390", 390, 844));
results.push(await runViewport(browser, "mobile-360", 360, 800));
const reduced = await runReduced(browser);
await browser.close();

console.log(JSON.stringify({ results, reduced }, null, 2));
