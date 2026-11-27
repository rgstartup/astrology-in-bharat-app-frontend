"use client";

import React from "react";
import { Box, Group, Text } from "@mantine/core";
import { useTranslations } from "next-intl";

import NotificationComponent from "@/features/notification";
import UserProfileDropdown from "@/features/profile";

import LanguageSwitcherDropdown from "./language-switcher.button";
import BalanceIndicator from "./balance-indicator.button";
import styles from "./top.module.css";

const TopHeader = () => {
  const t = useTranslations("Header");

  return (
    <div className={styles.root} style={{ scrollbarWidth: "none" }}>
      <div className={styles.container} style={{ overflow: "visible" }}>
        <Group
          className={styles.wrapper}
          justify="space-between"
          gap="sm"
          wrap="nowrap"
        >
          {/* Left section: Language Switcher on mobile/tablet, Welcome Text on desktop */}
          <Group gap="sm">
            <Box component="div" className={styles.mobileOnly}>
              <LanguageSwitcherDropdown />
            </Box>
            <Box component="div" className={styles.desktopOnly}>
              <Text className={styles.welcome}>{t("welcomeText")}</Text>
            </Box>
          </Group>

          {/* Right section: Actions (Language on desktop, Wallet, Cart, Notification, Avatar) */}
          <Group gap="sm">
            <Box component="div" className={styles.desktopOnly}>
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

export default TopHeader;
