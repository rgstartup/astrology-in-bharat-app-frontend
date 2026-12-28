"use client";

import React from "react";
import { Box, Burger, Group } from "@mantine/core";
import NotificationComponent from "@/features/notification";
import CompanyLogo from "./company-logo";
import NavigationMenu from "./navigation";
import { cx } from "@repo/design/cn";
import styles from "./middle.module.css";

interface MiddleHeaderProps {
  /** Current open state of the mobile AppShell.Navbar. */
  isMobileMenuOpen: boolean;
  /** Toggles the mobile AppShell.Navbar open/closed. */
  onToggleMobileMenu: () => void;
  /** Adds subtle elevation shadow when the page is scrolled or top tier is hidden. */
  isScrolled?: boolean;
}

/**
 * Main navigation header bar containing CompanyLogo, desktop NavigationMenu,
 * and right-aligned Notifications and mobile Burger trigger.
 */
const MiddleHeaderComponent: React.FC<MiddleHeaderProps> = ({
  isMobileMenuOpen,
  onToggleMobileMenu,
  isScrolled = false,
}) => {
  return (
    <div className={cx(styles.root, isScrolled && styles.scrolled)}>
      <div
        className={styles.container}
        style={{ backdropFilter: "saturate(160%) blur(8px)" }}
      >
        <Group align="center" justify="space-between" className={styles.wrapper}>
          <Box component="div" className={styles.logoSide}>
            <nav className="flex items-center gap-2">
              <CompanyLogo />

              <NavigationMenu />
            </nav>
          </Box>

          <Group gap="xs" wrap="nowrap" className={styles.actionsSide}>
            <NotificationComponent />
            <Burger
              opened={isMobileMenuOpen}
              onClick={onToggleMobileMenu}
              hiddenFrom="lg"
              size="sm"
              aria-label="Toggle navigation"
            />
          </Group>
        </Group>
      </div>
    </div>
  );
};

export default MiddleHeaderComponent;
