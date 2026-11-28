import {
  createTheme,
  type CSSVariablesResolver,
  type MantineColorsTuple,
} from "@mantine/core";

/**
 * Dark Garnet 10-shade palette (`garnet[7]` = `#6E0505` canonical primary).
 */
export const garnetPalette: MantineColorsTuple = [
  "#FBEAEA",
  "#F5CCCC",
  "#EBA0A0",
  "#DE7373",
  "#CF4545",
  "#B92727",
  "#951010",
  "#6E0505",
  "#490303",
  "#260101",
];

/**
 * Carrot Orange 10-shade palette (`carrot[6]` = `#F9A03F` canonical accent).
 */
export const carrotPalette: MantineColorsTuple = [
  "#FFF4E7",
  "#FFE5C7",
  "#FFD5A2",
  "#FFC17A",
  "#FFB15C",
  "#FFA044",
  "#F9A03F",
  "#D98025",
  "#A95E17",
  "#713D0D",
];

/**
 * Jet Black 10-shade palette (`jet[7]` = `#162521` canonical text/ink).
 */
export const jetPalette: MantineColorsTuple = [
  "#E9EFEC",
  "#CFDAD5",
  "#B1C2BA",
  "#8CA49A",
  "#668578",
  "#425F53",
  "#294438",
  "#162521",
  "#101B18",
  "#09110F",
];

/**
 * Canonical design tokens from `frontend/docs/design/design-maroon.md`.
 */
export const maroonTokens = {
  brand: {
    garnet: "#6E0505",
    pitchBlack: "#0A0000",
    jetBlack: "#162521",
    white: "#FFFFFF",
    carrot: "#F9A03F",
  },
  surfaces: {
    background: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceSecondary: "#F5F6F5",
    surfaceTertiary: "#ECEFED",
    border: "#E5E9E6",
  },
  text: {
    primary: "#162521",
    secondary: "#58665F",
    muted: "#7D8983",
  },
  interaction: {
    primary: "#6E0505",
    primaryHover: "#490303",
    accent: "#F9A03F",
  },
  status: {
    success: "#26734D",
    error: "#B42318",
    warning: "#9A5B00",
    info: "#245B8F",
  },
} as const;

/**
 * Maroon Mantine theme implementing `frontend/docs/design/design-maroon.md`.
 */
export const maroonTheme = createTheme({
  cursorType: "pointer",
  fontFamily: "Inter, 'Noto Sans Devanagari', ui-sans-serif, system-ui, sans-serif",
  fontFamilyMonospace:
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  headings: {
    fontFamily: "Inter, 'Noto Sans Devanagari', ui-sans-serif, system-ui, sans-serif",
    fontWeight: "600",
  },
  white: maroonTokens.brand.white,
  black: maroonTokens.brand.jetBlack,
  primaryColor: "garnet",
  primaryShade: 7,
  defaultRadius: "md",
  spacing: {
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
  radius: {
    xs: "4px",
    sm: "6px",
    md: "10px",
    lg: "14px",
    xl: "20px",
  },
  colors: {
    garnet: garnetPalette,
    carrot: carrotPalette,
    jet: jetPalette,
  },
  components: {
    Button: {
      defaultProps: {
        radius: "md",
      },
    },
    ActionIcon: {
      defaultProps: {
        radius: "md",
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
    Badge: {
      defaultProps: {
        radius: "sm",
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
        size: 1320,
      },
    },
  },
  other: {
    tokens: maroonTokens,
  },
});

/**
 * Exposes `design-maroon.md` semantic `--app-*` CSS variables and aligns
 * Mantine light-scheme surface/text/border variables.
 *
 * @returns Mantine CSS variable groups (`variables`, `light`, `dark`)
 */
export const maroonCssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    "--app-background": maroonTokens.surfaces.background,
    "--app-surface": maroonTokens.surfaces.surface,
    "--app-surface-secondary": maroonTokens.surfaces.surfaceSecondary,
    "--app-surface-tertiary": maroonTokens.surfaces.surfaceTertiary,
    "--app-border": maroonTokens.surfaces.border,
    "--app-text": maroonTokens.text.primary,
    "--app-text-secondary": maroonTokens.text.secondary,
    "--app-text-muted": maroonTokens.text.muted,
    "--app-primary": maroonTokens.interaction.primary,
    "--app-primary-hover": maroonTokens.interaction.primaryHover,
    "--app-accent": maroonTokens.interaction.accent,
    "--app-pitch-black": maroonTokens.brand.pitchBlack,
    "--app-success": maroonTokens.status.success,
    "--app-error": maroonTokens.status.error,
    "--app-warning": maroonTokens.status.warning,
    "--app-info": maroonTokens.status.info,
  },
  light: {
    "--mantine-color-body": maroonTokens.surfaces.background,
    "--mantine-color-text": maroonTokens.text.primary,
    "--mantine-color-dimmed": maroonTokens.text.secondary,
    "--mantine-color-default": maroonTokens.surfaces.surface,
    "--mantine-color-default-hover": maroonTokens.surfaces.surfaceSecondary,
    "--mantine-color-default-color": maroonTokens.text.primary,
    "--mantine-color-default-border": maroonTokens.surfaces.border,
    "--mantine-color-placeholder": maroonTokens.text.muted,
  },
  dark: {},
});
