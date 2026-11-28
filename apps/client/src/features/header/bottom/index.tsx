"use client";

import React from "react";
import { Box, Burger, Group } from "@mantine/core";
import NotificationComponent from "@/features/notification";
import UserProfileDropdown from "@/features/profile";
import BalanceIndicator from "../top/balance-indicator.button";
import LanguageSwitcherDropdown from "../top/language-switcher.button";
import CompanyLogo from "./company-logo";
import NavigationMenu from "./navigation";
import styles from "./bottom.module.css";

interface BottomHeaderProps {
  /** Current open state of the mobile AppShell.Navbar. */
  isMobileMenuOpen: boolean;
  /** Toggles the mobile AppShell.Navbar open/closed. */
  onToggleMobileMenu: () => void;
}

/**
 * Single unified header bar containing mobile Burger trigger, CompanyLogo,
 * desktop NavigationMenu, and right-aligned utility actions (Language, Wallet, Notifications, Profile).
 */
const BottomHeaderComponent: React.FC<BottomHeaderProps> = ({
  isMobileMenuOpen,
  onToggleMobileMenu,
}) => {
  return (
    <div className={styles.root}>
      <div
        className={styles.container}
        style={{ backdropFilter: "saturate(160%) blur(8px)" }}
      >
        <Group align="center" justify="space-between" className={styles.wrapper}>
          <Box component="div" className={styles.logoSide}>
            <nav className="flex items-center gap-2">
              <Burger
                opened={isMobileMenuOpen}
                onClick={onToggleMobileMenu}
                hiddenFrom="lg"
                size="sm"
                aria-label="Toggle navigation"
              />

              <CompanyLogo />

              <NavigationMenu />
            </nav>
          </Box>

          <Group gap="xs" wrap="nowrap" className={styles.actionsSide}>
            <Box visibleFrom="lg">
              <LanguageSwitcherDropdown />
            </Box>
            <BalanceIndicator />
            <NotificationComponent />
            <UserProfileDropdown />
          </Group>
        </Group>
      </div>
    </div>
  );
};

export default BottomHeaderComponent;
