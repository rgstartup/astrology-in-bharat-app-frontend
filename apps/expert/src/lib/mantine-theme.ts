import { createTheme, type MantineTheme } from "@mantine/core";
import { colors } from "@repo/design/themes/bharat";

export const expertMantineTheme = createTheme({
  fontFamily: "var(--font-ui)",
  fontFamilyMonospace: "var(--font-mono)",
  headings: {
    fontFamily: "var(--font-display)",
  },
  radius: "md" as unknown as MantineTheme["radius"],
  primaryColor: "saffron",
  primaryShade: 7,
  colors: {
    saffron: [colors.saffron[50], colors.saffron[100], colors.saffron[200], colors.saffron[300], colors.saffron[400], colors.saffron[500], colors.saffron[600], colors.saffron[700], colors.saffron[800], colors.saffron[900]],
    brown: [colors.brown[50], colors.brown[100], colors.brown[200], colors.brown[300], colors.brown[400], colors.brown[500], colors.brown[600], colors.brown[700], colors.brown[800], colors.brown[900]],
    emerald: [colors.emerald[50], colors.emerald[100], colors.emerald[200], colors.emerald[300], colors.emerald[400], colors.emerald[500], colors.emerald[600], colors.emerald[700], colors.emerald[800], colors.emerald[900]],
    gold: [colors.gold[50], colors.gold[100], colors.gold[200], colors.gold[300], colors.gold[400], colors.gold[500], colors.gold[600], colors.gold[700], colors.gold[800], colors.gold[900]],
  },
  other: {
    neutral: [colors.neutral.gray[50], colors.neutral.gray[100], colors.neutral.gray[200], colors.neutral.gray[300], colors.neutral.gray[400], colors.neutral.gray[500], colors.neutral.gray[600], colors.neutral.gray[700], colors.neutral.gray[800], colors.neutral.gray[900]],
  },
});
