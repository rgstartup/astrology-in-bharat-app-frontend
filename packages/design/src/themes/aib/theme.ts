import {
  Button,
  createTheme,
  type CSSVariablesResolver,
  type MantineColorsTuple,
} from "@mantine/core";

/**
 * Astrology in Bharat Orange 10-shade palette (`aibOrange[6]` = `#F26B1D`, `[7]` = `#D95A10`).
 */
export const aibOrangePalette: MantineColorsTuple = [
  "#FFE9D9",
  "#FFD3B5",
  "#FFBA8C",
  "#FF9F61",
  "#FA853B",
  "#F6772A",
  "#F26B1D",
  "#D95A10",
  "#B54709",
  "#8A3405",
];

/**
 * Astrology in Bharat Maroon 10-shade palette (`aibMaroon[8]` = `#4A0E17`, `[9]` = `#2E0A10`).
 */
export const aibMaroonPalette: MantineColorsTuple = [
  "#FCECED",
  "#F4D2D5",
  "#E5A4AA",
  "#D3727B",
  "#BE4753",
  "#9F2836",
  "#7D1B28",
  "#62131F",
  "#4A0E17",
  "#2E0A10",
];

/**
 * Astrology in Bharat Warm Ink 10-shade palette (`aibInk[8]` = `#2B1A1A`, `[5]` = `#6B5B5B`).
 */
export const aibInkPalette: MantineColorsTuple = [
  "#F7F4F4",
  "#EAE3E3",
  "#D3C8C8",
  "#B9AAAA",
  "#948383",
  "#6B5B5B",
  "#544444",
  "#3F2E2E",
  "#2B1A1A",
  "#1B0F0F",
];

/**
 * Canonical design tokens from `frontend/packages/design/src/themes/aib/design.md`.
 */
export const aibTokens = {
  color: {
    primary: "#F26B1D",
    primaryHover: "#D95A10",
    primaryTint: "#FFE9D9",
    surfaceDark: "#4A0E17",
    surfaceDarker: "#2E0A10",
    bgCream: "#FDF3EA",
    card: "#FFFFFF",
    text: "#2B1A1A",
    textMuted: "#6B5B5B",
    textOnDark: "#FFFFFF",
    textOnDarkMuted: "#F3D9CF",
  },
  type: {
    fontSans: '"Poppins", system-ui, -apple-system, "Segoe UI", sans-serif',
    fsH1: "2.25rem",
    fsH2: "1.625rem",
    fsTitle: "1rem",
    fsBody: "0.875rem",
    fsMeta: "0.75rem",
  },
  shape: {
    radiusCard: "14px",
    radiusPill: "999px",
    shadowCard: "0 4px 16px rgba(46, 10, 16, 0.08)",
  },
  layout: {
    container: "1200px",
    sectionPad: "56px",
    gap: "20px",
  },
} as const;

/**
 * Astrology in Bharat Mantine theme implementing `themes/aib/design.md`.
 */
export const aibTheme = createTheme({
  cursorType: "pointer",
  fontFamily: aibTokens.type.fontSans,
  fontFamilyMonospace:
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  headings: {
    fontFamily: aibTokens.type.fontSans,
    fontWeight: "600",
    sizes: {
      h1: { fontSize: aibTokens.type.fsH1, lineHeight: "1.15" },
      h2: { fontSize: aibTokens.type.fsH2, lineHeight: "1.25" },
      h3: { fontSize: "1.25rem", lineHeight: "1.3" },
      h4: { fontSize: aibTokens.type.fsTitle, lineHeight: "1.35" },
    },
  },
  fontSizes: {
    xs: aibTokens.type.fsMeta,
    sm: aibTokens.type.fsBody,
    md: aibTokens.type.fsTitle,
    lg: "1.125rem",
    xl: "1.25rem",
  },
  white: aibTokens.color.card,
  black: aibTokens.color.text,
  primaryColor: "aibOrange",
  primaryShade: 6,
  defaultRadius: "md",
  spacing: {
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "20px",
    xl: "24px",
  },
  radius: {
    xs: "6px",
    sm: "10px",
    md: "14px",
    lg: "20px",
    xl: "999px",
  },
  shadows: {
    xs: "0 2px 8px rgba(46, 10, 16, 0.06)",
    sm: aibTokens.shape.shadowCard,
    md: aibTokens.shape.shadowCard,
    lg: "0 8px 24px rgba(46, 10, 16, 0.12)",
  },
  colors: {
    aibOrange: aibOrangePalette,
    aibMaroon: aibMaroonPalette,
    aibInk: aibInkPalette,
  },
  components: {
    Button: Button.extend({
      defaultProps: {
        radius: "xl",
      },
      vars: (_theme, props) => {
        const isFilled = !props.variant || props.variant === "filled";
        const isPrimaryOrange = !props.color || props.color === "aibOrange";
        if (isFilled && isPrimaryOrange) {
          return {
            root: {
              "--button-color": aibTokens.color.textOnDark,
            },
          };
        }
        return { root: {} };
      },
    }),
    ActionIcon: {
      defaultProps: {
        radius: "xl",
      },
    },
    Badge: {
      defaultProps: {
        radius: "xl",
      },
    },
    Chip: {
      defaultProps: {
        radius: "xl",
      },
    },
    Card: {
      defaultProps: {
        radius: "md",
        withBorder: true,
      },
    },
    Paper: {
      defaultProps: {
        radius: "md",
      },
    },
    TextInput: {
      defaultProps: {
        radius: "xl",
      },
    },
    Textarea: {
      defaultProps: {
        radius: "md",
      },
    },
    Select: {
      defaultProps: {
        radius: "xl",
      },
    },
    NumberInput: {
      defaultProps: {
        radius: "xl",
      },
    },
    PasswordInput: {
      defaultProps: {
        radius: "xl",
      },
    },
    Modal: {
      defaultProps: {
        radius: "md",
      },
    },
    Drawer: {
      defaultProps: {
        radius: "md",
      },
    },
    Menu: {
      defaultProps: {
        radius: "md",
      },
    },
    Popover: {
      defaultProps: {
        radius: "md",
      },
    },
    Container: {
      defaultProps: {
        size: 1200,
      },
    },
  },
  other: {
    tokens: aibTokens,
  },
});

/**
 * Exposes `themes/aib/design.md` `--color-*`, `--app-*`, and Mantine light-scheme variables.
 *
 * @returns Mantine CSS variable groups (`variables`, `light`, `dark`)
 */
export const aibCssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    "--color-primary": aibTokens.color.primary,
    "--color-primary-hover": aibTokens.color.primaryHover,
    "--color-primary-tint": aibTokens.color.primaryTint,
    "--color-surface-dark": aibTokens.color.surfaceDark,
    "--color-surface-darker": aibTokens.color.surfaceDarker,
    "--color-bg-cream": aibTokens.color.bgCream,
    "--color-card": aibTokens.color.card,
    "--color-text": aibTokens.color.text,
    "--color-text-muted": aibTokens.color.textMuted,
    "--color-text-on-dark": aibTokens.color.textOnDark,
    "--color-text-on-dark-muted": aibTokens.color.textOnDarkMuted,
    "--font-sans": aibTokens.type.fontSans,
    "--fs-h1": aibTokens.type.fsH1,
    "--fs-h2": aibTokens.type.fsH2,
    "--fs-title": aibTokens.type.fsTitle,
    "--fs-body": aibTokens.type.fsBody,
    "--fs-meta": aibTokens.type.fsMeta,
    "--radius-card": aibTokens.shape.radiusCard,
    "--radius-pill": aibTokens.shape.radiusPill,
    "--shadow-card": aibTokens.shape.shadowCard,
    "--container": aibTokens.layout.container,
    "--section-pad": aibTokens.layout.sectionPad,
    "--gap": aibTokens.layout.gap,
    "--app-background": aibTokens.color.bgCream,
    "--app-surface": aibTokens.color.card,
    "--app-surface-secondary": aibTokens.color.bgCream,
    "--app-surface-tertiary": aibTokens.color.primaryTint,
    "--app-surface-dark": aibTokens.color.surfaceDark,
    "--app-surface-darker": aibTokens.color.surfaceDarker,
    "--app-border": "#ECDCD2",
    "--app-text": aibTokens.color.text,
    "--app-text-secondary": aibTokens.color.textMuted,
    "--app-text-muted": aibTokens.color.textMuted,
    "--app-primary": aibTokens.color.primary,
    "--app-primary-hover": aibTokens.color.primaryHover,
    "--app-accent": aibTokens.color.primary,
  },
  light: {
    "--mantine-color-body": aibTokens.color.card,
    "--mantine-color-text": aibTokens.color.text,
    "--mantine-color-dimmed": aibTokens.color.textMuted,
    "--mantine-color-default": aibTokens.color.card,
    "--mantine-color-default-hover": aibTokens.color.bgCream,
    "--mantine-color-default-color": aibTokens.color.text,
    "--mantine-color-default-border": "#ECDCD2",
    "--mantine-color-placeholder": aibTokens.color.textMuted,
  },
  dark: {},
});
