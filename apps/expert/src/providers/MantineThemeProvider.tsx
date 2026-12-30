"use client";

import { MantineProvider } from "@mantine/core";
import type { ReactNode } from "react";
import {
  expertCssVariablesResolver,
  expertMantineTheme,
} from "@/styles/theme/mantine-theme";

type MantineThemeProviderProps = {
  children: ReactNode;
};

/**
 * Client boundary for MantineProvider so `cssVariablesResolver` function
 * is not serialized across the Next.js Server-to-Client component boundary.
 *
 * @param props.children - Application tree
 */
export function MantineThemeProvider({ children }: MantineThemeProviderProps) {
  return (
    <MantineProvider
      theme={expertMantineTheme}
      cssVariablesResolver={expertCssVariablesResolver}
      forceColorScheme="light"
    >
      {children}
    </MantineProvider>
  );
}
