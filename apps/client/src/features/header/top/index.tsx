"use client";

import React from "react";
import { Group, Text } from "@mantine/core";
import { Sparkles } from "@repo/design/lucide";
import UserProfileDropdown from "@/features/profile";
import BalanceIndicator from "./balance-indicator.button";
import LanguageSwitcherDropdown from "./language-switcher.button";
import styles from "./top.module.css";

const TOP_HEADER_MESSAGE =
  "Connect with verified astrology experts for online predictions";

/**
 * Top announcement and utility bar rendered above the main navigation header.
 * Left section displays the expert prediction message; right section holds
 * the language switcher, wallet balance indicator, and profile menu.
 */
export default function TopHeader() {
  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <Group align="center" wrap="nowrap" className={styles.wrapper}>
          <Group
            gap={6}
            wrap="nowrap"
            visibleFrom="sm"
            className={styles.messageWrap}
          >
            <Text component="span" className={styles.message}>
              {TOP_HEADER_MESSAGE}
            </Text>
          </Group>

          <Group gap="xs" wrap="nowrap" className={styles.actions}>
            <LanguageSwitcherDropdown />
            <BalanceIndicator />
            <UserProfileDropdown />
          </Group>
        </Group>
      </div>
    </div>
  );
}
