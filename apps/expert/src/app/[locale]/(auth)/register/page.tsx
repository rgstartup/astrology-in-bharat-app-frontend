import React from "react";
import type { Metadata } from "next";
import { Box } from "@mantine/core";
import {
  AuthFooter,
  RegisterForm,
  ExpertShowcaseCard,
} from "@/features/auth";
import { AibThemeProvider } from "@/features/auth/components/AibThemeProvider";
import classes from "@/features/auth/components/auth-register.module.css";

export const metadata: Metadata = {
  title: "Join as Expert | Astrology in Bharat",
  description: "Register as an expert on Astrology in Bharat platform",
};

/**
 * RegisterPage for Expert Portal.
 * Uses `AibThemeProvider` (`aibTheme` + `aibCssVariablesResolver`) on warm cream (`#FDF3EA`)
 * with a centered 2-column layout and deep maroon (`#4A0E17`) welcome panel.
 */
export default function RegisterPage() {
  return (
    <AibThemeProvider>
      <Box className={classes.page}>
        <Box component="main" className={classes.main}>
          <Box className={classes.container}>
            <Box className={classes.layoutGrid}>
              <Box component="section" className={classes.formCard}>
                <RegisterForm />
              </Box>

              <Box component="aside" className={classes.showcaseAside}>
                <ExpertShowcaseCard />
              </Box>
            </Box>
          </Box>
        </Box>

        <Box component="footer" className={classes.footer}>
          <Box className={classes.container}>
            <AuthFooter variant="dark" />
          </Box>
        </Box>
      </Box>
    </AibThemeProvider>
  );
}
