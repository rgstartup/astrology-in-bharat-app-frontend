import { bharatTheme } from "./bharat";
import { vedicTheme } from "./vedic";
import {
  aibCssVariablesResolver,
  aibTheme,
  aibTokens,
} from "./aib";
import {
  maroonCssVariablesResolver,
  maroonTheme,
  maroonTokens,
} from "./maroon";
import type { DesignTheme, ThemeColors, ThemeName } from "./types";

export const themes: Record<ThemeName, DesignTheme> = {
  bharat: bharatTheme,
  vedic: vedicTheme,
};

export const defaultTheme: DesignTheme = bharatTheme;

export {
  aibCssVariablesResolver,
  aibTheme,
  aibTokens,
  bharatTheme,
  maroonCssVariablesResolver as cssVariablesResolver,
  maroonCssVariablesResolver,
  maroonTheme,
  maroonTokens,
  maroonTheme as theme,
  vedicTheme,
  type DesignTheme,
  type ThemeColors,
  type ThemeName,
};

export * from "./types";

// Re-export Bharat primitives as default tokens
export * from "./bharat/colors";
export * from "./bharat/radii";
export * from "./bharat/shadows";
export * from "./bharat/typography";
