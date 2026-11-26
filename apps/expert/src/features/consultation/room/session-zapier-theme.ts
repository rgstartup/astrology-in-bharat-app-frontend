import { createTheme, type MantineColorsTuple } from "@mantine/core";
import { colors } from "@repo/design/themes/bharat";

const zapierOrange: MantineColorsTuple = [
  "#FFF4EF", // 0
  "#FFE4D6", // 1
  "#FFC7AD", // 2
  "#FFA47A", // 3
  "#FF7A42", // 4
  "#FF4F00", // 5: Zapier primary CTA
  "#E04500", // 6: Zapier primary hover
  "#C23B00", // 7: Deep accessible orange
  "#9E3000", // 8
  "#7A2500", // 9
];

const zapierCoffee: MantineColorsTuple = [
  "#F8F4F0", // 0: canvas-soft
  "#EFE9E1", // 1
  "#C5C0B1", // 2: mute / hairline border
  "#939084", // 3: body-mid
  "#787467", // 4
  "#605D52", // 5: body
  "#36342E", // 6: ink-mid
  "#2F2A26", // 7: ink-soft
  "#261C1B", // 8
  "#201515", // 9: Zapier deep coffee ink
];

/**
 * Scoped Mantine theme for `/session/[id]` implementing `DESIGN-zapier.md`
 * without altering the app-wide `expertMantineTheme`.
 */
export const sessionZapierTheme = createTheme({
  cursorType: "pointer",
  fontFamily: "Inter, var(--font-ui), system-ui, -apple-system, sans-serif",
  fontFamilyMonospace: "var(--font-mono), ui-monospace, monospace",
  headings: {
    fontFamily: "Inter, var(--font-display), system-ui, sans-serif",
    fontWeight: "600",
  },
  black: "#201515",
  white: "#FFFEFB",
  defaultRadius: "md",
  radius: {
    xs: "4px",
    sm: "6px",
    md: "12px",
    lg: "12px",
    xl: "9999px",
  },
  primaryColor: "orange",
  primaryShade: 5,
  colors: {
    orange: zapierOrange,
    saffron: zapierOrange,
    brown: zapierCoffee,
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
        radius: "md",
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
        radius: "md",
      },
    },
    Badge: {
      defaultProps: {
        radius: "xl",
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
        radius: "md",
      },
    },
  },
});
