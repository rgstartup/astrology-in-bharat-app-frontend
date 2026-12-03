"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { Anchor, Group, Text } from "@mantine/core";
import { cx } from "@repo/design/cn";
import classes from "./auth-register.module.css";

export interface AuthFooterProps {
  className?: string;
  variant?: "light" | "dark";
}

/**
 * AuthFooter component for Expert Portal authentication screens.
 * Displays copyright, terms, privacy policy, and support links.
 *
 * @param props - Component props
 * @returns Mantine footer group element
 */
export const AuthFooter: React.FC<AuthFooterProps> = ({
  className,
  variant = "light",
}) => {
  const textColor = variant === "dark" ? "#F3D9CF" : "#6B5B5B";
  const linkColor = variant === "dark" ? "#FFFFFF" : "#6B5B5B";

  return (
    <Group className={cx(classes.footerBar, className)}>
      <Text size="xs" c={textColor}>
        Copyright &copy; {new Date().getFullYear()} Astrology in Bharat
      </Text>
      <Group gap="md">
        <Anchor component={Link} href="/terms" size="xs" c={linkColor}>
          Terms
        </Anchor>
        <Anchor component={Link} href="/privacy" size="xs" c={linkColor}>
          Privacy Policy
        </Anchor>
        <Anchor
          href="mailto:support@astrologyinbharat.com"
          size="xs"
          c={linkColor}
        >
          Need help?
        </Anchor>
      </Group>
    </Group>
  );
};

export default AuthFooter;
