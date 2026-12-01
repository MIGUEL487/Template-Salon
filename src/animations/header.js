export function initHeader({ gsap, lenis }) {
  const header = document.querySelector("[data-header]");
  const announcement = document.querySelector("[data-announcement]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  const links = menu ? menu.querySelectorAll("a") : [];
  if (!header) return;

  let lastY = 0;
  let menuOpen = false;

  const onScroll = (scroll) => {
    const y = scroll;
    header.classList.toggle("is-scrolled", y > 40);
    if (announcement) announcement.classList.toggle("is-hidden", y > 40);

    if (!menuOpen) {
      if (y > lastY && y > 200) header.classList.add("is-hidden");
      else header.classList.remove("is-hidden");
    }
    lastY = y;
  };

  lenis.on("scroll", (e) => onScroll(e.scroll));

  const closeMenu = () => {
    if (!menuOpen) return;
    menuOpen = false;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    lenis.start();
  };

  const openMenu = () => {
    menuOpen = true;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    lenis.stop();
    gsap.fromTo(
      links,
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" }
    );
  };

  if (toggle) {
    toggle.addEventListener("click", () => (menuOpen ? closeMenu() : openMenu()));
  }

  links.forEach((link) => link.addEventListener("click", closeMenu));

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
      lenis.scrollTo(target, { offset: -20, duration: 1.2 });
    });
  });

  // Enable menu transition only after first paint (avoids fade-out on load)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => menu && menu.classList.add("is-animated"));
  });

  // Intro
  gsap.from(header, { yPercent: -120, duration: 1, ease: "power3.out", delay: 0.1 });
}
