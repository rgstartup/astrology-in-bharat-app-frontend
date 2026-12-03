"use client";

import React from "react";
import { MantineProvider } from "@mantine/core";
import { aibCssVariablesResolver, aibTheme } from "@repo/design/themes/aib";

export interface AibThemeProviderProps {
  children: React.ReactNode;
}

/**
 * Client-boundary MantineProvider wrapper for `aibTheme` + `aibCssVariablesResolver`.
 * Required because `aibTheme` uses `Button.extend(...)` which must evaluate in a client module.
 *
 * @param props - Children wrapped in the AIB Mantine theme
 * @returns MantineProvider configured with AIB theme
 */
export const AibThemeProvider: React.FC<AibThemeProviderProps> = ({
  children,
}) => {
  return (
    <MantineProvider
      theme={aibTheme}
      cssVariablesResolver={aibCssVariablesResolver}
    >
      {children}
    </MantineProvider>
  );
};
