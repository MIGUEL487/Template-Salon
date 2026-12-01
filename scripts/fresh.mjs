import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
await p.screenshot({ path: "test-results/fresh-hero.png" });
const cls = await p.evaluate(() => document.querySelector("[data-header]").className);
console.log("header class:", cls);
await b.close();
