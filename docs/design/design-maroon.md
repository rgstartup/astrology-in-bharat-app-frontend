# Astrology in Bharat --- Design System

> **Theme:** Light-first\
> **Brand character:** Premium, contemporary, trustworthy, distinctly
> Indian\
> **UI foundation:** Mantine + CSS Modules\
> **Primary brand color:** Dark Garnet `#6E0505`\
> **Accent color:** Carrot Orange `#F9A03F`

------------------------------------------------------------------------

## 1. Purpose

This document defines the visual language and implementation rules for
the Astrology in Bharat frontend. It is the shared source of truth for
design decisions across pages, features, and reusable components.

The interface should feel premium and modern while retaining a
recognizable Indian identity. It should be calm, clear, accessible, and
easy to use---not ornate, cluttered, or dependent on generic dashboard
patterns.

**Default appearance is light theme.** Do not introduce a dark theme
unless it is explicitly requested.

## 2. Brand foundations

### 2.1 Core brand colors

  -----------------------------------------------------------------------
  Token                   Value                   Role
  ----------------------- ----------------------- -----------------------
  `brand-garnet`          `#6E0505`               Primary brand and
                                                  interaction color

  `brand-pitch-black`     `#0A0000`               Deep contrast; use
                                                  sparingly

  `brand-jet-black`       `#162521`               Primary text and strong
                                                  contrast

  `brand-white`           `#FFFFFF`               Main application
                                                  background and content
                                                  surfaces

  `brand-carrot`          `#F9A03F`               Secondary accent and
                                                  visual highlights
  -----------------------------------------------------------------------

These five values are the canonical brand colors. Do not alter them,
reinterpret them, or replace them with approximate colors.

### 2.2 Color hierarchy

Use the colors with deliberate visual weight:

1.  **White** establishes the clean, light foundation.
2.  **Jet Black** provides readable typography and contrast.
3.  **Dark Garnet** establishes brand identity and marks important
    actions.
4.  **Carrot Orange** draws attention to selected highlights.
5.  **Pitch Black** is reserved for occasional deep-contrast
    applications.

Garnet is the primary action color. Orange is an accent, not a competing
primary color.

### 2.3 Usage rules

**Dark Garnet** - Primary buttons and important calls to action. -
Active navigation indicators and selected states. - Important links and
brand marks. - Focus and interaction treatments where appropriate. - Use
white text on the canonical garnet background.

**Carrot Orange** - Small highlights, indicators, icons, progress
details, and promotional emphasis. - Occasional decorative details that
reinforce the brand. - Use dark text on orange backgrounds. - Do not use
it as the default background for large sections or every primary button.

**Jet Black** - Headings, body text, navigation labels, and important
content. - Prefer it over pitch black for normal text.

**White** - Main page background, cards, dialogs, forms, and content
surfaces. - Keep the default canvas pure white; do not substitute cream,
ivory, beige, or warm white.

**Pitch Black** - Use sparingly for deep contrast or specific visual
treatments. - It is not the default light-theme text or surface color.

## 3. Light-theme design tokens

Use these semantic tokens consistently. If an existing application token
system is present, map these values into it rather than creating a
parallel system.

### 3.1 Surfaces

  ---------------------------------------------------------------------------
  Token                       Value                   Usage
  --------------------------- ----------------------- -----------------------
  `--app-background`          `#FFFFFF`               Main application canvas

  `--app-surface`             `#FFFFFF`               Cards, dialogs, inputs

  `--app-surface-secondary`   `#F5F6F5`               Subtle grouped sections

  `--app-surface-tertiary`    `#ECEFED`               Nested or emphasized
                                                      neutral areas

  `--app-border`              `#E5E9E6`               Default borders and
                                                      separators
  ---------------------------------------------------------------------------

### 3.2 Text

  Token                    Value       Usage
  ------------------------ ----------- ---------------------------------
  `--app-text`             `#162521`   Main headings and body text
  `--app-text-secondary`   `#58665F`   Supporting text
  `--app-text-muted`       `#7D8983`   Hints and low-emphasis metadata

Do not use muted text for essential instructions, form labels, or
critical information.

### 3.3 Brand and interaction

  Token                   Value       Usage
  ----------------------- ----------- -----------------------------------
  `--app-primary`         `#6E0505`   Primary actions and active states
  `--app-primary-hover`   `#490303`   Hover treatment
  `--app-accent`          `#F9A03F`   Highlights and accents

### 3.4 Semantic status colors

Brand colors must not replace semantic status colors.

  Token             Suggested value   Usage
  ----------------- ----------------- ----------------------------------------
  `--app-success`   `#26734D`         Successful actions and positive status
  `--app-error`     `#B42318`         Errors and destructive validation
  `--app-warning`   `#9A5B00`         Warnings requiring attention
  `--app-info`      `#245B8F`         Informational feedback

Check contrast for each actual foreground/background pairing. Never
communicate status through color alone.

## 4. Palette construction

Mantine palettes contain ten shades, from lightest to darkest. Use the
following palettes as the initial design-system ramps. The canonical
brand values must remain unchanged at the specified shade.

### Garnet

``` ts
[
  '#FBEAEA',
  '#F5CCCC',
  '#EBA0A0',
  '#DE7373',
  '#CF4545',
  '#B92727',
  '#951010',
  '#6E0505',
  '#490303',
  '#260101',
]
```

The exact brand garnet is `garnet[7]`.

### Carrot

``` ts
[
  '#FFF4E7',
  '#FFE5C7',
  '#FFD5A2',
  '#FFC17A',
  '#FFB15C',
  '#FFA044',
  '#F9A03F',
  '#D98025',
  '#A95E17',
  '#713D0D',
]
```

The exact brand orange is `carrot[6]`.

### Jet

``` ts
[
  '#E9EFEC',
  '#CFDAD5',
  '#B1C2BA',
  '#8CA49A',
  '#668578',
  '#425F53',
  '#294438',
  '#162521',
  '#101B18',
  '#09110F',
]
```

The exact brand jet is `jet[7]`.

**Important:** These ramps are implementation palettes, not permission
to use every shade indiscriminately. Prefer semantic tokens and
established component variants. Revisit ramp contrast with accessibility
testing before treating every shade as a text color.

## 5. Typography

### 5.1 Typeface

Use **Inter** as the default interface typeface, with a suitable system
sans-serif fallback.

``` css
font-family: Inter, ui-sans-serif, system-ui, sans-serif;
```

### 5.2 Hierarchy

-   Page titles: clear, prominent, usually semibold or bold.
-   Section headings: semibold; establish hierarchy without oversized
    type.
-   Body: regular weight with comfortable line height.
-   Labels: medium weight and concise.
-   Supporting text: secondary or muted neutral.
-   Numeric and financial information: align consistently and use
    tabular numerals where useful.

Avoid excessive uppercase text, decorative fonts, arbitrary font-size
jumps, and long blocks of tightly spaced copy.

## 6. Layout and spacing

Use a consistent spacing scale:

  Token      Value
  ------- --------
  `xs`       `8px`
  `sm`      `12px`
  `md`      `16px`
  `lg`      `24px`
  `xl`      `32px`

Use spacing to establish grouping and hierarchy. Align page headings,
section content, and related controls consistently.

Prefer readable content widths over stretching every section edge to
edge. Use responsive grids and allow layouts to adapt naturally to
available space.

Do not wrap every content group in a card. Whitespace, typography,
dividers, and background changes are valid layout tools.

## 7. Shape, borders, and elevation

### 7.1 Radius

  Token      Value
  ------- --------
  `xs`       `4px`
  `sm`       `6px`
  `md`      `10px`
  `lg`      `14px`
  `xl`      `20px`

Use the radius scale consistently. Avoid making every control
pill-shaped.

### 7.2 Borders

-   Use subtle neutral borders for default surfaces.
-   Use garnet borders for meaningful selected or active states.
-   Avoid orange borders as generic decoration.
-   Do not add borders where spacing or surface contrast already
    provides sufficient separation.

### 7.3 Shadows

-   Keep shadows subtle and purposeful.
-   Prefer borders and surface contrast for ordinary cards.
-   Reserve stronger elevation for overlays, menus, popovers, and
    dialogs.
-   Avoid heavy, blurry, or layered shadows.

## 8. Component design rules

### 8.1 Buttons

**Primary** - Garnet background with white text. - Clear action label. -
Consistent height, radius, and horizontal padding. - Defined hover,
active, focus, loading, and disabled states.

**Secondary** - White or neutral surface. - Garnet text. - Subtle
border.

**Tertiary / subtle** - Transparent background. - Garnet text or icon. -
Minimal visual weight.

Use orange-filled buttons only when there is a deliberate reason and
dark text provides sufficient contrast. Do not make every action
visually primary.

### 8.2 Cards and panels

-   Default to white surfaces.
-   Use a subtle neutral border.
-   Apply consistent internal padding and radius.
-   Use a secondary neutral surface to group related content when
    useful.
-   Keep card actions and content hierarchy obvious.

Avoid nested cards without a clear structural reason. Do not use shadows
to compensate for weak layout hierarchy.

### 8.3 Forms and inputs

-   Use white input surfaces and neutral borders.
-   Use jet black for entered text.
-   Use readable labels and supporting instructions.
-   Use garnet for focus and selected states.
-   Make validation messages clear and semantically colored.
-   Preserve layout stability when errors appear.
-   Ensure controls have accessible labels and keyboard behavior.

### 8.4 Navigation

-   Use white or a restrained neutral surface.
-   Use jet black for inactive labels.
-   Use garnet to identify the active route or item.
-   Use orange only for limited highlights, not as a second active-state
    system.
-   Make current location and navigation hierarchy easy to understand.

### 8.5 Badges and status indicators

Use brand badges for brand-related emphasis, not for every piece of
metadata. Use semantic status colors for success, warning, error, and
informational states. Pair status color with text or an icon.

### 8.6 Dialogs, drawers, menus, and popovers

-   Use white surfaces.
-   Maintain clear heading and action hierarchy.
-   Use consistent radius and spacing.
-   Keep overlay elevation restrained but sufficient.
-   Ensure keyboard focus and dismissal behavior are accessible.

## 9. Interaction states and accessibility

Every interactive component must have appropriate: - Default state. -
Hover state where applicable. - Active or pressed state. - Visible
keyboard focus state. - Disabled state. - Loading state where
applicable. - Error or validation state where applicable.

Accessibility requirements: - Maintain sufficient text and control
contrast. - Do not use white text on carrot orange for normal-sized
text. - Do not rely on color alone to communicate meaning. - Provide
visible focus indicators. - Use semantic HTML and accessible names. -
Support keyboard navigation. - Provide usable touch targets on mobile. -
Respect reduced-motion preferences.

Validate actual component combinations with a contrast checker; palette
membership alone does not guarantee accessible contrast.

## 10. Responsive behavior

Design for desktop, tablet, and mobile rather than shrinking a desktop
composition.

-   Navigation should adapt to narrow viewports.
-   Forms should remain readable and usable.
-   Multi-column content should stack intentionally.
-   Dialogs and drawers should fit small screens.
-   Typography and spacing should scale appropriately.
-   Touch targets should remain comfortable.
-   Avoid horizontal overflow and clipped content.

Use Mantine's responsive props or CSS Modules media queries according to
the component's needs.

## 11. Motion and feedback

Motion should clarify state changes and provide feedback---not decorate
every interaction.

-   Prefer short, restrained transitions.
-   Use motion to communicate opening, closing, selection, and loading.
-   Avoid excessive parallax, bouncing, and attention-grabbing effects.
-   Respect `prefers-reduced-motion`.
-   Ensure loading and success feedback are understandable without
    animation.

## 12. Indian identity and visual expression

The product should feel distinctly Indian through considered brand
expression, content, imagery, iconography, and product details---not
through indiscriminate decoration.

-   Use Indian cultural references only when contextually relevant.
-   Prefer authentic, high-quality imagery and illustrations.
-   Avoid excessive mandalas, ornamental borders, temple motifs, and
    decorative patterns.
-   Do not sacrifice readability or usability for cultural decoration.
-   Keep the garnet-and-orange identity recognizable and restrained.

## 13. Frontend implementation principles

### 13.1 Component foundation

-   Use Mantine as the primary component library.
-   Use Mantine's theme, component defaults, variants, Styles API, and
    CSS variables.
-   Use CSS Modules for feature-specific and component-specific styling.
-   Build shared design-system components only for repeated patterns or
    meaningful application-specific abstractions.
-   Avoid duplicating functionality already provided by Mantine.

### 13.2 Styling boundaries

-   Theme-level decisions belong in the shared Mantine theme.
-   Global semantic tokens belong in the global stylesheet or shared
    design-token layer.
-   Component-specific styles belong in that component's CSS Module.
-   Feature-specific composition belongs with the feature.
-   Avoid scattering hardcoded brand colors across components.
-   Do not create a second competing token system.

### 13.3 Documentation-first Mantine work

For Mantine implementation questions, consult the official documentation
and verify APIs against the installed version:

-   Theme object: https://mantine.dev/theming/theme-object/
-   Colors: https://mantine.dev/theming/colors/
-   CSS variables: https://mantine.dev/styles/css-variables/
-   Styles API: https://mantine.dev/styles/styles-api/
-   Documentation index: https://mantine.dev/llms.txt
-   Mantine guides: https://mantine.dev/llms/guides-llms.md

Do not assume an API or prop exists based on memory. Check the installed
Mantine version and its documentation.

## 14. Anti-patterns

Do not: - Use cream, ivory, beige, or warm-white as the default
background. - Make orange the dominant interface color. - Use orange and
garnet as competing primary actions. - Apply gradients without a clear
product or hierarchy purpose. - Add heavy shadows to ordinary cards. -
Put every section inside a card. - Use excessive pill-shaped controls. -
Add decorative borders without meaning. - Introduce arbitrary colors
outside the semantic system. - Use muted text for essential
information. - Build generic dashboards that ignore the actual feature
and user task. - Sacrifice accessibility for visual appearance. - Create
custom components when Mantine already provides a suitable primitive.

## 15. Design decision checklist

Before considering a page or component complete, verify:

-   [ ] The page follows the light-first brand identity.
-   [ ] White remains the primary background.
-   [ ] Garnet is the primary interaction color.
-   [ ] Orange is used selectively as an accent.
-   [ ] Text hierarchy is clear and readable.
-   [ ] Spacing and alignment are consistent.
-   [ ] Cards, borders, and shadows are used purposefully.
-   [ ] Hover, focus, active, disabled, and loading states are
    addressed.
-   [ ] Responsive layouts work at relevant breakpoints.
-   [ ] Keyboard accessibility and contrast have been considered.
-   [ ] Mantine is used appropriately and component styles are not
    unnecessarily duplicated.
-   [ ] The design solves the feature's actual user need rather than
    merely looking attractive.

------------------------------------------------------------------------

## Guiding principle

**Astrology in Bharat should be a sophisticated, white-first digital
experience with a distinctive garnet-and-orange identity.**

Dark Garnet establishes the brand. Carrot Orange creates selective
emphasis. Jet Black provides clarity. White creates space.

Every design decision should reinforce usability, trust, consistency,
and a recognizable brand---not decoration for its own sake.
