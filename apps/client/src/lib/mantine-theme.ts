import { createTheme, mergeThemeOverrides } from "@mantine/core";
import {
  aibCssVariablesResolver,
  aibTheme,
} from "@repo/design/themes/aib";

export const clientMantineTheme = mergeThemeOverrides(
  aibTheme,
  createTheme({
    fontFamily:
      'var(--font-sans), "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif',
    headings: {
      fontFamily: 'var(--font-display), "Outfit", system-ui, sans-serif',
    },
  }),
);
export const clientCssVariablesResolver = aibCssVariablesResolver;
