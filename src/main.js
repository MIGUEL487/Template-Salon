import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";

import "lenis/dist/lenis.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/sections.css";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { render } from "./render.js";
import { initHeader } from "./animations/header.js";
import { initHero } from "./animations/hero.js";
import { initServices } from "./animations/services.js";
import { initAbout } from "./animations/about.js";
import { initFeatures } from "./animations/features.js";
import { initGallery } from "./animations/gallery.js";
import { initManifesto } from "./animations/manifesto.js";
import { initTestimonials } from "./animations/testimonials.js";
import { initBooking } from "./animations/booking.js";
import { initLocation } from "./animations/location.js";
import { initFooter } from "./animations/footer.js";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Render dynamic content from content.js
render();

// Lenis (skip when reduced motion is requested)
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Minimal stub so modules can call lenis methods safely
const lenisApi = lenis || {
  on: () => {},
  stop: () => {},
  start: () => {},
  scrollTo: (target) => target.scrollIntoView({ behavior: "smooth" }),
};

const ctx = { gsap, ScrollTrigger, lenis: lenisApi };

initHeader(ctx);
initHero(ctx);
initServices(ctx);
initAbout(ctx);
initFeatures(ctx);
initGallery(ctx);
initManifesto(ctx);
initTestimonials(ctx);
initBooking(ctx);
initLocation(ctx);
initFooter(ctx);

// Refresh triggers once fonts + images are ready
const refresh = () => ScrollTrigger.refresh();
document.fonts.ready.then(refresh);
window.addEventListener("load", refresh);

// Keep layout honest on resize (debounced)
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(refresh, 200);
});
