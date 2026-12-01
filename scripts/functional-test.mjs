import { chromium } from "playwright";

const browser = await chromium.launch();
const results = {};

// Desktop structure + interactions
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);

results.counts = await page.evaluate(() => ({
  services: document.querySelectorAll(".service-card").length,
  features: document.querySelectorAll(".feature").length,
  gallery: document.querySelectorAll(".gallery__item").length,
  testimonials: document.querySelectorAll(".testimonial").length,
  footerThumbs: document.querySelectorAll(".footer__thumbs img").length,
  h1: document.querySelectorAll("h1").length,
}));

await page.locator("[data-testimonials]").scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
const firstQuote = await page.locator(".testimonial.is-active blockquote").textContent();
await page.locator("[data-testimonial-next]").click();
await page.waitForTimeout(900);
const secondQuote = await page.locator(".testimonial.is-active blockquote").textContent();
results.testimonialSlider = { changed: firstQuote !== secondQuote, firstQuote, secondQuote };

// Anchor navigation
await page.locator('.nav a[href="#gallery"]').click();
await page.waitForTimeout(1800);
results.anchor = await page.evaluate(() => {
  const y = window.scrollY;
  const el = document.querySelector("#gallery");
  return { scrollY: Math.round(y), galleryTop: Math.round(el.getBoundingClientRect().top) };
});

results.errors = errors;
await page.close();

// Mobile menu open/close
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await mobile.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await mobile.waitForTimeout(2000);
await mobile.locator("[data-menu-toggle]").click();
await mobile.waitForTimeout(700);
const openState = await mobile.evaluate(() => ({
  open: document.querySelector("[data-mobile-menu]").classList.contains("is-open"),
  expanded: document.querySelector("[data-menu-toggle]").getAttribute("aria-expanded"),
  opacity: getComputedStyle(document.querySelector("[data-mobile-menu]")).opacity,
}));
await mobile.locator(".mobile-menu a").first().click();
await mobile.waitForTimeout(800);
const closeState = await mobile.evaluate(() => ({
  open: document.querySelector("[data-mobile-menu]").classList.contains("is-open"),
  expanded: document.querySelector("[data-menu-toggle]").getAttribute("aria-expanded"),
}));
results.mobileMenu = { openState, closeState };
await mobile.close();

// Reduced motion
const reduced = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" });
await reduced.goto("http://localhost:5173/", { waitUntil: "networkidle" });
await reduced.waitForTimeout(1000);
results.reducedMotion = await reduced.evaluate(() => {
  const h1 = document.querySelector("h1");
  const manifesto = document.querySelector("[data-manifesto-text]");
  return {
    h1Opacity: getComputedStyle(h1).opacity,
    h1Text: h1.textContent.replace(/\s+/g, " ").trim(),
    manifestoVisible: manifesto ? getComputedStyle(manifesto).opacity : null,
  };
});
await reduced.close();

await browser.close();
console.log(JSON.stringify(results, null, 2));
