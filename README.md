# Maison Aurelle — Salon Template

A premium, editorial salon website template with cinematic scroll (Lenis + GSAP/ScrollTrigger), built with Vite + vanilla JavaScript. Fully static output in `dist/` — ready for Cloudflare Pages, Workers or Vercel.

> All visible copy is in English. The demo brand is **Maison Aurelle**.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview  # preview the production build
```

## Where to change things

| Need | Edit |
|---|---|
| Salon name, booking link, Instagram, address, phone | `src/config.js` |
| Any visible text | `src/content.js` (single source of truth) |
| Colors, radii, fonts, easing | `src/styles/tokens.css` |
| Layout / spacing per section | `src/styles/layout.css`, `src/styles/sections.css` |
| Animations | `src/animations/*.js` |
| Images | replace files in `public/images/` (see `ASSETS.md`) |
| Headings with italic word | wrap the word in `*asterisks*` in `content.js` |

### Booking link

`config.bookingUrl` accepts a WhatsApp link, a booking URL, `tel:` or `sms:`. Every element with `data-booking` uses it automatically.

## Deploy to Cloudflare Pages

Build command: `npm run build`
Output directory: `dist`

`wrangler.toml` is included for optional CLI deploys:

```bash
npm run build
npx wrangler pages deploy dist --project-name=salon-template
```

## Accessibility & motion

- `prefers-reduced-motion: reduce` disables Lenis, pinning and scrub; content stays static and readable.
- Semantic landmarks, single `h1`, keyboard-navigable menu and testimonials, visible focus states.
- Images include `width`/`height`, `alt`, lazy loading below the fold, and `fetchpriority="high"` on the hero.

## Notes

- Placeholder SVGs are illustrative. Replace them with real photos using the filenames in `ASSETS.md`.
- The mobile menu transition is enabled after first paint to avoid a flash during development.
