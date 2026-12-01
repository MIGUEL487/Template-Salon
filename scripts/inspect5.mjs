import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await p.waitForTimeout(2500);
const info = await p.evaluate(() => {
  const btn = document.querySelector(".btn--header");
  const cs = getComputedStyle(btn);
  return {
    display: cs.display,
    color: cs.color,
    bg: cs.backgroundColor,
    padding: cs.padding,
    btnFg: cs.getPropertyValue("--btn-fg"),
    btnBg: cs.getPropertyValue("--btn-bg"),
    ivory: cs.getPropertyValue("--ivory"),
    fontSize: cs.fontSize,
    matchesBtn: btn.matches(".btn"),
  };
});
console.log(JSON.stringify(info, null, 2));
await b.close();
