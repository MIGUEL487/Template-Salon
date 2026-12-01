import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await p.waitForTimeout(800);
const info = await p.evaluate(() => {
  const m = document.querySelector("[data-mobile-menu]");
  const cs = getComputedStyle(m);
  const btn = document.querySelector(".btn--header");
  const bcs = btn ? getComputedStyle(btn) : null;
  return {
    menuClass: m.className,
    opacity: cs.opacity,
    visibility: cs.visibility,
    display: cs.display,
    zIndex: cs.zIndex,
    btnBg: bcs && bcs.backgroundColor,
    btnColor: bcs && bcs.color,
    btnPadding: bcs && bcs.padding,
  };
});
console.log(JSON.stringify(info, null, 2));
await b.close();
