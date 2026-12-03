import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", e => console.log("PAGEERROR", e.message));
await p.goto(process.env.VERIFY_URL || "http://localhost:5173/", { waitUntil: "networkidle" });
await p.waitForTimeout(2200);
for (const sel of [".about", ".services", ".features", ".gallery", ".manifesto", ".testimonials", ".booking", ".location", ".site-footer"]) {
  const y = await p.evaluate(s => { const el = document.querySelector(s); return el.getBoundingClientRect().top + window.scrollY; }, sel);
  await p.evaluate(v => window.scrollTo(0, v - 40), y);
  await p.waitForTimeout(900);
  await p.screenshot({ path: `test-results/verify/sec-${sel.replace(".", "")}.png` });
}
await b.close();
