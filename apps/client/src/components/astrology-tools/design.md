---
name: Astrology Site Design System
version: 1.0
description: >
  Warm, photo-and-illustration-forward astrology experience. Airbnb's
  approachable card-based browsing and generous whitespace, combined with
  Intercom's friendly, conversational, editorial product feel.
---

# Design System: Astrology Site

## 1. Design Intent

**One line:** *A friendly guide to the sky*, not a mystical black box.

We want people to feel welcomed, curious, and in control. Most astrology
products lean on purple glitter, dense jargon, and cluttered charts. We do the
opposite: calm, warm, human, and easy to scan.

### What we borrow

| From Airbnb | From Intercom |
|---|---|
| Large, rounded, image-led cards | Friendly, plain-spoken, editorial headlines |
| Generous whitespace and calm rhythm | Conversational UI (chat-style guidance, bubbles) |
| Pill-shaped primary search/entry bar | Soft illustrations and product-in-context visuals |
| Soft, layered shadows (never harsh) | Confident, simple CTAs with clear hierarchy |
| Warm neutral palette with one bold accent | Clean docs-like reading experience for long content |

### What we add (astrology-specific)

A deep "night sky" mode used sparingly for hero moments and birth-chart views,
gold star accents, and element colors for zodiac grouping.

### What we avoid

- Neon purple gradients
- Clip-art zodiac wheels
- Parallax star-field backgrounds on every page
- All-caps mystical fonts
- Fear-based language

## 2. Principles

1. **Warm first, cosmic second.** Default is cream and white. Night mode is a
   treat for moments of depth, not the base.
2. **Cards are the unit.** Signs, readings, articles, astrologers, and reports
   are all cards with one consistent anatomy.
3. **Talk like a person.** UI copy and the AI/astrologer chat feel like a
   thoughtful friend, not a horoscope column.
4. **Progressive depth.** Show a simple answer (Sun/Moon/Rising) first; reveal
   houses, aspects, and degrees on demand.
5. **One accent per screen.** Solar Orange is the action color. Gold is for delight.
   Lunar blue is for links, focus, and chat. Never compete.

## 3. Color Usage

- **Backgrounds:** `cream` for pages, `surface` for cards, `sand` for alternating
  sections and neutral chips.
- **Text:** `ink` for headings and body, `ink-secondary` for supporting text,
  `ink-tertiary` for captions and placeholders only (not essential info).
- **Primary action:** `primary` fill with white text. One primary button per view.
- **Links, focus rings, selected states, user chat bubbles:** `lunar`.
- **Gold:** star ratings, premium badges, "today's highlight," small sparkles.
  Never as a text color on light backgrounds (fails contrast).
- **Night sections:** `night` background, `night-raised` cards, `ink-on-night`
  text. Use for: home hero, birth-chart canvas, compatibility reveal, footer
  (optional).
- **Elements:** Fire, Earth, Air, Water colors are used for small tags, chart
  glyph tints, and icon backgrounds at 12% opacity. Not for large fills.
- **Contrast:** all body text must hit WCAG AA (4.5:1). Verify `primary` on white
  and `gold` usage before shipping; darken if needed.

## 4. Typography

- **Display (Fraunces):** headlines and big editorial moments. Soft, warm serif
  gives the "wise but friendly" tone (Intercom-style editorial, not Airbnb's
  geometric sans).
- **UI (DM Sans):** everything else. Clean geometric sans for Airbnb-like clarity.
- **Mono:** degrees and coordinates only (e.g., `12°34′ Scorpio`).

| Role | Font | Size / Line | Weight |
|---|---|---|---|
| Display XL (hero) | Fraunces | 64 / 68 | 600 |
| H1 | Fraunces | 44 / 50 | 600 |
| H2 | Fraunces | 32 / 40 | 600 |
| H3 | DM Sans | 22 / 30 | 700 |
| Body L | DM Sans | 18 / 28 | 400 |
| Body | DM Sans | 16 / 26 | 400 |
| Small | DM Sans | 14 / 20 | 400 |
| Caption / Label | DM Sans | 12 / 16 | 600, +2% tracking |

Mobile: Display XL 40/44, H1 32/38, H2 26/32. Sentence case everywhere. Never
set body text in all caps. Max line length for reading: 68 characters.

## 5. Layout and Spacing

- 8px base grid. Use the spacing scale only.
- Content max-width **1200px**; reading content **720px**.
- Page gutters: 24px mobile, 40px tablet, 80px desktop.
- Section vertical padding: 64px mobile, 96px desktop.
- Card grids: 1 col mobile, 2 col tablet, 3-4 col desktop, 24px gap.
- Be generous. When in doubt, add space, not borders.

## 6. Shape, Elevation, Borders

- **Radii:** inputs and buttons `md` (12px) or `pill`; cards `lg` (20px); hero
  images and modals `xl` (28px).
- **Shadows (light):**
  - `shadow-1`: `0 1px 2px rgba(31,27,46,.06), 0 2px 8px rgba(31,27,46,.06)`
  - `shadow-2` (hover/popover): `0 6px 20px rgba(31,27,46,.12)`
  - `shadow-3` (modal): `0 16px 48px rgba(31,27,46,.18)`
- **Night mode:** no shadows; use 1px `night-border` and slight glow
  `0 0 0 1px rgba(232,176,75,.2)` for emphasis.
- **Borders:** 1px `border`. Prefer shadow or background shift over heavy borders.

## 7. Components

### Primary search / entry bar (Airbnb-style)

Large pill, `surface` fill, `shadow-1`, 64px tall on desktop. Segments:
**Sign or name** | **Birth date** | **Birth time** | **Place** | round `primary`
search/arrow button. Collapses to a single "Start your chart" pill on mobile
that opens a full-screen stepper.

### Buttons

- **Primary:** `primary` fill, white text, 48px tall, `md` radius or pill,
  weight 700. Hover `primary-hover`. Pressed: scale 0.98.
- **Secondary:** `surface` fill, 1px `ink` border, ink text.
- **Tertiary/ghost:** no border, `lunar` text, underline on hover.
- **On night:** primary stays rose; secondary becomes transparent with
  `night-border` and light text.
- Disabled: 40% opacity, no shadow. Loading: inline spinner, label stays.

### Cards (signs, readings, articles, astrologers)

Anatomy: image or illustration (4:3 or 1:1) with `lg` radius, then title (H3),
one-line meta (`ink-secondary`), optional tag chips, optional action. Hover:
`shadow-2`, image scales 1.03. Whole card is clickable. Save/favorite heart
top-right of image (Airbnb-style).

### Zodiac sign card

Illustration or glyph on an element-tinted background (12% element color),
sign name, date range, element + modality chips (e.g., "Fire · Cardinal").

### Chips and tags

Pill, `sand` fill, 14px text. Element chips use element color at 12% fill with
a darker text variant. Selected: `ink` fill, white text.

### Daily reading module

Date header, sign selector (horizontal scroll of pill chips), summary in
Body L, then 3 small cards: Love, Career, Energy with 1-5 gold stars. "Read
full reading" is a ghost link.

### Chat guide (Intercom-style)

Floating launcher bottom-right: 56px circle, `lunar` fill, white star/chat icon.
Panel: 380 x 600px desktop, full-screen mobile, `xl` radius, `shadow-3`.
- Header: avatar + name ("Stella, your guide") + status dot.
- Guide bubbles: `sand` fill, `ink` text, 16px radius with small corner.
- User bubbles: `lunar` fill, white text.
- Quick-reply chips under guide messages (pill, 1px `lunar` border).
- Typing indicator: three dots, gentle pulse.
- Inline rich replies: mini chart card, sign card, or article link preview.
- Always show a "Talk to a human astrologer" escape hatch.

### Birth chart view

`night` canvas, thin 1px lines in `night-border`, planet glyphs in
`ink-on-night`, aspect lines colored by type (harmonious: `air`; challenging:
`fire`; neutral: `gold`). Side panel (light card) explains the selected
planet or house in plain language. Toggle: "Simple / Detailed."

### Compatibility

Two-person input pills, then a reveal card on `night` with a large gold
score ring and 3 plain-language takeaways below on a light card.

### Forms

Floating or top labels, 52px inputs, `md` radius, 1px `border`; focus: 2px
`lunar` ring. Place and time pickers show helper text ("Don't know your birth
time? Try noon, with a lighter reading"). Inline validation, never alerts.

### Navigation

- Top bar: logo left, links center (Today, Birth Chart, Compatibility, Learn),
  "Sign in" + primary "Get my chart" right. 72px tall, sticky, background
  `cream` with 1px bottom border after scroll.
- Mobile: bottom tab bar (Today, Chart, Match, Learn, Profile).
- Footer: `night` background, 4 link columns, newsletter pill input.

### Modals, toasts, empty states

Modals use `xl` radius with a soft backdrop (`rgba(20,17,43,.5)`). Toasts
bottom-center, `ink` fill, white text. Empty states pair a small illustration
with a friendly one-line prompt and one action.

## 8. Imagery and Illustration

- **Illustration style:** flat, soft-grain shapes, rounded forms, limited
  palette from this system plus gold highlights. Friendly figures, moons,
  suns, and constellations drawn with simple strokes (Intercom-like warmth).
- **Photography:** real people, natural light, diverse, candid moments
  (reading outside, journaling, gathering). Airbnb-like human authenticity.
  Avoid generic crystal-ball stock shots.
- **Constellations/stars:** thin 1.5px lines, small gold dots. Use as
  subtle decoration on night sections only, never behind body text.
- **Icons:** 24px, 1.75px rounded stroke, `ink` default. Planet and zodiac
  glyphs use a consistent custom set.

## 9. Motion

- Durations: micro 150ms, standard 250ms, large 400ms. Easing:
  `cubic-bezier(.2, .8, .2, 1)`.
- Hover lifts, card image zoom, chip selection, chat bubble entrance
  (fade + 8px rise), gentle star twinkle on night hero (very subtle).
- Chart reveal: planets animate into place once, staggered 60ms.
- Respect `prefers-reduced-motion`: disable twinkle, parallax, and staggers.

## 10. Voice and Content

- Warm, curious, plain. Like a smart friend who happens to love astrology.
- Use "you" and "your." Short sentences. Explain jargon on first use
  ("Your Rising sign, the way others first see you").
- Frame guidance as reflection and possibility, never certainty or fear.
  Say "this may be a good time to…" not "you will…".
- Headlines can be gently poetic; buttons and labels stay literal.
- Examples: "Get my chart" (not "Unlock cosmic destiny"), "Today in your sky,"
  "Why this matters."
- Add a light disclaimer where relevant: astrology is for reflection and
  entertainment, not medical, legal, or financial advice.

## 11. Page Patterns

- **Home:** night hero with headline + entry pill, then light sections:
  "Today's sky" card strip, "How it works" in 3 steps, featured astrologers,
  learn articles, chat guide CTA, testimonials, footer.
- **Sign detail:** hero illustration, quick facts row (element, modality,
  ruling planet), tabbed content (Overview, Love, Career, Compatibility).
- **Learn/blog:** 720px reading column, large serif headline, inline
  illustrations, sticky "Get my chart" side card on desktop.
- **Profile:** saved charts as cards, favorite signs, reading history.

## 12. Accessibility

- WCAG 2.2 AA minimum; touch targets at least 44x44px.
- Visible focus ring (2px `lunar` + 2px offset) on every interactive element.
- Never rely on color alone: element and aspect meanings also use labels/icons.
- Charts have a text alternative (table of placements) and keyboard navigation.
- Chat panel is a labeled dialog with focus trap and Esc to close.
- Support light content scaling to 200% and dark/night preference where sensible.

## 13. Responsive Breakpoints

`sm 480` · `md 768` · `lg 1024` · `xl 1280`. Mobile-first. Card grids reflow,
search pill collapses to stepper, nav becomes bottom tabs, chat goes full-screen.

## 14. Implementation Tokens (CSS)

```css
:root {
  --cream: #FFFBF5;
  --surface: #FFFFFF;
  --sand: #F6EFE6;
  --border: #E8E0D6;
  --night: #14112B;
  --night-raised: #1E1B4B;
  --night-border: #2E2A63;
  --ink: #1F1B2E;
  --ink-2: #5E5870;
  --ink-3: #8A849A;
  --ink-on-night: #F4F1FF;
  --primary: #C2410C;
  --primary-hover: #9A3412;
  --primary-soft: #FFF1E6;
  --lunar: #4B5FE8;
  --lunar-soft: #E9ECFD;
  --gold: #E8B04B;
  --gold-soft: #FFF4DC;
  --fire: #E5484D;
  --earth: #6B8F5E;
  --air: #5BA7D6;
  --water: #5B6FD6;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-pill: 999px;

  --shadow-1: 0 1px 2px rgba(31,27,46,.06), 0 2px 8px rgba(31,27,46,.06);
  --shadow-2: 0 6px 20px rgba(31,27,46,.12);
  --shadow-3: 0 16px 48px rgba(31,27,46,.18);

  --font-display: "Fraunces", Georgia, serif;
  --font-ui: "DM Sans", -apple-system, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --ease: cubic-bezier(.2, .8, .2, 1);
}
```

## 15. Do and Don't

**Do**
- Lead with a clear action and a calm, spacious layout.
- Use real imagery and consistent card anatomy.
- Keep night mode for moments that deserve depth.
- Explain astrology terms in plain language.

**Don't**
- Stack multiple accent colors or gradients on one screen.
- Put body text over star-field imagery.
- Use more than one primary button per view.
- Use fear-based or deterministic wording.
- Copy Airbnb or Intercom logos, illustrations, or proprietary fonts; this
  system takes inspiration only.

## 16. Notes for AI Coding Agents

When generating UI for this project: use the tokens above, default to
`cream` backgrounds with `surface` cards, use Fraunces only for headings,
keep a single primary action per view, build mobile-first, include the chat
launcher on all public pages, and prefer composing from the components in
Section 7 over inventing new patterns.