import { createTheme, type MantineColorsTuple } from "@mantine/core";
import { colors } from "@repo/design/themes/bharat";

const brandOrange: MantineColorsTuple = [
  "#FFF4EB", // 0: orange-50
  "#FFE4CC", // 1: orange-100
  "#FFC999", // 2: orange-200
  "#FFA85C", // 3: orange-300
  "#FF8A2B", // 4: orange-400
  "#F97316", // 5: orange-500 (use with #2B1608 text)
  "#E8590C", // 6: orange-600
  "#C2410C", // 7: orange-700 (primary white-text AA)
  "#9A3412", // 8: orange-800
  "#7C2D12", // 9: orange-900
];

const brandBrown: MantineColorsTuple = [
  "#FBF6F1", // 0: brown-50 (light brown bg)
  "#F3E7DB", // 1: brown-100 (soft card / divider)
  "#E3CDB5", // 2: brown-200 (default border)
  "#C9A57F", // 3: brown-300
  "#A97C50", // 4: brown-400
  "#8A5A33", // 5: brown-500 (strong border / icons)
  "#6B3F1F", // 6: brown-600 (secondary text / button)
  "#52301A", // 7: brown-700
  "#3B2212", // 8: brown-800
  "#2B1608", // 9: brown-900 (primary ink / dark surface)
];

export const expertMantineTheme = createTheme({
  cursorType: "pointer",
  fontFamily: "var(--font-ui), Inter, system-ui, sans-serif",
  fontFamilyMonospace: "var(--font-mono), ui-monospace, monospace",
  headings: {
    fontFamily: "var(--font-display), Georgia, serif",
    fontWeight: "600",
  },
  black: "#2B1608",
  white: "#FFFFFF",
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
    brown: brandBrown,
    emerald: [
      colors.emerald[50],
      colors.emerald[100],
      colors.emerald[200],
      colors.emerald[300],
      colors.emerald[400],
      colors.emerald[500],
      colors.emerald[600],
      colors.emerald[700],
      colors.emerald[800],
      colors.emerald[900],
    ],
    gold: [
      colors.gold[50],
      colors.gold[100],
      colors.gold[200],
      colors.gold[300],
      colors.gold[400],
      colors.gold[500],
      colors.gold[600],
      colors.gold[700],
      colors.gold[800],
      colors.gold[900],
    ],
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
    neutral: [
      colors.neutral.gray[50],
      colors.neutral.gray[100],
      colors.neutral.gray[200],
      colors.neutral.gray[300],
      colors.neutral.gray[400],
      colors.neutral.gray[500],
      colors.neutral.gray[600],
      colors.neutral.gray[700],
      colors.neutral.gray[800],
      colors.neutral.gray[900],
    ],
  },
});
