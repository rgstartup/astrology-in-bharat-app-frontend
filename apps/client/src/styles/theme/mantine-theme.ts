import {
  Button,
  createTheme,
  type CSSVariablesResolver,
  type MantineColorsTuple,
} from "@mantine/core";

/**
 * Astrology in Bharat palettes derived from `design-aib/Astrology-in-Bharat/css/style.css`.
 * - `aibOrange[6]` = `#fd6410` (primary brand orange)
 * - `aibOrange[7]` = `#e95300` (primary hover)
 * - `aibWine[8]`   = `#301118` (deep wine — light headings, topbar, footer)
 * - `aibWine[9]`   = `#211015` (dark plum — dark mode canvas)
 */
export const aibOrangePalette: MantineColorsTuple = [
  "#fff5ed",
  "#fde6d3",
  "#ffcca6",
  "#ffad78",
  "#ff9c59",
  "#ff7e33",
  "#fd6410",
  "#e95300",
  "#b74708",
  "#8a3405",
];

export const aibWinePalette: MantineColorsTuple = [
  "#f6f0f2",
  "#ead9dd",
  "#d2bfc2",
  "#b79ba1",
  "#96787e",
  "#755e62",
  "#503038",
  "#45242b",
  "#301118",
  "#211015",
];

export const aibBrandTokens = {
  primary: "#fd6410",
  primaryHover: "#e95300",
  primaryRgb: "253, 100, 16",
  dark: "#301118",
  buttonText: "#ffffff",
  online: "#32c77a",
  onlineRgb: "50, 199, 122",
  rating: "#ffae00",
} as const;

export const aibLightTokens = {
  bg: "#fffaf6",
  sectionWhite: "#ffffff",
  sectionGradient:
    "linear-gradient(135deg, #fffaf7 0%, #fff5ed 55%, #fde6d3 100%)",
  surface: "#ffffff",
  text: "#301118",
  muted: "#755e62",
  border: "#f2ddd3",
  primarySoft: "#fde6d3",
  hoverBg: "#fff0e5",
  accent: "#b74708",
  topBg: "#301118",
  topText: "#fff1e8",
  offline: "#755e62",
  onlineSoft: "rgba(50, 199, 122, 0.12)",
  shadow: "0 12px 35px rgba(48, 17, 24, 0.09)",
  dropdownShadow: "0 18px 45px rgba(48, 17, 24, 0.13)",
} as const;

export const aibDarkTokens = {
  bg: "#211015",
  sectionWhite: "#211015",
  sectionGradient:
    "linear-gradient(135deg, #211015 0%, #2c1820 55%, #40232c 100%)",
  surface: "#321a21",
  text: "#fff5eb",
  muted: "#d2bfc2",
  border: "#503038",
  primarySoft: "#4a2522",
  hoverBg: "#45242b",
  accent: "#ff9b65",
  topBg: "#180b0f",
  topText: "#f8e7e4",
  offline: "#d2bfc2",
  onlineSoft: "rgba(50, 199, 122, 0.12)",
  shadow: "0 12px 35px rgba(0, 0, 0, 0.25)",
  dropdownShadow: "0 18px 45px rgba(0, 0, 0, 0.35)",
} as const;

/**
 * Outfit is the single standard UI typeface across the platform.
 * `--font-display` is provided by `outfitFont` in `src/lib/fonts.ts`;
 * `--font-devanagari` is included only as a missing-glyph script fallback.
 */
const AIB_FONT_FAMILY =
  'var(--font-display), "Outfit", var(--font-devanagari), sans-serif';

export const mantineTheme = createTheme({
  cursorType: "pointer",
  primaryColor: "aibOrange",
  primaryShade: 6,
  defaultRadius: "md",
  white: "#ffffff",
  black: aibBrandTokens.dark,
  fontFamily: AIB_FONT_FAMILY,
  fontFamilyMonospace:
    'var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  headings: {
    fontFamily: AIB_FONT_FAMILY,
    fontWeight: "600",
    sizes: {
      h1: { fontSize: "clamp(2rem, 4vw, 2.625rem)", lineHeight: "1.15" },
      h2: { fontSize: "clamp(1.5rem, 3vw, 2rem)", lineHeight: "1.2" },
      h3: { fontSize: "clamp(1.3125rem, 2.2vw, 1.5rem)", lineHeight: "1.25" },
      h4: { fontSize: "clamp(1.125rem, 1.8vw, 1.375rem)", lineHeight: "1.25" },
      h5: { fontSize: "1.0625rem", lineHeight: "1.3" },
      h6: { fontSize: "1rem", lineHeight: "1.35" },
    },
  },
  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "0.9375rem",
    lg: "1rem",
    xl: "1.125rem",
  },
  lineHeights: {
    xs: "1.4",
    sm: "1.5",
    md: "1.6",
    lg: "1.65",
    xl: "1.7",
  },
  spacing: {
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
  radius: {
    xs: "6px",
    sm: "8px",
    md: "10px",
    lg: "14px",
    xl: "20px",
  },
  shadows: {
    xs: "0 2px 8px rgba(48, 17, 24, 0.06)",
    sm: "0 5px 15px rgba(253, 100, 16, 0.22)",
    md: aibLightTokens.shadow,
    lg: aibLightTokens.dropdownShadow,
  },
  colors: {
    aibOrange: aibOrangePalette,
    aibWine: aibWinePalette,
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
              "--button-color": aibBrandTokens.buttonText,
              "--button-hover": aibBrandTokens.primaryHover,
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
    Card: {
      defaultProps: {
        radius: "lg",
        withBorder: true,
      },
    },
    Paper: {
      defaultProps: {
        radius: "lg",
      },
    },
    TextInput: {
      defaultProps: {
        radius: "sm",
      },
    },
    Textarea: {
      defaultProps: {
        radius: "sm",
      },
    },
    Select: {
      defaultProps: {
        radius: "sm",
      },
    },
    NumberInput: {
      defaultProps: {
        radius: "sm",
      },
    },
    PasswordInput: {
      defaultProps: {
        radius: "sm",
      },
    },
    Modal: {
      defaultProps: {
        radius: "lg",
      },
    },
    Drawer: {
      defaultProps: {
        radius: "lg",
      },
    },
    Menu: {
      defaultProps: {
        radius: "lg",
      },
    },
    Popover: {
      defaultProps: {
        radius: "lg",
      },
    },
    Container: {
      defaultProps: {
        size: 1280,
      },
    },
  },
  other: {
    brand: aibBrandTokens,
    light: aibLightTokens,
    dark: aibDarkTokens,
  },
});

/**
 * Exposes `design-aib/Astrology-in-Bharat/css/style.css` `--aib-*` variables
 * and maps Mantine light/dark semantic variables to the exact orange + wine theme.
 */
export const mantineCssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    "--aib-font-family": AIB_FONT_FAMILY,
    "--aib-primary": aibBrandTokens.primary,
    "--aib-primary-hover": aibBrandTokens.primaryHover,
    "--aib-primary-rgb": aibBrandTokens.primaryRgb,
    "--aib-dark": aibBrandTokens.dark,
    "--aib-button-text": aibBrandTokens.buttonText,
    "--aib-online": aibBrandTokens.online,
    "--aib-online-rgb": aibBrandTokens.onlineRgb,
    "--aib-rating": aibBrandTokens.rating,
    "--aib-online-soft": aibLightTokens.onlineSoft,
    "--aib-button-primary-color": aibBrandTokens.buttonText,
  },
  light: {
    "--aib-bg": aibLightTokens.bg,
    "--aib-page": aibLightTokens.bg,
    "--aib-section-white": aibLightTokens.sectionWhite,
    "--aib-section-gradient": aibLightTokens.sectionGradient,
    "--aib-surface": aibLightTokens.surface,
    "--aib-surface-muted": aibLightTokens.hoverBg,
    "--aib-heading": aibLightTokens.text,
    "--aib-text": aibLightTokens.text,
    "--aib-muted": aibLightTokens.muted,
    "--aib-text-muted": aibLightTokens.muted,
    "--aib-border": aibLightTokens.border,
    "--aib-primary-soft": aibLightTokens.primarySoft,
    "--aib-hover-bg": aibLightTokens.hoverBg,
    "--aib-accent": aibLightTokens.accent,
    "--aib-top-bg": aibLightTokens.topBg,
    "--aib-top-text": aibLightTokens.topText,
    "--aib-offline": aibLightTokens.offline,
    "--aib-shadow": aibLightTokens.shadow,
    "--aib-dropdown-shadow": aibLightTokens.dropdownShadow,
    "--mantine-color-body": aibLightTokens.bg,
    "--mantine-color-text": aibLightTokens.text,
    "--mantine-color-dimmed": aibLightTokens.muted,
    "--mantine-color-anchor": aibBrandTokens.primary,
    "--mantine-color-default": aibLightTokens.surface,
    "--mantine-color-default-hover": aibLightTokens.hoverBg,
    "--mantine-color-default-color": aibLightTokens.text,
    "--mantine-color-default-border": aibLightTokens.border,
    "--mantine-color-placeholder": aibLightTokens.muted,
  },
  dark: {
    "--aib-bg": aibDarkTokens.bg,
    "--aib-page": aibDarkTokens.bg,
    "--aib-section-white": aibDarkTokens.sectionWhite,
    "--aib-section-gradient": aibDarkTokens.sectionGradient,
    "--aib-surface": aibDarkTokens.surface,
    "--aib-surface-muted": aibDarkTokens.hoverBg,
    "--aib-heading": aibDarkTokens.text,
    "--aib-text": aibDarkTokens.text,
    "--aib-muted": aibDarkTokens.muted,
    "--aib-text-muted": aibDarkTokens.muted,
    "--aib-border": aibDarkTokens.border,
    "--aib-primary-soft": aibDarkTokens.primarySoft,
    "--aib-hover-bg": aibDarkTokens.hoverBg,
    "--aib-accent": aibDarkTokens.accent,
    "--aib-top-bg": aibDarkTokens.topBg,
    "--aib-top-text": aibDarkTokens.topText,
    "--aib-offline": aibDarkTokens.offline,
    "--aib-shadow": aibDarkTokens.shadow,
    "--aib-dropdown-shadow": aibDarkTokens.dropdownShadow,
    "--mantine-color-body": aibDarkTokens.bg,
    "--mantine-color-text": aibDarkTokens.text,
    "--mantine-color-dimmed": aibDarkTokens.muted,
    "--mantine-color-anchor": aibDarkTokens.accent,
    "--mantine-color-default": aibDarkTokens.surface,
    "--mantine-color-default-hover": aibDarkTokens.hoverBg,
    "--mantine-color-default-color": aibDarkTokens.text,
    "--mantine-color-default-border": aibDarkTokens.border,
    "--mantine-color-placeholder": aibDarkTokens.muted,
  },
});
