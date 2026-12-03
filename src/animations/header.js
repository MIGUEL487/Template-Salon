export function initHeader({ gsap, ScrollTrigger, lenis, reduced }) {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const announcement = document.querySelector("[data-announcement]");
  const brandInner = header.querySelector(".brand__inner");
  const nav = header.querySelector(".nav");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];
  const pill = nav ? nav.querySelector(".nav__pill") : null;
  const line = header.querySelector("[data-header-line]");
  const bookBtn = header.querySelector(".btn--header");
  const toggle = header.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  const menuLinks = menu ? Array.from(menu.querySelectorAll("a")) : [];
  const heroEl = document.querySelector("[data-hero]");

  let menuOpen = false;
  let shown = false;
  let activeLink = null;

  const setInert = (value) => {
    header.inert = value;
    header.setAttribute("aria-hidden", value ? "true" : "false");
  };

  // ── Enter / leave animation ────────────────────────────────
  const setHiddenState = () => {
    gsap.set(header, { yPercent: -100, autoAlpha: 0 });
    gsap.set(brandInner, { yPercent: 110 });
    gsap.set(navLinks, { y: -12, autoAlpha: 0 });
    if (toggle) gsap.set(toggle, { y: -12, autoAlpha: 0 });
    if (bookBtn) gsap.set(bookBtn, { scale: 0.85, autoAlpha: 0 });
    if (line) gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
    if (pill) gsap.set(pill, { autoAlpha: 0 });
  };

  let showTl;
  let hideTl;

  if (reduced) {
    showTl = gsap.timeline({ paused: true }).to(header, {
      autoAlpha: 1,
      yPercent: 0,
      duration: 0.25,
      ease: "power1.out",
    });
    hideTl = gsap.timeline({ paused: true }).to(header, {
      autoAlpha: 0,
      duration: 0.2,
      ease: "power1.in",
    });
  } else {
    showTl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    showTl
      .to(header, { yPercent: 0, autoAlpha: 1, duration: 0.8 }, 0)
      .fromTo(brandInner, { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, 0.05)
      .fromTo(
        navLinks,
        { y: -12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: "power3.out" },
        0.12
      )
      .fromTo(
        toggle,
        { y: -12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.55, ease: "power3.out" },
        0.18
      )
      .fromTo(
        bookBtn,
        { scale: 0.85, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(1.4)" },
        0.3
      )
      .fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: "left center", duration: 0.8, ease: "power3.inOut" },
        0
      );

    hideTl = gsap.timeline({ paused: true, defaults: { ease: "power2.in" } });
    hideTl
      .to([...navLinks, toggle].filter(Boolean), { y: -10, autoAlpha: 0, duration: 0.25, stagger: 0.02 }, 0)
      .to(bookBtn, { scale: 0.9, autoAlpha: 0, duration: 0.25 }, 0)
      .to(brandInner, { yPercent: 110, duration: 0.3 }, 0.02)
      .to(line, { scaleX: 0, duration: 0.3 }, 0)
      .to(header, { yPercent: -100, autoAlpha: 0, duration: 0.4 }, 0);
  }

  const show = () => {
    if (shown) return;
    shown = true;
    setInert(false);
    updateActive();
    hideTl.pause();
    showTl.restart();
  };

  const hide = () => {
    if (!shown) return;
    shown = false;
    setInert(true);
    if (pill) gsap.to(pill, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
    showTl.pause();
    hideTl.restart();
  };

  setHiddenState();
  setInert(true);

  // ── Active section pill ────────────────────────────────────
  const movePill = (link) => {
    if (!pill || !nav || !link || !shown) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const x = linkRect.left - navRect.left;
    const width = Math.max(linkRect.width, 1);
    gsap.to(pill, {
      x,
      scaleX: width,
      autoAlpha: shown ? 1 : 0,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const setActive = (link) => {
    activeLink = link;
    navLinks.forEach((l) => l.classList.toggle("is-active", l === link));
    movePill(link);
  };

  // Resolve the section currently crossing the reading line.
  const sectionLinks = navLinks
    .map((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return null;
      const target = document.querySelector(href);
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  // The booking block has no nav entry of its own — keep "Contact" lit while
  // the visitor is inside it so the pill never falls back to the previous item.
  const contactLink = navLinks.find((l) => l.getAttribute("href") === "#contact");
  const bookingSection = document.querySelector("[data-booking-section]");
  if (contactLink && bookingSection) sectionLinks.push({ link: contactLink, target: bookingSection });

  let activeTick = false;
  const updateActive = () => {
    const line = window.innerHeight * 0.38;
    let current = null;
    sectionLinks.forEach(({ link, target }) => {
      const r = target.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) current = link;
    });
    if (!current) {
      sectionLinks.forEach(({ link, target }) => {
        if (target.getBoundingClientRect().top <= line) current = link;
      });
    }
    if (current && current !== activeLink) setActive(current);
    else if (current === activeLink) movePill(current);
  };
  const scheduleActive = () => {
    if (activeTick) return;
    activeTick = true;
    requestAnimationFrame(() => {
      activeTick = false;
      updateActive();
    });
  };
  window.addEventListener("scroll", scheduleActive, { passive: true });
  lenis.on("scroll", scheduleActive);

  // ── Show header exactly when the hero pin ends ─────────────
  const heroStart = () => {
    const pin = (heroEl && heroEl.__pinST) || window.__heroPinST;
    return pin ? pin.end : heroEl ? heroEl.offsetHeight : 0;
  };

  const headerST = ScrollTrigger.create({
    trigger: heroEl || document.body,
    start: () => heroStart(),
    end: "max",
    onEnter: show,
    onLeaveBack: hide,
    invalidateOnRefresh: true,
  });

  const sync = () => {
    const start = heroStart();
    if (window.scrollY >= start - 2) show();
    else hide();
    updateActive();
  };

  ScrollTrigger.addEventListener("refresh", sync);
  window.addEventListener("load", sync);
  requestAnimationFrame(sync);

  // Announcement is only relevant at the absolute top
  const onScroll = () => {
    if (announcement) announcement.classList.toggle("is-hidden", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  lenis.on("scroll", (e) => onScroll(e.scroll));

  // ── Mobile menu ────────────────────────────────────────────
  const closeMenu = () => {
    if (!menuOpen || !menu) return;
    menuOpen = false;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    lenis.start();
  };

  const openMenu = () => {
    if (!menu) return;
    menuOpen = true;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    lenis.stop();
    gsap.fromTo(
      menuLinks,
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" }
    );
  };

  if (toggle) {
    toggle.addEventListener("click", () => (menuOpen ? closeMenu() : openMenu()));
  }
  menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Smooth anchor scrolling with Lenis
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      lenis.scrollTo(target, { offset: -80, duration: 1.2 });
    });
  });

  // Enable menu transition only after first paint (avoids fade-out on load)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => menu && menu.classList.add("is-animated"));
  });

  return () => {
    ScrollTrigger.removeEventListener("refresh", sync);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("load", sync);
    headerST.kill();
    showTl.kill();
    hideTl.kill();
  };
}
