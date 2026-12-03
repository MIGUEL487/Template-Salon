// ─────────────────────────────────────────────────────────────
// ALL SITE COPY — single source of truth for dynamic content.
// Asterisks *like this* mark italic words inside headings.
// ─────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Beauty, care & personality.",
  title: ["Your beauty deserves a", "*moment* of its own."],
  text: "More than transforming your look, we want to offer an experience of care, self-esteem and appreciation for who you truly are.",
  primaryCta: "Book my appointment",
  secondaryCta: "Explore our services",
};

export const about = {
  eyebrow: "A space made for you",
  title: ["Beauty in every detail.", "*Care* in every moment."],
  paragraphs: [
    "We believe everyone has a beauty that is uniquely theirs. That's why we bring together technique, sensitivity and attention to detail to create experiences that honor your individuality.",
    "Here, every appointment is designed to help you feel good, confident and special.",
  ],
  cta: "Discover our space",
};

export const services = {
  eyebrow: "Our specialties",
  title: "Everything to reveal your *best self*.",
  subtitle: "A selection of services designed to care for you the way you deserve.",
  cta: "View all services",
  items: [
    {
      number: "01",
      title: "Hair",
      description: "Cuts, blowouts, styling and treatments that celebrate your identity.",
      image: "/images/service-hair.webp",
    },
    {
      number: "02",
      title: "Color",
      description: "Coloring, lightening and transformation techniques with attention to every detail.",
      image: "/images/service-color.webp",
    },
    {
      number: "03",
      title: "Nails",
      description: "Manicures, pedicures and special care for your hands and feet.",
      image: "/images/service-nails.webp",
    },
    {
      number: "04",
      title: "Brows",
      description: "Design and care to enhance the natural harmony of your face.",
      image: "/images/service-brows.webp",
    },
    {
      number: "05",
      title: "Treatments",
      description: "Moments of care and restoration to support the health and beauty of your hair.",
      image: "/images/service-treatments.webp",
    },
  ],
};

export const features = {
  eyebrow: "More than a salon",
  title: "An experience designed around *you*.",
  items: [
    {
      number: "01",
      title: "Personalized service",
      text: "Everyone is unique. Our service respects your style, your preferences and your goals.",
    },
    {
      number: "02",
      title: "Skilled professionals",
      text: "Technique, experience and dedication in every procedure.",
    },
    {
      number: "03",
      title: "Carefully selected products",
      text: "We work with products chosen to deliver quality and care.",
    },
    {
      number: "04",
      title: "Welcoming atmosphere",
      text: "A space where you can slow down, relax and enjoy your moment.",
    },
  ],
};

export const gallery = {
  eyebrow: "Beauty that inspires",
  title: "Every detail tells a *story*.",
  subtitle: "Explore a glimpse of our work and discover the possibilities for your next transformation.",
  cta: "Follow us on Instagram",
  // Intrinsic sizes keep the real proportions (and prevent layout shift).
  // gallery-1 has no photo yet, so it keeps the original placeholder.
  images: [
    { src: "/images/gallery-1.svg", width: 900, height: 1200, placeholder: true },
    { src: "/images/gallery-2.webp", width: 1792, height: 1792 },
    { src: "/images/gallery-3.webp", width: 1792, height: 2389 },
    { src: "/images/gallery-4.webp", width: 1792, height: 2400 },
    { src: "/images/gallery-5.webp", width: 1792, height: 1792 },
    { src: "/images/gallery-6.webp", width: 1792, height: 2240 },
    { src: "/images/gallery-7.webp", width: 1792, height: 2400 },
    { src: "/images/gallery-8.webp", width: 1792, height: 1792 },
  ],
};

export const manifesto = {
  lines: ["Your moment.", "Your style.", "Your essence."],
  paragraphs: [
    "We believe taking care of your beauty is also a way of taking care of yourself.",
    "That's why every detail matters: from the moment you walk in to the final result.",
    "We want you to leave not only with a new look, but with that special feeling of having set aside time for yourself.",
  ],
};

export const testimonials = {
  eyebrow: "Loved by our clients",
  title: "Kind words from those who've been *here*.",
  subtitle: "See what our clients say about their experience with us.",
  items: [
    { quote: "[Client testimonial 01]", name: "[Client name]" },
    { quote: "[Client testimonial 02]", name: "[Client name]" },
    { quote: "[Client testimonial 03]", name: "[Client name]" },
  ],
};

export const booking = {
  eyebrow: "Your next moment starts here",
  title: "Shall we reserve a *moment* for you?",
  text: "Choose your service, find the best time and come enjoy a special experience.",
  cta: "Book via WhatsApp",
  aux: "We're waiting for you!",
};

export const location = {
  eyebrow: "It will be a pleasure to welcome you",
  title: "Find your way to *us*.",
  text: "Come see our space and allow yourself to enjoy this experience.",
};

export const footer = {
  tagline: "Beauty in every detail. Care in every moment.",
  copyright: "© 2026 {salonName}. All rights reserved.",
  // footer-6 has no photo yet, so it keeps the original placeholder.
  thumbs: [
    { src: "/images/footer-1.webp", width: 800, height: 800 },
    { src: "/images/footer-2.webp", width: 800, height: 800 },
    { src: "/images/footer-3.webp", width: 800, height: 800 },
    { src: "/images/footer-4.webp", width: 800, height: 800 },
    { src: "/images/footer-5.webp", width: 800, height: 800 },
    { src: "/images/footer-6.svg", width: 300, height: 300, placeholder: true },
  ],
};

export const nav = ["About", "Services", "Why Us", "Gallery", "Reviews", "Contact"];
