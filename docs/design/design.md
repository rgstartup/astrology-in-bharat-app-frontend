# design.md

Design system reference for this project.

**References**
- **Airbnb** → UX: warmth, generous whitespace, rounded cards, image-first layouts, friendly microcopy, clear primary action per screen.
- **Intercom** → Contrast: confident dark text on light surfaces, strong dark/light section alternation, crisp borders, unambiguous interactive states.

**Brand colors**
- **Primary:** Orange
- **Secondary:** Brown

---

## 1. Design Principles

1. **One clear action per screen.** A single orange primary button; everything else is secondary or tertiary. *(Airbnb)*
2. **Contrast first.** Body text is always dark brown/near-black on light surfaces. Orange is never used for small text on white. *(Intercom)*
3. **Warm, not loud.** Cream surfaces and brown neutrals keep orange from feeling harsh.
4. **Content over chrome.** Large imagery, minimal borders, soft shadows. *(Airbnb)*
5. **Accessible by default.** WCAG AA minimum (4.5:1 text, 3:1 UI components and large text); target AAA for body copy.
6. **Predictable states.** Hover, focus, active, disabled and error are always visibly distinct.

---

## 2. Color

### 2.1 Primary: Orange

| Token | Hex | Usage |
|---|---|---|
| `orange-50` | `#FFF4EB` | Tinted backgrounds, selected rows |
| `orange-100` | `#FFE4CC` | Hover tint, badges |
| `orange-200` | `#FFC999` | Borders on tinted areas |
| `orange-300` | `#FFA85C` | Illustrations, decorative |
| `orange-400` | `#FF8A2B` | Highlights, charts |
| `orange-500` | `#F97316` | **Brand / primary button fill (with dark text)** |
| `orange-600` | `#E8590C` | Hover on primary |
| `orange-700` | `#C2410C` | **Accessible orange for text/links/icons on light; primary button fill with white text** |
| `orange-800` | `#9A3412` | Pressed state |
| `orange-900` | `#7C2D12` | Dark-surface accents |

### 2.2 Secondary: Brown

| Token | Hex | Usage |
|---|---|---|
| `brown-50` | `#FBF6F1` | Subtle page backgrounds |
| `brown-100` | `#F3E7DB` | Cards on cream, dividers |
| `brown-200` | `#E3CDB5` | Borders |
| `brown-300` | `#C9A57F` | Disabled accents |
| `brown-400` | `#A97C50` | Icons (decorative) |
| `brown-500` | `#8A5A33` | Secondary icons |
| `brown-600` | `#6B3F1F` | **Secondary button fill / headings** |
| `brown-700` | `#52301A` | Hover on secondary |
| `brown-800` | `#3B2212` | Dark sections |
| `brown-900` | `#2B1608` | **Primary text, dark section background** |

### 2.3 Neutrals and surfaces

| Token | Hex | Usage |
|---|---|---|
| `surface-page` | `#FFFFFF` | Default background |
| `surface-cream` | `#FFF8F1` | Alternate sections, warm background |
| `surface-card` | `#FFFFFF` | Cards (with border or shadow) |
| `surface-dark` | `#2B1608` | Intercom-style dark sections |
| `border-default` | `#E3CDB5` | Inputs, cards |
| `border-strong` | `#8A5A33` | Focused/active outlines (non-text 3:1+) |
| `text-primary` | `#2B1608` | Headings and body |
| `text-secondary` | `#6B3F1F` | Supporting text |
| `text-muted` | `#7A5A40` | Captions (large or non-essential only) |
| `text-on-dark` | `#FFF8F1` | Text on `surface-dark` |
| `text-on-orange` | `#2B1608` | Text on `orange-500` |
| `text-on-orange-strong` | `#FFFFFF` | Text on `orange-700` |

### 2.4 Semantic

| Role | Fill | Text/Icon on light |
|---|---|---|
| Success | `#E6F4EA` | `#17612E` |
| Warning | `#FFF3CD` | `#7A4A00` |
| Error | `#FDE8E8` | `#B42318` |
| Info | `#E8F0FE` | `#1D4ED8` |

### 2.5 Contrast reference (approximate, verify with a checker before shipping)

| Pair | Ratio | Passes |
|---|---|---|
| `#2B1608` on `#FFFFFF` | ~17:1 | AAA |
| `#2B1608` on `#FFF8F1` | ~16:1 | AAA |
| `#6B3F1F` on `#FFFFFF` | ~9:1 | AAA |
| `#2B1608` on `#F97316` | ~6:1 | AA |
| `#FFFFFF` on `#C2410C` | ~5.2:1 | AA |
| `#C2410C` on `#FFFFFF` (text/links) | ~5.2:1 | AA |
| `#FFF8F1` on `#2B1608` | ~16:1 | AAA |
| `#FFFFFF` on `#F97316` | ~2.8:1 | **Fails**, never use |
| `#F97316` text on `#FFFFFF` | ~2.8:1 | **Fails**, decoration only |

**Rules**
- Never place white text on `orange-500` or lighter. Use dark brown text, or move to `orange-700`.
- Orange text on white must use `orange-700` or darker.
- Dark sections use `brown-900` with cream text and `orange-400/500` accents.

---

## 3. Typography

**Font stack**
```
--font-sans: "Inter", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif;
--font-display: "Inter", system-ui, sans-serif;   /* swap for a friendlier display face if desired */
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
```

| Style | Size / Line height | Weight | Letter spacing | Color |
|---|---|---|---|---|
| Display | 56 / 64 | 700 | -0.02em | `brown-900` |
| H1 | 40 / 48 | 700 | -0.015em | `brown-900` |
| H2 | 32 / 40 | 700 | -0.01em | `brown-900` |
| H3 | 24 / 32 | 600 | 0 | `brown-900` |
| H4 | 20 / 28 | 600 | 0 | `brown-900` |
| Body L | 18 / 28 | 400 | 0 | `brown-900` |
| Body | 16 / 24 | 400 | 0 | `brown-900` |
| Body S | 14 / 20 | 400 | 0 | `brown-600` |
| Caption | 12 / 16 | 500 | 0.01em | `text-muted` |
| Button | 16 / 24 | 600 | 0 | per button |
| Overline | 12 / 16 | 700 | 0.08em, uppercase | `orange-700` |

Mobile: scale Display to 40/48, H1 to 32/40, H2 to 26/34.
Max line length for reading text: **65–75 characters**.

---

## 4. Spacing, Layout, Shape

**Spacing scale (4px base)**
`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`

**Grid**
- Container max-width: `1200px` (content), `1440px` (full-bleed media)
- Columns: 12 desktop, 8 tablet, 4 mobile
- Gutters: 24px desktop, 16px mobile
- Page side padding: 24px desktop, 16px mobile
- Section vertical padding: 96px desktop, 64px mobile

**Breakpoints**
`sm 640px · md 768px · lg 1024px · xl 1280px`

**Radius**
| Token | Value | Use |
|---|---|---|
| `radius-sm` | 8px | Inputs, tags |
| `radius-md` | 12px | Buttons, small cards |
| `radius-lg` | 16px | Cards, modals |
| `radius-xl` | 24px | Hero media, feature panels |
| `radius-full` | 9999px | Pills, avatars |

**Elevation**
```
--shadow-sm: 0 1px 2px rgba(43, 22, 8, 0.08);
--shadow-md: 0 4px 12px rgba(43, 22, 8, 0.10);
--shadow-lg: 0 12px 32px rgba(43, 22, 8, 0.14);
```

---

## 5. Components

### 5.1 Buttons

| Variant | Background | Text | Border | Hover | Pressed |
|---|---|---|---|---|---|
| **Primary** | `orange-500` | `brown-900` | none | `orange-600` | `orange-700` |
| **Primary (strong)** | `orange-700` | `#FFFFFF` | none | `orange-800` | `orange-900` |
| **Secondary** | `brown-600` | `#FFFFFF` | none | `brown-700` | `brown-800` |
| **Outline** | transparent | `brown-900` | 1.5px `brown-900` | `brown-50` fill | `brown-100` fill |
| **Ghost** | transparent | `orange-700` | none | `orange-50` fill | `orange-100` fill |
| **On dark** | `orange-500` | `brown-900` | none | `orange-400` | `orange-300` |

- Height: 48px default, 40px compact, 56px large. Min touch target 44×44px.
- Padding: 0 24px. Radius: `radius-md`.
- Disabled: `brown-100` fill, `#8A7766` text, no shadow. Never rely on opacity alone.
- Loading: spinner replaces label, width stays fixed.
- Only **one** primary button per view.

### 5.2 Inputs

- Height 48px, radius `radius-sm`, border 1px `border-default`, background white.
- Label above the field (14px, weight 600, `brown-900`). Never placeholder-only labels.
- Hover: border `brown-400`. Focus: 2px `orange-700` outline with 2px offset.
- Error: border `#B42318`, message below with an icon, text `#B42318`.
- Helper text 14px `brown-600`.

### 5.3 Cards *(Airbnb-style)*

- Background white, radius `radius-lg`, `shadow-sm` or 1px `brown-100` border.
- Image on top, 4:3 or 3:2, radius `radius-lg` on image corners.
- Title 18/24 weight 600, meta 14/20 `brown-600`, price/key figure weight 700.
- Hover: `shadow-md`, translateY(-2px), 150ms ease-out.
- Entire card is one click target; avoid nested competing links.

### 5.4 Navigation

- Top bar: white, 72px height, 1px `brown-100` bottom border, sticky.
- Links: 16px weight 500 `brown-900`; active shows 2px `orange-700` underline.
- Primary CTA at the right using the Primary button (compact).
- Mobile: bottom tab bar (5 items max) with icon + label; active item uses `orange-700`.

### 5.5 Dark sections *(Intercom-style contrast)*

- Alternate light and dark bands to create rhythm: `white → cream → brown-900 → white`.
- Dark band: background `brown-900`, headings `#FFF8F1`, body `#E3CDB5`, accents `orange-400`.
- Use a hard edge or subtle 1px `brown-700` divider rather than gradients between bands.

### 5.6 Badges and tags

- Pill radius, 12px/16px, weight 600, padding 4px 10px.
- Default: `orange-100` fill + `orange-900` text. Neutral: `brown-100` fill + `brown-800` text.

### 5.7 Modals and toasts

- Modal: radius `radius-xl`, `shadow-lg`, backdrop `rgba(43, 22, 8, 0.6)`, max width 560px.
- Toast: `brown-900` background, cream text, orange action link, bottom-center, auto-dismiss 5s (not for errors).

### 5.8 Tables and lists

- Header row: `brown-50` fill, 12px overline text `brown-600`.
- Row divider: 1px `brown-100`. Hover row: `orange-50`. Selected: `orange-100` with 3px `orange-700` left bar.

---

## 6. Iconography and Imagery

- Icon style: 24px grid, 1.5–2px stroke, rounded caps and joins (Lucide or Phosphor Regular).
- Icon color: `brown-900` default, `orange-700` for active or emphasis.
- Photography: warm, natural light, real people and places. Large and prominent. *(Airbnb)*
- Illustration: flat shapes using orange and brown palettes plus cream; avoid gradients.
- Always provide alt text; decorative images use `alt=""`.

---

## 7. Motion

| Token | Value | Use |
|---|---|---|
| `duration-fast` | 120ms | Hover, color changes |
| `duration-base` | 200ms | Buttons, cards, dropdowns |
| `duration-slow` | 320ms | Modals, page transitions |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Elements appearing |
| `ease-exit` | `cubic-bezier(0.3, 0, 1, 1)` | Elements leaving |

- Respect `prefers-reduced-motion`: replace movement with simple fades.
- No motion longer than 400ms for UI feedback.

---

## 8. UX Patterns *(Airbnb-inspired)*

1. **Progressive disclosure.** Show essentials first; reveal advanced options behind "Show more" or steps.
2. **Smart defaults.** Pre-fill what is known; reduce typing.
3. **Step-based flows.** One question or decision per step with a visible progress indicator and a persistent back action.
4. **Immediate feedback.** Inline validation on blur, optimistic updates, skeleton loaders instead of blank screens.
5. **Search as the hero.** Prominent, simple, pill-shaped search with clear grouping of filters.
6. **Trust cues.** Ratings, verified badges, and clear pricing with no hidden fees.
7. **Friendly microcopy.** Plain language, active voice, human tone ("Something went wrong. Let's try that again.").
8. **Empty states.** Illustration + one-sentence explanation + a single primary action.
9. **Mobile first.** Thumb-reachable actions, bottom sheets for filters, sticky bottom CTA on checkout-style screens.

## 9. Contrast Patterns *(Intercom-inspired)*

1. Big, bold headings in near-black brown; supporting text one step lighter but still AA+.
2. Alternate section backgrounds to separate content groups instead of relying on lines.
3. Colored accent used sparingly: one orange element per section draws the eye.
4. Product screenshots and UI mockups sit on cream or dark bands with strong shadow for depth.
5. Clear hierarchy: size and weight changes, not color alone.
6. Interactive elements always have a visible boundary or fill (never text-only in orange on white at small sizes).

---

## 10. Accessibility Checklist

- [ ] Text contrast ≥ 4.5:1 (≥ 3:1 for 18px+ or 14px+ bold)
- [ ] UI component and focus indicator contrast ≥ 3:1
- [ ] Visible focus ring on every interactive element (2px `orange-700`, 2px offset)
- [ ] Information never conveyed by color alone (add icon or text)
- [ ] Touch targets ≥ 44×44px
- [ ] Full keyboard navigation and logical tab order
- [ ] Semantic HTML landmarks, labeled form fields, `aria-live` for toasts and errors
- [ ] Reduced-motion and 200% zoom supported
- [ ] Dark band text pairs verified (cream on brown-900)

---

## 11. Design Tokens (CSS)

```css
:root {
  /* Primary: Orange */
  --orange-50: #FFF4EB;
  --orange-100: #FFE4CC;
  --orange-200: #FFC999;
  --orange-300: #FFA85C;
  --orange-400: #FF8A2B;
  --orange-500: #F97316;
  --orange-600: #E8590C;
  --orange-700: #C2410C;
  --orange-800: #9A3412;
  --orange-900: #7C2D12;

  /* Secondary: Brown */
  --brown-50: #FBF6F1;
  --brown-100: #F3E7DB;
  --brown-200: #E3CDB5;
  --brown-300: #C9A57F;
  --brown-400: #A97C50;
  --brown-500: #8A5A33;
  --brown-600: #6B3F1F;
  --brown-700: #52301A;
  --brown-800: #3B2212;
  --brown-900: #2B1608;

  /* Surfaces and text */
  --surface-page: #FFFFFF;
  --surface-cream: #FFF8F1;
  --surface-dark: var(--brown-900);
  --text-primary: var(--brown-900);
  --text-secondary: var(--brown-600);
  --text-muted: #7A5A40;
  --text-on-dark: #FFF8F1;
  --border-default: var(--brown-200);

  /* Semantic */
  --success: #17612E;
  --warning: #7A4A00;
  --error: #B42318;
  --info: #1D4ED8;

  /* Shape and elevation */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --shadow-sm: 0 1px 2px rgba(43, 22, 8, 0.08);
  --shadow-md: 0 4px 12px rgba(43, 22, 8, 0.10);
  --shadow-lg: 0 12px 32px rgba(43, 22, 8, 0.14);

  /* Type */
  --font-sans: "Inter", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif;
}
```

### Tailwind snippet

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        orange: {
          50: '#FFF4EB', 100: '#FFE4CC', 200: '#FFC999', 300: '#FFA85C', 400: '#FF8A2B',
          500: '#F97316', 600: '#E8590C', 700: '#C2410C', 800: '#9A3412', 900: '#7C2D12',
        },
        brown: {
          50: '#FBF6F1', 100: '#F3E7DB', 200: '#E3CDB5', 300: '#C9A57F', 400: '#A97C50',
          500: '#8A5A33', 600: '#6B3F1F', 700: '#52301A', 800: '#3B2212', 900: '#2B1608',
        },
        cream: '#FFF8F1',
      },
      borderRadius: { sm: '8px', md: '12px', lg: '16px', xl: '24px' },
      boxShadow: {
        sm: '0 1px 2px rgba(43,22,8,0.08)',
        md: '0 4px 12px rgba(43,22,8,0.10)',
        lg: '0 12px 32px rgba(43,22,8,0.14)',
      },
      fontFamily: { sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'] },
    },
  },
};
```

---

## 12. Do / Don't

| Do | Don't |
|---|---|
| Use `orange-500` fills with dark brown text | Put white text on `orange-500` |
| Use `orange-700` for orange links and small text | Use `orange-500` text on white |
| Keep one primary button per view | Stack several orange buttons together |
| Alternate cream, white, and dark brown bands | Use pure black or cool grays that clash with the warm palette |
| Use generous whitespace and rounded corners | Cram content with hard 90° edges and heavy borders |
| Pair color with icons/text for status | Rely on color alone |

---

## 13. Maintenance

- Update tokens here first, then in code.
- Re-verify contrast whenever a color value changes.
- Document any new component with: purpose, anatomy, variants, states, accessibility notes.
