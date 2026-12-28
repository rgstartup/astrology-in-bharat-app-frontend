"use client";

import { useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Group, Menu, Text } from "@mantine/core";
import { Check, ChevronDown } from "@repo/design/lucide";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { getZodiacMeta, ZODIAC_LIST } from "../utils/horoscope-scores.util";
import { ZodiacIcon } from "./zodiac-icon";

interface SignPickerProps {
  selectedSign: string;
}

function renderSelectedCheck(isCurrent: boolean) {
  if (!isCurrent) {
    return null;
  }
  return <Check className="w-3.5 h-3.5" />;
}

/**
 * Compact on-demand sign picker dropdown. Updates the `sign` query parameter
 * via Next.js router so `@horoscope` re-renders server-side without losing scroll.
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
  const currentLabel = isHindi ? currentMeta.hiTitle : currentMeta.enTitle;

  const handleSelect = (slug: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("sign", slug);

    startTransition(() => {
      router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
    });
  };

  return (
    <Menu shadow="md" width={220} position="bottom-end" withArrow>
      <Menu.Target>
        <Button
          variant="default"
          radius="xl"
          size="sm"
          loading={isPending}
          leftSection={<ZodiacIcon slug={currentMeta.slug} className="w-4 h-4" />}
          rightSection={<ChevronDown className="w-4 h-4" />}
        >
          {t("changeSign")}: {currentLabel}
        </Button>
      </Menu.Target>

      <Menu.Dropdown mah={320} style={{ overflowY: "auto" }}>
        <Menu.Label>{t("selectSignLabel")}</Menu.Label>
        {ZODIAC_LIST.map((sign) => {
          const isCurrent = sign.slug === currentMeta.slug;
          const label = isHindi ? sign.hiTitle : sign.enTitle;
          const fontWeight = isCurrent ? 600 : 400;

          return (
            <Menu.Item
              key={sign.slug}
              leftSection={<ZodiacIcon slug={sign.slug} className="w-4 h-4" />}
              rightSection={renderSelectedCheck(isCurrent)}
              onClick={() => handleSelect(sign.slug)}
            >
              <Group justify="space-between" gap="xs">
                <Text fz="sm" fw={fontWeight}>
                  {label}
                </Text>
              </Group>
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
}
