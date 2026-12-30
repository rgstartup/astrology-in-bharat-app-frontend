import {
  createTheme,
  type CSSVariablesResolver,
  type MantineColorsTuple,
} from "@mantine/core";

const brandOrange: MantineColorsTuple = [
  "#FFF3EB", // 0: primary tint
  "#FFE3CF", // 1
  "#FFC59E", // 2
  "#FFA166", // 3
  "#F57E33", // 4
  "#E56318", // 5
  "#D4510F", // 6
  "#C2410C", // 7: primary CTA (5.18:1 white text AA)
  "#9A3412", // 8: primary hover (7.3:1 AAA)
  "#7C2D12", // 9
];

const warmStone: MantineColorsTuple = [
  "#FAF9F7", // 0
  "#F6F5F2", // 1: app canvas
  "#EFECE7", // 2: muted surface / hover / track
  "#E4E0D9", // 3: hairline border
  "#CEC8BE", // 4
  "#9E958C", // 5
  "#625A55", // 6: dimmed / secondary ink (6.6:1 AA)
  "#473F3B", // 7
  "#322A26", // 8
  "#1F1815", // 9: primary espresso ink (16.9:1)
];

const brandEmerald: MantineColorsTuple = [
  "#ECFDF5", // 0
  "#D1FAE5", // 1
  "#A7F3D0", // 2
  "#6EE7B7", // 3
  "#34D399", // 4
  "#10B981", // 5
  "#059669", // 6
  "#047857", // 7: success (5.4:1 AA)
  "#065F46", // 8
  "#064E3B", // 9
];

const brandAmber: MantineColorsTuple = [
  "#FFFBEB", // 0
  "#FEF3C7", // 1
  "#FDE68A", // 2
  "#FCD34D", // 3
  "#FBBF24", // 4
  "#F59E0B", // 5
  "#D97706", // 6
  "#B45309", // 7: warning / rating (4.9:1 AA)
  "#92400E", // 8
  "#78350F", // 9
];

const brandDanger: MantineColorsTuple = [
  "#FEF2F2", // 0
  "#FEE2E2", // 1
  "#FECACA", // 2
  "#FCA5A5", // 3
  "#F87171", // 4
  "#EF4444", // 5
  "#DC2626", // 6
  "#B91C1C", // 7: danger (6.4:1 AA)
  "#991B1B", // 8
  "#7F1D1D", // 9
];

const brandInfo: MantineColorsTuple = [
  "#F0F9FF", // 0
  "#E0F2FE", // 1
  "#BAE6FD", // 2
  "#7DD3FC", // 3
  "#38BDF8", // 4
  "#0EA5E9", // 5
  "#0284C7", // 6
  "#0369A1", // 7: info (5.9:1 AA)
  "#075985", // 8
  "#0C4A6E", // 9
];

export const expertThemeTokens = {
  color: {
    canvas: "#F6F5F2",
    surface: "#FFFFFF",
    surfaceMuted: "#EFECE7",
    border: "#E4E0D9",
    ink: "#1F1815",
    inkMuted: "#625A55",
    primary: "#C2410C",
    primaryHover: "#9A3412",
    primaryTint: "#FFF3EB",
    success: "#047857",
    warning: "#B45309",
    danger: "#B91C1C",
    info: "#0369A1",
  },
} as const;

export const expertMantineTheme = createTheme({
  cursorType: "pointer",
  fontFamily:
    'var(--font-ui), "DM Sans", var(--font-sans), "Poppins", sans-serif',
  fontFamilyMonospace: "var(--font-mono), ui-monospace, monospace",
  headings: {
    fontFamily:
      'var(--font-ui), "DM Sans", var(--font-sans), "Poppins", sans-serif',
    fontWeight: "600",
  },
  black: expertThemeTokens.color.ink,
  white: expertThemeTokens.color.surface,
  defaultRadius: "sm",
  radius: {
    xs: "2px",
    sm: "4px",
    md: "6px",
    lg: "8px",
    xl: "9999px",
  },
  primaryColor: "orange",
  primaryShade: 7,
  colors: {
    orange: brandOrange,
    saffron: brandOrange,
    stone: warmStone,
    brown: warmStone,
    emerald: brandEmerald,
    amber: brandAmber,
    gold: brandAmber,
    danger: brandDanger,
    info: brandInfo,
  },
  components: {
    Button: {
      defaultProps: {
        radius: "xl",
      },
    },
    ActionIcon: {
      defaultProps: {
        radius: "xl",
      },
    },
    Tabs: {
      defaultProps: {
        variant: "pills",
        radius: "xl",
        color: "orange",
      },
    },
    SegmentedControl: {
      defaultProps: {
        radius: "xl",
        color: "orange",
      },
    },
    Paper: {
      defaultProps: {
        radius: "sm",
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
    Modal: {
      defaultProps: {
        radius: "sm",
      },
    },
  },
  other: {
    neutral: warmStone,
    tokens: expertThemeTokens,
  },
});

export const expertCssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    "--app-canvas": expertThemeTokens.color.canvas,
    "--app-surface": expertThemeTokens.color.surface,
    "--app-surface-secondary": expertThemeTokens.color.surfaceMuted,
    "--app-border": expertThemeTokens.color.border,
    "--app-text": expertThemeTokens.color.ink,
    "--app-text-muted": expertThemeTokens.color.inkMuted,
    "--app-primary": expertThemeTokens.color.primary,
    "--app-primary-hover": expertThemeTokens.color.primaryHover,
    "--app-primary-tint": expertThemeTokens.color.primaryTint,
    "--app-success": expertThemeTokens.color.success,
    "--app-warning": expertThemeTokens.color.warning,
    "--app-danger": expertThemeTokens.color.danger,
    "--app-info": expertThemeTokens.color.info,
  },
  light: {
    "--mantine-color-body": expertThemeTokens.color.surface,
    "--mantine-color-text": expertThemeTokens.color.ink,
    "--mantine-color-dimmed": expertThemeTokens.color.inkMuted,
    "--mantine-color-default": expertThemeTokens.color.surface,
    "--mantine-color-default-hover": expertThemeTokens.color.surfaceMuted,
    "--mantine-color-default-color": expertThemeTokens.color.ink,
    "--mantine-color-default-border": expertThemeTokens.color.border,
    "--mantine-color-placeholder": expertThemeTokens.color.inkMuted,
  },
  dark: {},
});
