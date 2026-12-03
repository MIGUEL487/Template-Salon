import { config } from "./config.js";
import { services, features, gallery, testimonials, footer } from "./content.js";

const el = (tag, className, html) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html != null) node.innerHTML = html;
  return node;
};

function renderServices() {
  const host = document.querySelector("[data-services-cards]");
  if (!host) return;
  services.items.forEach((item) => {
    const card = el("article", "service-card");
    card.innerHTML = `
      <div class="service-card__media" data-cursor="view">
        <img src="${item.image}" alt="${item.title} service at ${config.salonName}" width="1792" height="2389" loading="lazy" />
      </div>
      <span class="service-card__num">${item.number}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <span class="service-card__arrow" aria-hidden="true">→</span>
    `;
    host.appendChild(card);
  });
}

function renderFeatures() {
  const host = document.querySelector("[data-features-grid]");
  if (!host) return;
  features.items.forEach((item) => {
    const node = el("article", "feature");
    node.innerHTML = `
      <span class="feature__line" aria-hidden="true"></span>
      <span class="feature__num">${item.number}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;
    host.appendChild(node);
  });
}

function renderGallery() {
  const rowA = document.querySelector("[data-gallery-row-a]");
  const rowB = document.querySelector("[data-gallery-row-b]");
  if (!rowA || !rowB) return;
  const images = gallery.images;
  const half = Math.ceil(images.length / 2);
  const build = (list, host, offset) => {
    list.forEach((image, i) => {
      const item = el("figure", `gallery__item${(i + offset) % 2 === 0 ? " gallery__item--arch" : ""}`);
      item.setAttribute("data-cursor", "view");
      item.setAttribute("data-reveal", "arch");
      item.innerHTML = `<img src="${image.src}" alt="Salon work — gallery image ${i + 1 + offset}" loading="lazy" width="${image.width}" height="${image.height}" />`;
      host.appendChild(item);
    });
  };
  build(images.slice(0, half), rowA, 0);
  build(images.slice(half), rowB, half);
}

function renderTestimonials() {
  const host = document.querySelector("[data-testimonials-slides]");
  if (!host) return;
  testimonials.items.forEach((item, i) => {
    const slide = el("div", `testimonial${i === 0 ? " is-active" : ""}`);
    slide.innerHTML = `
      <blockquote>“${item.quote}”</blockquote>
      <cite>${item.name}</cite>
    `;
    host.appendChild(slide);
  });
}

function renderFooterThumbs() {
  const host = document.querySelector("[data-footer-thumbs]");
  if (!host) return;
  footer.thumbs.forEach((thumb, i) => {
    const img = el("img");
    img.src = thumb.src;
    img.alt = `Instagram thumbnail ${i + 1}`;
    img.width = thumb.width;
    img.height = thumb.height;
    img.loading = "lazy";
    host.appendChild(img);
  });
}

function applyConfig() {
  document.querySelectorAll("[data-salon-name]").forEach((n) => (n.textContent = config.salonName));
  document.querySelectorAll("[data-wordmark]").forEach((n) => (n.textContent = config.salonName));
  document.querySelectorAll("[data-footer-wordmark]").forEach((n) => (n.textContent = config.salonName));

  document.querySelectorAll("[data-booking]").forEach((a) => {
    a.href = config.bookingUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-instagram]").forEach((a) => {
    a.href = config.instagramUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

export function render() {
  renderServices();
  renderFeatures();
  renderGallery();
  renderTestimonials();
  renderFooterThumbs();
  applyConfig();
}
