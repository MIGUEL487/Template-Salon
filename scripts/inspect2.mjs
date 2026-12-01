import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await p.waitForTimeout(800);
const info = await p.evaluate(() => {
  const m = document.querySelector("[data-mobile-menu]");
  const btn = document.querySelector(".btn--header");
  const sheets = [...document.styleSheets].map(s => {
    let rules = [];
    try { rules = [...s.cssRules].map(r => r.cssText.slice(0,80)); } catch(e) { rules = ["ERR"]; }
    return { href: s.href, count: rules.length, sample: rules.slice(0,5) };
  });
  return {
    inline: m.getAttribute("style"),
    btnInline: btn.getAttribute("style"),
    btnClass: btn.className,
    sheets,
  };
});
console.log(JSON.stringify(info, null, 2));
await b.close();
