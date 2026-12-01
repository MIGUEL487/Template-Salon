import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, "..", "public", "images");
mkdirSync(out, { recursive: true });

// Tonal palettes (soft, editorial, warm)
const palettes = {
  rose: ["#e7cfc7", "#d8b6ad", "#c79f9a"],
  sand: ["#eadcd0", "#dcc8b6", "#c9ae98"],
  plum: ["#6a3b50", "#7d4a60", "#4a2536"],
  cream: ["#f7f1ea", "#eadcd0", "#dcc8b6"],
  clay: ["#d8b6ad", "#c79f9a", "#b08a86"],
  mauve: ["#c7a3b0", "#b3899a", "#8f6478"],
};

function svg({ w, h, palette, arch = false, label = "" }) {
  const [a, b, c] = palettes[palette] || palettes.rose;
  const clip = arch
    ? `<clipPath id="clip"><path d="M0 ${h} L0 ${h * 0.42} Q${w / 2} -${h * 0.08} ${w} ${h * 0.42} L${w} ${h} Z"/></clipPath>`
    : `<clipPath id="clip"><rect width="${w}" height="${h}"/></clipPath>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="55%" stop-color="${b}"/>
      <stop offset="100%" stop-color="${c}"/>
    </linearGradient>
    <radialGradient id="glow" cx="30%" cy="25%" r="80%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    ${clip}
  </defs>
  <g clip-path="url(#clip)">
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <rect width="${w}" height="${h}" fill="url(#glow)"/>
    <circle cx="${w * 0.78}" cy="${h * 0.72}" r="${Math.min(w, h) * 0.35}" fill="#ffffff" opacity="0.06"/>
    <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.05"/>
  </g>
</svg>`;
}

const jobs = [
  ["hero-bg.svg", 1920, 1080, "cream", false, "hero-bg"],
  ["hero-bg-mobile.svg", 900, 1600, "cream", false, "hero-bg mobile"],
  ["hero-card-1.svg", 600, 800, "rose", true, "hair"],
  ["hero-card-2.svg", 600, 800, "clay", true, "color"],
  ["hero-card-3.svg", 600, 800, "mauve", true, "nails"],
  ["hero-card-4.svg", 600, 800, "sand", true, "brows"],
  ["about-main.svg", 900, 1125, "sand", false, "about-main"],
  ["about-secondary.svg", 500, 500, "rose", true, "about-secondary"],
  ["service-hair.svg", 600, 800, "rose", true, "service-hair"],
  ["service-color.svg", 600, 800, "clay", true, "service-color"],
  ["service-nails.svg", 600, 800, "mauve", true, "service-nails"],
  ["service-brows.svg", 600, 800, "sand", true, "service-brows"],
  ["service-treatments.svg", 600, 800, "plum", true, "service-treatments"],
  ["gallery-1.svg", 900, 1200, "rose", false, "gallery-1"],
  ["gallery-2.svg", 1100, 688, "clay", false, "gallery-2"],
  ["gallery-3.svg", 800, 800, "mauve", true, "gallery-3"],
  ["gallery-4.svg", 900, 1125, "sand", false, "gallery-4"],
  ["gallery-5.svg", 800, 800, "plum", true, "gallery-5"],
  ["gallery-6.svg", 1100, 688, "rose", false, "gallery-6"],
  ["gallery-7.svg", 900, 1200, "clay", false, "gallery-7"],
  ["gallery-8.svg", 900, 1125, "mauve", false, "gallery-8"],
  ["manifesto-bg.svg", 1920, 1080, "plum", false, "manifesto-bg"],
  ["booking-bg.svg", 1920, 1080, "plum", false, "booking-bg"],
  ["footer-1.svg", 300, 300, "rose", false, "footer-1"],
  ["footer-2.svg", 300, 300, "clay", false, "footer-2"],
  ["footer-3.svg", 300, 300, "mauve", false, "footer-3"],
  ["footer-4.svg", 300, 300, "sand", false, "footer-4"],
  ["footer-5.svg", 300, 300, "plum", false, "footer-5"],
  ["footer-6.svg", 300, 300, "cream", false, "footer-6"],
];

for (const [name, w, h, palette, arch, label] of jobs) {
  writeFileSync(join(out, name), svg({ w, h, palette, arch, label }));
}

// Favicon: monogram
writeFileSync(
  join(__dirname, "..", "public", "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#6A3B50"/><text x="32" y="43" font-family="Georgia, serif" font-size="30" fill="#F7F1EA" text-anchor="middle">M</text></svg>`
);

console.log(`Generated ${jobs.length} placeholders + favicon in ${out}`);
