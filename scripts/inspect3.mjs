import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage();
await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
const out = await p.evaluate(() => {
  const res = [];
  for (const s of document.styleSheets) {
    let rules; try { rules = [...s.cssRules]; } catch(e) { continue; }
    for (const r of rules) {
      if (r.selectorText && (r.selectorText === ".btn" || r.selectorText === ".mobile-menu")) {
        res.push(r.cssText);
      }
    }
  }
  return res;
});
console.log(out.join("\n---\n"));
await b.close();
