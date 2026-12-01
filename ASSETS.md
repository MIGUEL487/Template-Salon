# ASSETS — placeholder images to replace

All files live in `public/images/`. They are currently elegant tonal SVG placeholders (soft gradients + subtle grain). Replace each file with a real photo **keeping the same filename** — no code changes needed. For best results export WebP or AVIF and keep the suggested proportions below.

| File | Ratio | Appears in | What the photo should show |
|---|---|---|---|
| `hero-bg.svg` | 16:9 | Hero (desktop) | Bright, sophisticated salon interior with soft natural light; negative space on the left for the headline. |
| `hero-bg-mobile.svg` | 9:16 | Hero (mobile) | Same interior, vertically framed; keep the subject centered. |
| `hero-card-1.svg` | 3:4 (arch) | Hero rail | Hair — a finished blowout or cut, editorial beauty shot. |
| `hero-card-2.svg` | 3:4 (arch) | Hero rail | Color — rich hair color detail, glossy and dimensional. |
| `hero-card-3.svg` | 3:4 (arch) | Hero rail | Nails — elegant manicure, hands relaxed. |
| `hero-card-4.svg` | 3:4 (arch) | Hero rail | Brows — close-up of well-shaped brows. |
| `about-main.svg` | 4:5 | About (tall image) | Stylist caring for a client; warm, candid, premium. |
| `about-secondary.svg` | 1:1 (arch) | About (overlay) | Detail: tools, textures, flowers or product still-life. |
| `service-hair.svg` | 3:4 | Services | Signature hair service in action. |
| `service-color.svg` | 3:4 | Services | Color service — foils, tone or final result. |
| `service-nails.svg` | 3:4 | Services | Manicure / pedicure detail. |
| `service-brows.svg` | 3:4 | Services | Brow shaping / tinting detail. |
| `service-treatments.svg` | 3:4 | Services | Hair treatment / scalp care moment. |
| `gallery-1.svg` | 3:4 | Gallery row A | Client transformation, portrait. |
| `gallery-2.svg` | 16:10 | Gallery row A | Salon interior wide detail. |
| `gallery-3.svg` | 1:1 (arch) | Gallery row A | Beauty detail — texture, hands or hair. |
| `gallery-4.svg` | 4:5 | Gallery row A | Stylist at work. |
| `gallery-5.svg` | 1:1 (arch) | Gallery row B | Product / still-life detail. |
| `gallery-6.svg` | 16:10 | Gallery row B | Wide salon or styling shot. |
| `gallery-7.svg` | 3:4 | Gallery row B | Final look, portrait. |
| `gallery-8.svg` | 4:5 | Gallery row B | Candid client moment. |
| `manifesto-bg.svg` | 16:9 | Manifesto (pinned) | Atmospheric, darker salon image with room for large type. |
| `booking-bg.svg` | 16:9 | Booking CTA | Inviting, moody salon image; headline sits centered. |
| `footer-1.svg` … `footer-6.svg` | 1:1 | Footer Instagram strip | Six square social thumbnails. |

## Regenerating placeholders

```bash
node scripts/gen-placeholders.mjs
```

This overwrites the SVGs in `public/images/`. Once you drop in real photos, you can delete the script.
