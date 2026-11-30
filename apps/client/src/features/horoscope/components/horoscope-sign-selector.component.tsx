"use client";

import { Box, UnstyledButton } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { useLocale } from "next-intl";
import { ZODIAC_LIST } from "@/features/home/components/daily-horoscope/horoscope-scores.util";
import { ZodiacIcon } from "@/features/home/components/daily-horoscope/zodiac-icon";
import styles from "./horoscope.module.css";

interface HoroscopeSignSelectorProps {
  activeSign: string;
  onSelectSign: (slug: string) => void;
}

/**
 * Compact, horizontally scrollable on mobile and 12-up on desktop zodiac
 * medallion strip backed by `ZODIAC_LIST` and `ZodiacIcon` SVGs.
 */
export function HoroscopeSignSelector({
  activeSign,
  onSelectSign,
}: HoroscopeSignSelectorProps) {
  const locale = useLocale();
  const isHindi = locale === "hi";

  return (
    <Box
      className={styles.signStrip}
      role="listbox"
      aria-label="Select zodiac sign"
    >
      {ZODIAC_LIST.map((sign) => {
        const isActive = sign.slug === activeSign;
        const label = isHindi ? sign.hiTitle : sign.enTitle;

        return (
          <UnstyledButton
            key={sign.slug}
            type="button"
            role="option"
            aria-selected={isActive}
            onClick={() => onSelectSign(sign.slug)}
            className={cx(styles.signPill, isActive && styles.signPillActive)}
          >
            <span className={styles.signMedallion} aria-hidden="true">
              <ZodiacIcon slug={sign.slug} className="w-5 h-5" />
            </span>
            <span className={styles.signPillLabel}>{label}</span>
          </UnstyledButton>
        );
      })}
    </Box>
  );
}
