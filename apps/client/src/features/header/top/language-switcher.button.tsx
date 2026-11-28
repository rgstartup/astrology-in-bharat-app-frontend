"use client";

import React from "react";
import { useLocale } from "next-intl";
import { Button, Menu } from "@mantine/core";
import { Check, ChevronDown } from "@repo/design/lucide";
import type { AppLocale } from "@/i18n/routing";
import { usePathname, useRouter } from "@/i18n/navigation";
import styles from "./language-switcher.module.css";

const LOCALE_OPTIONS: Array<{ code: AppLocale; label: string }> = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
];

/**
 * Header language switcher migrated to Mantine Menu + CSS Modules.
 */
const LanguageSwitcherDropdown = () => {
  const router = useRouter();
  const pathname = usePathname();
  const activeLanguage = useLocale();

  const changeLanguage = (language: AppLocale) => {
    router.replace(pathname, { locale: language });
    router.refresh();
  };

  return (
    <Menu position="bottom-end" width={140} radius="md" shadow="md" withinPortal>
      <Menu.Target>
        <Button
          type="button"
          variant="default"
          size="xs"
          radius="xl"
          className={styles.trigger}
          aria-label="Toggle language menu"
          rightSection={<ChevronDown size={14} />}
        >
          {activeLanguage === "hi" ? "हिंदी" : "EN"}
        </Button>
      </Menu.Target>

      <Menu.Dropdown p={4}>
        {LOCALE_OPTIONS.map((option) => {
          const isActive = activeLanguage === option.code;
          return (
            <Menu.Item
              key={option.code}
              className={isActive ? styles.activeItem : undefined}
              onClick={() => changeLanguage(option.code)}
              rightSection={isActive ? <Check size={14} /> : null}
            >
              {option.label}
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
};

export default LanguageSwitcherDropdown;
