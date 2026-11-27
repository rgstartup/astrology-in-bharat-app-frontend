"use client";

import React, { useRef, useState } from "react";
import { useLocale } from "next-intl";
import { ChevronDown } from "@repo/design/lucide";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useScrollClose } from "@/hooks/use-scroll-close";
import type { AppLocale } from "@/i18n/routing";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Button, Box } from "@mantine/core";
import { cn } from "@repo/design/lib/utils";
import styles from "./language-switcher.module.css";

interface LanguageButtonProps {
  changeLanguage: (language: AppLocale) => void;
  closeLanguageDropdown: () => void;
  lang: AppLocale;
  showLanguageDropDown: boolean;
}

const LanguageButtons = (props: LanguageButtonProps) => {
  if (!props.showLanguageDropDown) return null;

  return (
    <Box component="div" className={styles.popup}>
      {(["en", "hi"] as AppLocale[]).map((lang) => (
        <Button
          key={lang}
          component="button"
          type="button"
          variant="subtle"
          size="xs"
          className={cn(
            styles.langOption,
            props.lang === lang && styles.langOptionActive
          )}
          onClick={() => {
            props.changeLanguage(lang);
            props.closeLanguageDropdown();
          }}
        >
          {lang === "en" ? "English" : "हिंदी"}
        </Button>
      ))}
    </Box>
  );
};

const LanguageSwitcherDropdown = () => {
  const router = useRouter();
  const pathname = usePathname();
  const activeLanguage = useLocale();

  const [showLanguageDropDown, setShowLanguageDropDown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const closeLanguageDropdown = () => setShowLanguageDropDown(false);

  const changeLanguage = async (language: AppLocale) => {
    router.replace(pathname, { locale: language });
    router.refresh();
  };

  useClickOutside(ref, closeLanguageDropdown, showLanguageDropDown);
  useScrollClose(closeLanguageDropdown, showLanguageDropDown);

  return (
    <div className={styles.wrapper} ref={ref}>
      <Button
        type="button"
        variant="subtle"
        size="xs"
        className={styles.trigger}
        onClick={() => setShowLanguageDropDown(!showLanguageDropDown)}
        aria-label="Toggle language menu"
        leftSection={
          <span>{activeLanguage === "hi" ? "हिंदी" : "EN"}</span>
        }
        rightSection={
          <ChevronDown
            className={cn(
              styles.chevron,
              showLanguageDropDown && styles.chevronOpen
            )}
          />
        }
      />

      <LanguageButtons
        closeLanguageDropdown={closeLanguageDropdown}
        changeLanguage={changeLanguage}
        lang={activeLanguage}
        showLanguageDropDown={showLanguageDropDown}
      />
    </div>
  );
};

export default LanguageSwitcherDropdown;
