import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

mkdirSync("test-results/sections", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

const targets = [
  ["services", "[data-services]"],
  ["about", "[data-about]"],
  ["features", "[data-features]"],
  ["gallery", "[data-gallery]"],
  ["manifesto", "[data-manifesto]"],
  ["testimonials", "[data-testimonials]"],
  ["booking", "[data-booking-section]"],
  ["location", "[data-location]"],
];

for (const [name, sel] of targets) {
  const el = page.locator(sel).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `test-results/sections/${name}.png` });
}

// services mid-scroll
const svc = page.locator("[data-services]").first();
const box = await svc.boundingBox();
await page.evaluate((y) => window.scrollTo(0, y), box.y + 900);
await page.waitForTimeout(800);
await page.screenshot({ path: "test-results/sections/services-mid.png" });

await browser.close();
console.log("done");
