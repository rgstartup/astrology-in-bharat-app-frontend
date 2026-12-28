"use client";

import Image from "next/image";
import { useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { ActionIcon, Box, UnstyledButton } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useZodiacScroll } from "../hooks/use-zodiac-scroll";
import {
  getZodiacIconSrc,
  getZodiacMeta,
  ZODIAC_LIST,
} from "../utils/horoscope-scores.util";
import styles from "../daily-horoscope.module.css";

interface SignPickerProps {
  selectedSign: string;
}

/**
 * Bold horizontally scrollable 12-sign zodiac medallion strip with chevron
 * controls and large illustrated WebP emblems. Updates `?sign=` via Next.js
 * router so `@horoscope` re-renders server-side without losing scroll position.
 */
export function SignPicker({ selectedSign }: SignPickerProps) {
  const locale = useLocale();
  const t = useTranslations("Home.dailyHoroscope");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const isHindi = locale === "hi";
  const currentMeta = getZodiacMeta(selectedSign);
  const { scrollRef, canScrollLeft, canScrollRight, goLeft, goRight } =
    useZodiacScroll(currentMeta.slug);

  const handleSelect = (slug: string) => {
    if (slug === currentMeta.slug) {
      return;
    }

    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("sign", slug);

    startTransition(() => {
      router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
    });
  };

  return (
    <div className={styles.signScroller}>
      <ActionIcon
        variant="default"
        radius="xl"
        size="lg"
        onClick={goLeft}
        disabled={!canScrollLeft}
        className={styles.scrollArrow}
        aria-label="Scroll zodiac signs left"
      >
        <ChevronLeft size={18} strokeWidth={2} />
      </ActionIcon>

      <Box
        ref={scrollRef}
        className={cx(styles.signStrip, isPending && styles.signStripPending)}
        role="listbox"
        aria-label={t("selectSignLabel")}
        aria-busy={isPending}
      >
        {ZODIAC_LIST.map((sign) => {
          const isActive = sign.slug === currentMeta.slug;
          const label = isHindi ? sign.hiTitle : sign.enTitle;

          return (
            <UnstyledButton
              key={sign.slug}
              type="button"
              role="option"
              aria-selected={isActive}
              data-active={isActive ? "true" : undefined}
              onClick={() => handleSelect(sign.slug)}
              className={cx(styles.signPill, isActive && styles.signPillActive)}
            >
              <span className={styles.signMedallion} aria-hidden="true">
                <Image
                  src={getZodiacIconSrc(sign.slug)}
                  alt=""
                  width={68}
                  height={68}
                  className={styles.signMedallionImg}
                />
              </span>
              <span className={styles.signPillLabel}>{label}</span>
            </UnstyledButton>
          );
        })}
      </Box>

      <ActionIcon
        variant="default"
        radius="xl"
        size="lg"
        onClick={goRight}
        disabled={!canScrollRight}
        className={styles.scrollArrow}
        aria-label="Scroll zodiac signs right"
      >
        <ChevronRight size={18} strokeWidth={2} />
      </ActionIcon>
    </div>
  );
}
