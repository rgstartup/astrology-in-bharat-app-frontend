# Mantine Setup Guide

Setup guide for wiring Mantine into the **client** and **expert** apps only.

**Status:** proposed. `@mantine/*` is not installed. Do not add it as part of an unrelated change.

See also `frontend/AGENTS.md` §14 (Mantine + CSS Modules policy) and `frontend/AGENTS.md` §5 (existing libs).

## 1. Scope and constraints

- Focus: `apps/client`, `apps/expert` only. Admin, agent, commerce unchanged.
- Version: Mantine 9.8.2, React 19.2+, Next 16, Tailwind v4.
- No root-level Mantine dependency. Install per-app via `pnpm --filter`.
- No new package, no new Turborepo task.
- Provider wiring stays app-level; theme lives per-app via `createTheme`.
- CSS Modules first, Mantine `classNames`/`styles` for internals, `cn()` from `@repo/design/lib/utils`.
- Tailwind remains minimal (layout/utilities). No new shadcn components.

## 2. Monorepo architecture

```
frontend/
  apps/
    client/         @mantine/core, @mantine/hooks, postcss-preset-mantine*
                    src/lib/mantine-theme.ts   per-app Mantine theme (createTheme)
    expert/         @mantine/core, @mantine/hooks, postcss-preset-mantine*
                    src/lib/mantine-theme.ts   per-app Mantine theme (createTheme)
  packages/
    design/
      src/mantine/
        BharatButton.tsx   shared Mantine component (single source of truth)
        BharatButton.module.css
```

- `@repo/design` is `type: module`, sideEffects CSS, exports `./lib/*` and `./cn`. The `./mantine/*` export shares Mantine components (not theme).
- **Per-app theme (chosen):** Mantine theme lives in each app (`apps/client/src/lib/mantine-theme.ts`, `apps/expert/src/lib/mantine-theme.ts`) via `createTheme`. No shared theme in `@repo/design`.
- CSS Modules first, Mantine `classNames`/`styles` for internals, `cn()` from `@repo/design/lib/utils`.
- Tailwind remains minimal (layout/utilities). No new shadcn components.

## 3. Dependency setup

Run once, from `frontend/`:

```bash
pnpm --filter ./apps/client add @mantine/core @mantine/hooks
pnpm --filter ./apps/expert add @mantine/core @mantine/hooks
pnpm --filter ./apps/client add -D postcss-preset-mantine postcss-simple-vars
pnpm --filter ./apps/expert add -D postcss-preset-mantine postcss-simple-vars
```

Rules:

- `@mantine/core` and `@mantine/hooks` on the **same exact version** in both apps (9.8.2).
- Optional later: `@mantine/dates` + `dayjs`, `@mantine/notifications`.
- Do not add `@mantine/*` to root `package.json` — there is none.
- Do not add another CSS-in-JS runtime or class-composition helper.
- Lockfile changes should touch only client/expert.

## 4. PostCSS and CSS layers

Extend each app's existing Tailwind v4 PostCSS config; do not replace it.

Client (`apps/client/postcss.config.cjs` — keep ESM if that is the current form):

```js
export default {
  plugins: {
    "postcss-simple-vars": {},
    "@tailwindcss/postcss": {},
    "postcss-preset-mantine": {
      breakpoints: {
        xs: "30em",
        sm: "48em",
        md: "62em",
        lg: "75em",
        xl: "88em",
      },
    },
    autoprefixer: {},
  },
};
```

Expert (`apps/expert/postcss.config.cjs`):

```js
export default {
  plugins: [
    "postcss-simple-vars",
    "@tailwindcss/postcss",
    ["postcss-preset-mantine", { breakpoints: { ... } }],
  ],
};
```

CSS layer ordering (validate during implementation — Next 16 does not guarantee stylesheet import order):

```css
@layer base;
@layer mantine;
@layer components;
@layer utilities;
```

- Import `@mantine/core/styles.layer.css` once per app, before app styles.
- Never import both `styles.css` and `styles.layer.css`.
- Load app CSS (`globals.css` / `index.css`) after Mantine layer styles so unlayered overrides win.
- Tailwind v4 already manages base/utilities layers; the exact combined order must be confirmed in build output.

## 5. Root layout wiring

### Client (`apps/client/src/app/[locale]/layout.tsx`)

Add Mantine imports and wrap the existing provider tree. Preserve `data-theme="bharat"` and all existing providers.

```tsx
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";
import "@mantine/core/styles.layer.css";

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const userResult = await getMeAction();
  const initialUser = userResult.ok ? userResult.data : null;

  return (
    <html lang={locale} {...mantineHtmlProps} data-theme="bharat" data-scroll-behavior="smooth">
      <head>
        <ColorSchemeScript />
        ...
      </head>
      <body className="min-h-screen bg-white text-black font-sans">
        <MantineProvider>
          <NextIntlClientProvider>
            ...existing providers...
          </NextIntlClientProvider>
        </MantineProvider>
        <Toaster />
      </body>
    </html>
  );
}
```

- `mantineHtmlProps` supplies `data-mantine-color-scheme` for no-JS support.
- `ColorSchemeScript` must be in `<head>` before body hydration.
- `MantineProvider` wraps existing providers; `Toaster` stays outside (shadcn/sonner Toaster unchanged).
- Add `suppressHydrationWarning` to `<html>` only if hydration mismatches appear from color-scheme attributes.

### Expert (`apps/expert/src/app/[locale]/layout.tsx`)

Same structure, preserve Geist fonts and existing provider tree:

```tsx
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";
import "@mantine/core/styles.layer.css";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} {...mantineHtmlProps} className={cn("font-sans", geistSans.variable, geistMono.variable)}>
      <head>
        <ColorSchemeScript />
        ...
      </head>
      <body className="font-sans">
        <MantineProvider>
          <NextIntlClientProvider>
            ...existing providers...
          </NextIntlClientProvider>
        </MantineProvider>
        <ToastContainer ... />
      </body>
    </html>
  );
}
```

## 6. Per-app theme

Each app creates its own `src/lib/mantine-theme.ts` with `createTheme`. Fonts use CSS vars (`--font-ui`, `--font-display`, `--font-mono`) set on `<html className>` via `next/font/google`. Colors come from `@repo/design/themes/bharat/colors`.

### Client (`apps/client/src/lib/mantine-theme.ts`)

```ts
import { createTheme } from "@mantine/core";
import { colors } from "@repo/design/themes/bharat/colors";

export const clientMantineTheme = createTheme({
  colorScheme: "light",
  fontFamily: "var(--font-ui)",
  fontFamilyMonospace: "var(--font-mono)",
  headings: { fontFamily: "var(--font-display)" },
  radius: "md",
  primaryColor: "saffron",
  primaryShade: 7,
  colors: { ... },
});
```

### Expert (`apps/expert/src/lib/mantine-theme.ts`)

Same shape, exported as `expertMantineTheme`.

Rules:

- Theme is per-app, not shared. Each app passes its theme to `<MantineProvider theme={...}>`.
- Fonts loaded via `next/font/google` (DM Sans, Fraunces, JetBrains Mono), CSS vars set on `<html>`.
- Reuse saffron/brown/emerald/gold palettes from `@repo/design/themes/bharat/colors`.
- Keep existing shadcn tokens untouched; do not delete `@repo/design/shadcn`.
- Align Mantine theme values with CSS variables in `globals.css` / `index.css`.

## 7. Styling rules

Per `frontend/AGENTS.md` §14:

- Component root: `className={styles.root}`.
- Mantine internals: `classNames={{ root, input, label }}` + `styles={{ root: { ... } }}`.
- Global Mantine overrides: `theme.components.Button.extend({ classNames, styles, defaultProps, vars })`.
- Conditional classes: `cn(styles.root, active && styles.active, "flex gap-2")`.
- Tailwind only for page composition, flex/grid, spacing, one-off utilities.
- No long utility strings for whole components. No competing styling runtime.

## 8. Turborepo verification

From `frontend/`:

```bash
pnpm install
pnpm --filter ./apps/client check-types
pnpm --filter ./apps/client lint
pnpm --filter ./apps/client build
pnpm --filter ./apps/expert check-types
pnpm --filter ./apps/expert lint
pnpm --filter ./apps/expert build
```

- No new Turbo tasks required; existing `build`/`lint`/`check-types` tasks cover both apps.
- `turbo.json` outputs already exclude `.next/cache`; Mantine adds no build artifacts.
- Client `next.config.ts`: add `"@repo/design"` to `transpilePackages` so TSX from `@repo/design/mantine` compiles in client.
- Verify lockfile diff is limited to client/expert.
- Verify stylesheet layer order in built CSS (Mantine layer before app overrides).

## 9. Rollout

1. Install dependencies (client + expert).
2. Add PostCSS config (both apps).
3. Wire `MantineProvider` + `ColorSchemeScript` + `mantineHtmlProps` (both layouts).
4. Add `"@repo/design"` to client `transpilePackages` in `apps/client/next.config.ts`.
5. Add per-app theme (`apps/client/src/lib/mantine-theme.ts`, `apps/expert/src/lib/mantine-theme.ts`) + shared components (`src/mantine/*.tsx`).
6. Build both apps; confirm no hydration warnings and layer order correct.
7. Smoke test: one Mantine component (e.g. `Button` or `Modal`) on a new page in each app, using CSS Modules + `cn()`.
8. Only then migrate an existing component when it needs substantial modification (per §14.8 incremental migration).

## 10. Risks

- Next 16 stylesheet import order is not guaranteed; CSS layers mitigate but must be validated in build output.
- Tailwind v4 + Mantine 9 layer interaction is untested in this repo.
- Client `next.config.ts` must add `"@repo/design"` to `transpilePackages` (Option B); forget this and client build fails on `@repo/design/mantine/*` TSX imports.
- `data-theme="bharat"` and Mantine `data-mantine-color-scheme` must not conflict; test dark/light switching.
