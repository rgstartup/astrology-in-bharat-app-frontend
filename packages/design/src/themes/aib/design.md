# Design System: Astrology in Bharat

> Values were estimated by eye from a screenshot. Verify against the source CSS before treating them as exact.

## 1. Brand Overview

A trusted online astrology marketplace for India: chat/call/video consultations, services, and an astrology product store. The visual language is warm, traditional, and spiritual, built on orange, deep maroon, and cream. The tone is trustworthy and approachable, with strong social proof (ratings, "Verified", testimonials).

**Principles**

1. **One accent.** Orange is the only action color. Every CTA, highlight, price, and star is orange.
2. **Warm and monochromatic.** Orange, maroon, and cream only. No cool colors outside imagery.
3. **Pill-shaped interactives.** Buttons, chips, inputs, and tags are fully rounded.
4. **Rhythm through contrast.** Sections alternate light and dark surfaces.
5. **Trust first.** Ratings, verification, and testimonials appear throughout.

---

## 2. Color

### Core palette

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#F26B1D` | CTAs, nav strip, stars, prices, icon strokes, section underlines |
| `--color-primary-tint` | `#FFE9D9` | Eyebrow pill, tag backgrounds (with orange text) |
| `--color-surface-dark` | `#4A0E17` | Dark sections: Find Your Astrologer, Why Choose, CTA banner |
| `--color-surface-darker` | `#2E0A10` | Utility bar, footer, nav pill buttons |
| `--color-bg-cream` | `#FDF3EA` | Hero and light section backgrounds |
| `--color-card` | `#FFFFFF` | Astrologer, service, product, testimonial cards |

### Text

| Token | Value | Usage |
|---|---|---|
| `--color-text` | `#2B1A1A` | Headings, card titles |
| `--color-text-muted` | `#6B5B5B` | Descriptions, meta (Exp, Lang) |
| `--color-text-on-dark` | `#FFFFFF` | Headings on maroon |
| `--color-text-on-dark-muted` | `#F3D9CF` | Body copy on maroon |

### Rules

- Orange text is only for emphasis (subtitles, prices, tags, column headings in the footer).
- Maroon surfaces never use heavy shadows; use a lighter maroon fill or a thin border for card separation.
- Never place orange text on maroon at small sizes without checking contrast (aim for 4.5:1).

---

## 3. Typography

**Family:** geometric sans, close to **Poppins** (Outfit is an acceptable alternative). The logo uses a decorative italic script and is treated as an image, not a type style.

```css
--font-sans: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif;
```

| Style | Size | Weight | Notes |
|---|---|---|---|
| H1 (hero) | 36–40px | 700 | Tight line height (~1.15) |
| H2 (section title) | 24–28px | 600 | Dark on light, white on maroon; left-aligned |
| Accent subheading | 16px | 500 | Orange, directly under H1 |
| Card title | 14–16px | 600 | |
| Body | 14px | 400 | Line height ~1.5 |
| Meta / caption | 12px | 400 | Muted color |
| Button / chip | 12–14px | 500–600 | |

---

## 4. Layout and Spacing

- **Container:** max-width ~1200px, 16–24px gutters.
- **Section padding:** 48–64px vertical.
- **Grid gaps:** 16–24px.
- **Section background sequence:** cream, maroon, white, cream, maroon (repeat).

### Grids (desktop)

| Section | Columns |
|---|---|
| Astrologer cards | 4 |
| Feature tiles | 4 |
| Service tiles | 4 |
| Topic circles ("Consult The Right Astrologer") | 4 |
| Zodiac signs | 6 |
| Products | 4 |
| Testimonials | 3 |

On mobile, collapse to 2 columns (1 for testimonials and feature tiles).

---

## 5. Shape and Elevation

| Token | Value | Usage |
|---|---|---|
| `--radius-card` | 14px | Cards, hero container, images |
| `--radius-pill` | 999px | Buttons, chips, tags, inputs, nav pills |
| Circle | 50% | Avatars, topic photos, icon holders, social icons |

```css
--shadow-card: 0 4px 16px rgba(46, 10, 16, 0.08);
```

- White cards: soft low-opacity shadow.
- Dark cards: lighter maroon fill or 1px orange/maroon border, no shadow.

---

## 6. Iconography

- Line style, ~1.5–2px stroke, orange.
- Often placed inside an orange-outlined circle on a dark tile.
- Check icons in the hero list are orange.
- Zodiac emblems are illustrated circular badges, not line icons.

---

## 7. Components

### Utility bar
Thin `--color-surface-darker` strip. Small white tagline left; language, cart, and account controls right.

### Main navigation
White bar. Logo left, text links center, orange pill CTA ("Ask Astrologer") right.

### Secondary nav strip
Full-width orange band. Dark pill buttons, each with an icon and label (My Kundli, Numerology, Online Puja, Life Horoscope, Love Report, Match Analysis).

### Hero
Cream rounded container with:
- Eyebrow pill (tint background, orange text)
- H1 in `--color-text`
- Orange accent subheading
- Checklist with orange check icons
- Orange pill button
- Circular illustration on the right

### Feature tile (dark)
Maroon card, orange-outlined icon circle, white title, muted description.

### Search and filter row
Pill input with an attached solid orange "Search" button. "Filter" and "Sort" as orange chips.

### Astrologer card
White card, centered content:
1. Circular avatar with an orange status dot
2. Five orange stars
3. Name (card title)
4. Tag pill (e.g. "Vedic | Numerology")
5. Meta lines: Exp, Lang, Price (price in orange or bold)
6. Two buttons: **Chat** (solid orange pill) and **Call** (outlined/light pill)

### Service tile
White bordered tile. Rounded image on top, centered label below.

### Topic circle
Large circular photo with a centered caption beneath (e.g. "Love Problem Solution").

### Zodiac card
Circular emblem, sign name (semibold), date range (small, muted).

### Product card
Image, title, one-line benefit (muted), bold orange price with struck-through original price in muted text, small orange "Buy Now" pill.

### Testimonial card
White card: avatar, name, location, orange stars, short quote.

### CTA banner
Maroon strip. Left: white headline and muted subtext. Right: orange pill button.

### Footer
`--color-surface-darker`. Logo and blurb, four link columns with orange headings and light link text, round social icons, muted copyright line.

---

## 8. Component States (recommended)

The screenshot shows only default states. Suggested defaults:

| Element | Hover | Focus | Disabled |
|---|---|---|---|
| Primary button | Darken to `#D95A10` | 2px offset ring in `--color-primary` | 50% opacity |
| Outline button | Fill with `--color-primary-tint` | Same ring | 50% opacity |
| Card | Lift: shadow strengthens, `translateY(-2px)` | Ring on interactive card | n/a |
| Link | Underline / orange | Ring | n/a |

---

## 9. Starter Tokens

```css
:root {
  /* Color */
  --color-primary: #F26B1D;
  --color-primary-hover: #D95A10;
  --color-primary-tint: #FFE9D9;
  --color-surface-dark: #4A0E17;
  --color-surface-darker: #2E0A10;
  --color-bg-cream: #FDF3EA;
  --color-card: #FFFFFF;
  --color-text: #2B1A1A;
  --color-text-muted: #6B5B5B;
  --color-text-on-dark: #FFFFFF;
  --color-text-on-dark-muted: #F3D9CF;

  /* Type */
  --font-sans: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif;
  --fs-h1: 2.25rem;
  --fs-h2: 1.625rem;
  --fs-title: 1rem;
  --fs-body: 0.875rem;
  --fs-meta: 0.75rem;

  /* Shape */
  --radius-card: 14px;
  --radius-pill: 999px;
  --shadow-card: 0 4px 16px rgba(46, 10, 16, 0.08);

  /* Layout */
  --container: 1200px;
  --section-pad: 56px;
  --gap: 20px;
}
```

---

## 10. Do and Don't

**Do**
- Use orange for exactly one primary action per section.
- Keep cards structurally consistent: image/avatar, title, meta, action.
- Alternate light and dark sections.
- Left-align section titles.

**Don't**
- Introduce blue, green, or purple UI colors.
- Use square-cornered buttons or inputs.
- Put heavy shadows on dark surfaces.
- Mix more than one typeface family.
