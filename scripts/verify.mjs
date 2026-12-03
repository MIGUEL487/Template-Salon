import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

mkdirSync("test-results/verify", { recursive: true });

const URL = process.env.VERIFY_URL || "http://localhost:5173/";
const browser = await chromium.launch();
const results = {};

const makePage = async (opts = {}) => {
  const page = await browser.newPage(opts);
  const errors = [];
  const warnings = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
    if (m.type() === "warning") warnings.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  return { page, errors, warnings };
};

const headerInfo = () =>
  (() => {
    const header = document.querySelector("[data-header]");
    const r = header.getBoundingClientRect();
    const cs = getComputedStyle(header);
    const nav = document.querySelector(".nav");
    const nr = nav.getBoundingClientRect();
    const brand = document.querySelector(".brand").getBoundingClientRect();
    const btn = document.querySelector(".btn--header").getBoundingClientRect();
    const toggle = document.querySelector(".menu-toggle").getBoundingClientRect();
    return {
      top: Math.round(r.top),
      left: Math.round(r.left),
      width: Math.round(r.width),
      height: Math.round(r.height),
      visibility: cs.visibility,
      opacity: +cs.opacity,
      inert: header.inert,
      navCenter: +(nr.left + nr.width / 2).toFixed(2),
      viewportCenter: window.innerWidth / 2,
      brandCenterY: +(brand.top + brand.height / 2).toFixed(2),
      navCenterY: +(nr.top + nr.height / 2).toFixed(2),
      btnCenterY: +(btn.top + btn.height / 2).toFixed(2),
      toggleVisible: getComputedStyle(document.querySelector(".menu-toggle")).display !== "none",
      toggleCenterY: +(toggle.top + toggle.height / 2).toFixed(2),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  })();

const heroScan = () =>
  (() => {
    const content = document.querySelector("[data-hero-content]");
    const contentOp = +getComputedStyle(content).opacity;
    const rects = [
      ...document.querySelectorAll(
        "[data-hero-eyebrow], [data-hero-title], [data-hero-text], [data-hero-actions]"
      ),
    ]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 1 && r.height > 1);
    const cards = [...document.querySelectorAll("[data-hero-card]")].map((el) =>
      el.getBoundingClientRect()
    );
    const big = document.querySelector("[data-hero-bigword]");
    const bigRect = big.getBoundingClientRect();
    const bigOp = +getComputedStyle(big).opacity;
    const intersects = (a, b) =>
      !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);

    let overlap = false;
    if (contentOp > 0.05) {
      for (const r of rects) {
        for (const c of cards) if (intersects(r, c)) overlap = true;
        if (bigOp > 0.05 && intersects(r, bigRect)) overlap = true;
      }
    }

    return {
      scrollY: Math.round(window.scrollY),
      contentOpacity: +contentOp.toFixed(2),
      bigwordOpacity: +bigOp.toFixed(2),
      overlap,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cardLefts: cards.map((c) => Math.round(c.left)),
    };
  })();

// ── Desktop ─────────────────────────────────────────────────
{
  const { page, errors, warnings } = await makePage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1900);

  const during = await page.evaluate(headerInfo);
  await page.screenshot({ path: "test-results/verify/header-during-hero.png" });

  const pinEnd = await page.evaluate(() => {
    const h = document.querySelector("[data-hero]");
    return (h.__pinST && h.__pinST.end) || window.innerHeight;
  });

  await page.evaluate((y) => window.scrollTo(0, y), pinEnd - 120);
  await page.waitForTimeout(700);
  const nearEnd = await page.evaluate(headerInfo);
  await page.screenshot({ path: "test-results/verify/header-hero-end.png" });

  await page.evaluate((y) => window.scrollTo(0, y), pinEnd + 160);
  await page.waitForTimeout(1400);
  const after = await page.evaluate(headerInfo);
  await page.screenshot({ path: "test-results/verify/header-after-hero.png" });

  // Hero pin at every 10%
  const heroFrames = [];
  for (let i = 0; i <= 10; i++) {
    const p = i / 10;
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(pinEnd * p));
    await page.waitForTimeout(380);
    heroFrames.push({ p, ...(await page.evaluate(heroScan)) });
    await page.screenshot({ path: `test-results/verify/hero-${i * 10}.png` });
  }

  results.desktop = {
    errors,
    warnings,
    headerDuringHero: during,
    headerNearHeroEnd: nearEnd,
    headerAfterHero: after,
    pinEnd: Math.round(pinEnd),
    heroFrames,
  };
  await page.close();
}

// ── Mobile ──────────────────────────────────────────────────
{
  const { page, errors, warnings } = await makePage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1900);

  const during = await page.evaluate(headerInfo);
  await page.screenshot({ path: "test-results/verify/mobile-during-hero.png" });

  const pinEnd = await page.evaluate(() => {
    const h = document.querySelector("[data-hero]");
    return (h.__pinST && h.__pinST.end) || window.innerHeight;
  });

  await page.evaluate((y) => window.scrollTo(0, y), pinEnd + 160);
  await page.waitForTimeout(1400);
  const after = await page.evaluate(headerInfo);
  await page.screenshot({ path: "test-results/verify/mobile-after-hero.png" });

  const heroFrames = [];
  for (const p of [0, 0.25, 0.5, 0.75, 1]) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(pinEnd * p));
    await page.waitForTimeout(380);
    heroFrames.push({ p, ...(await page.evaluate(heroScan)) });
    await page.screenshot({ path: `test-results/verify/mobile-hero-${Math.round(p * 100)}.png` });
  }

  results.mobile = { errors, warnings, headerDuringHero: during, headerAfterHero: after, pinEnd: Math.round(pinEnd), heroFrames };
  await page.close();
}

// ── Cursor ──────────────────────────────────────────────────
{
  const { page, errors, warnings } = await makePage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1900);

  // Place the about photo in the middle of the viewport
  await page.evaluate(() => {
    const main = document.querySelector("[data-about-main]");
    window.scrollTo(0, window.scrollY + main.getBoundingClientRect().top - 180);
  });
  await page.waitForTimeout(1200);

  const target = await page.evaluate(() => {
    const el = document.querySelector("[data-about-main]");
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, rect: { top: r.top, bottom: r.bottom, left: r.left, right: r.right } };
  });

  results.cursor = { target, errors, warnings };

  if (target) {
    await page.mouse.move(target.x, target.y);
    await page.waitForTimeout(750);
    results.cursor.hover = await page.evaluate(({ x, y }) => {
      const c = document.querySelector(".cursor");
      const bg = c.querySelector(".cursor__bg");
      const r = c.getBoundingClientRect();
      const m = getComputedStyle(bg).transform;
      const scale = m === "none" ? 1 : parseFloat(m.split("(")[1].split(",")[0]);
      return {
        state: c.dataset.state,
        rootOpacity: +getComputedStyle(c).opacity,
        bgOpacity: +getComputedStyle(bg).opacity,
        bgScale: +scale.toFixed(3),
        label: c.querySelector(".cursor__label").textContent,
        centerDelta: {
          x: +(r.left + r.width / 2 - x).toFixed(2),
          y: +(r.top + r.height / 2 - y).toFixed(2),
        },
      };
    }, target);

    await page.mouse.move(14, 14);
    await page.waitForTimeout(500);
    results.cursor.left = await page.evaluate(() => {
      const c = document.querySelector(".cursor");
      return {
        state: c.dataset.state,
        bgOpacity: +getComputedStyle(c.querySelector(".cursor__bg")).opacity,
      };
    });

    // Rapid enter / leave must not leave it stuck
    for (let i = 0; i < 6; i++) {
      await page.mouse.move(target.x, target.y);
      await page.waitForTimeout(60);
      await page.mouse.move(14, 14);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(600);
    results.cursor.rapid = await page.evaluate(() => {
      const c = document.querySelector(".cursor");
      return {
        state: c.dataset.state,
        bgOpacity: +getComputedStyle(c.querySelector(".cursor__bg")).opacity,
      };
    });

    // Scroll while the mouse stays still over the photo
    await page.mouse.move(target.x, target.y);
    await page.waitForTimeout(500);
    const beforeScroll = await page.evaluate(() => document.querySelector(".cursor").dataset.state);
    await page.evaluate(() => window.scrollTo(0, window.scrollY + 700));
    await page.waitForTimeout(900);
    results.cursor.scroll = await page.evaluate(({ x, y, beforeScroll }) => {
      const hit = document.elementFromPoint(x, y);
      const c = document.querySelector(".cursor");
      const overView = !!(hit && hit.closest('[data-cursor="view"]'));
      return {
        beforeScroll,
        state: c.dataset.state,
        overView,
        matches: overView ? c.dataset.state === "view" : c.dataset.state !== "view",
      };
    }, { ...target, beforeScroll });
  }

  // Drag cursor over the testimonials stage
  await page.evaluate(() => {
    const stage = document.querySelector("[data-testimonials-stage]");
    if (stage) window.scrollTo(0, window.scrollY + stage.getBoundingClientRect().top - 260);
  });
  await page.waitForTimeout(1000);
  const dragTarget = await page.evaluate(() => {
    const el = document.querySelector("[data-testimonials-stage]");
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  if (dragTarget) {
    await page.mouse.move(dragTarget.x, dragTarget.y);
    await page.waitForTimeout(700);
    results.cursor.drag = await page.evaluate(() => {
      const c = document.querySelector(".cursor");
      return { state: c.dataset.state, label: c.querySelector(".cursor__label").textContent };
    });
  }

  await page.close();
}

// ── Horizontal scroll guard ─────────────────────────────────
{
  const { page, errors, warnings } = await makePage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  const samples = [];
  const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const p of [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1]) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(total * p));
    await page.waitForTimeout(300);
    samples.push(
      await page.evaluate((p) => {
        window.scrollTo(9999, window.scrollY);
        const scrollX = window.scrollX;
        window.scrollTo(0, window.scrollY);
        return {
          p,
          scrollX,
          docScrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        };
      }, p)
    );
  }
  results.horizontal = { errors, warnings, samples };
  await page.close();
}

// ── Reduced motion ──────────────────────────────────────────
{
  const { page, errors, warnings } = await makePage({
    viewport: { width: 1366, height: 768 },
    reducedMotion: "reduce",
  });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);

  const before = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const manifesto = document.querySelector("[data-manifesto-text]");
    const hero = document.querySelector("[data-hero]");
    return {
      preloader: !!document.querySelector(".preloader"),
      h1Opacity: getComputedStyle(h1).opacity,
      h1Text: h1.textContent.replace(/\s+/g, " ").trim(),
      manifestoOpacity: manifesto ? getComputedStyle(manifesto).opacity : null,
      heroHasPin: !!(hero && hero.__pinST),
      cursor: !!document.querySelector(".cursor"),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  });

  await page.evaluate(() => window.scrollTo(0, window.innerHeight + 200));
  await page.waitForTimeout(800);
  const after = await page.evaluate(headerInfo);

  results.reduced = { errors, warnings, before, afterHeader: after };
  await page.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
