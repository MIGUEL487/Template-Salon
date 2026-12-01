import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
for (const wait of [0, 500, 2000]) {
  await p.waitForTimeout(wait);
  const info = await p.evaluate(() => {
    const els = [...document.querySelectorAll(".mobile-menu")];
    return els.map(m => ({ cls: m.className, op: getComputedStyle(m).opacity, vis: getComputedStyle(m).visibility, rect: m.getBoundingClientRect().toJSON(), inline: m.getAttribute("style") }));
  });
  console.log(wait, JSON.stringify(info));
}
await b.close();
