"use client";

import { useCallback, useEffect, useState } from "react";
import { Box, Button, Text, Title } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import type { AstrologyPanchangData } from "@repo/lib/contracts/index";
import { useFormatter, useTranslations } from "next-intl";
import { API_ROUTES, clientAPI } from "@/actions";
import { usePanchangGeolocation } from "@/features/home/components/daily-panchang/use-panchang-geolocation";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@/lib/paths";
import styles from "./horoscope.module.css";
import {
  PlanetaryPositionCard,
  type PlanetaryPositionItem,
} from "./planetary-position-card.component";
import { TodaysOverviewCard } from "./todays-overview-card.component";

interface HoroscopeRailProps {
  initialPanchang: AstrologyPanchangData;
  activeSign: string;
  locale: string;
}

const DEFAULT_PLANETS: PlanetaryPositionItem[] = [
  { name: "Sun", sign: "Taurus" },
  { name: "Moon", sign: "Taurus" },
  { name: "Mars", sign: "Pisces" },
  { name: "Mercury", sign: "Gemini" },
  { name: "Jupiter", sign: "Aries" },
  { name: "Venus", sign: "Gemini" },
  { name: "Saturn", sign: "Aquarius" },
  { name: "Rahu", sign: "Pisces" },
  { name: "Ketu", sign: "Virgo" },
];

/**
 * Sticky right rail for `/astrology/horoscope` combining Today's Overview
 * Panchang card, Planetary Position card, and single Consultation CTA.
 */
export function HoroscopeRail({
  initialPanchang,
  activeSign,
  locale,
}: HoroscopeRailProps) {
  const t = useTranslations("Horoscope");
  const format = useFormatter();
  const { panchang, locationLabel, timeZone, isUpdating, refreshLocation } =
    usePanchangGeolocation({ initialPanchang, locale });
  const [planets, setPlanets] =
    useState<PlanetaryPositionItem[]>(DEFAULT_PLANETS);

  const formatLocalTime = useCallback(
    (iso?: string | null): string => {
      if (!iso) return "—";
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return "—";
      return format.dateTime(date, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone,
      });
    },
    [format, timeZone],
  );

  useEffect(() => {
    let cancelled = false;
    const datetime = new Date().toISOString();

    clientAPI
      .get<{
        data?: Array<{
          name?: string;
          zodiac?: { name?: string };
          position?: string;
        }>;
      }>(API_ROUTES.ASTROLOGY.PLANETARY_POSITIONS, {
        params: {
          datetime,
          lat: "28.6139",
          lon: "77.2090",
          lang: locale,
        },
      })
      .then((res) => {
        if (cancelled || !res.ok || !Array.isArray(res.data?.data)) return;
        const next = res.data.data
          .filter((item) => item.name)
          .map((item) => ({
            name: item.name as string,
            sign: item.zodiac?.name || item.position || "—",
          }));
        if (next.length > 0) {
          setPlanets(next);
        }
      })
      .catch(() => {
        // Keep DEFAULT_PLANETS fallback silently
      });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const primaryTithi = panchang.tithi?.[0]?.name || "—";
  const primaryNakshatra = panchang.nakshatra?.[0]?.name || "—";
  const sunriseLabel = formatLocalTime(panchang.sunrise);
  const sunsetLabel = formatLocalTime(panchang.sunset);

  const abhijitRange = (panchang.auspicious_period ?? []).find((p) =>
    p.name.toLowerCase().includes("abhijit"),
  )?.period?.[0];

  const rahuRange = (panchang.inauspicious_period ?? []).find((p) =>
    p.name.toLowerCase().includes("rahu"),
  )?.period?.[0];

  return (
    <aside className={styles.stickyRail}>
      <TodaysOverviewCard
        title={t("sidebar.overview")}
        tithi={primaryTithi}
        nakshatra={primaryNakshatra}
        sunrise={sunriseLabel}
        sunset={sunsetLabel}
        sunriseIso={panchang.sunrise}
        sunsetIso={panchang.sunset}
        abhijit={{
          start: formatLocalTime(abhijitRange?.start),
          end: formatLocalTime(abhijitRange?.end),
        }}
        rahuKalam={{
          start: formatLocalTime(rahuRange?.start),
          end: formatLocalTime(rahuRange?.end),
        }}
        location={locationLabel}
        isUpdating={isUpdating}
        onChangeLocation={() => {
          if (!isUpdating) {
            void refreshLocation();
          }
        }}
      />

      <PlanetaryPositionCard
        planets={planets}
        activeSign={activeSign}
        title={t("sidebar.planetaryPosition")}
      />

      {/* Single Consolidated Consultation CTA */}
      <Box className={styles.consultCard}>
        <Title order={3} fz="md" fw={600} c="jet.7">
          {t("bottomCta.title")}
        </Title>
        <Text fz="sm" c="jet.5" lh={1.6} mt={6} mb="md">
          Get personalized guidance from verified astrologers using your birth
          details.
        </Text>

        <Button
          component={Link}
          href={PATHS.CONSULTANTS.ROOT}
          fullWidth
          color="carrot"
          c="jet.7"
          radius="xl"
          size="md"
          rightSection={<ArrowRight size={16} />}
        >
          {t("bottomCta.templeBtn")}
        </Button>
      </Box>
    </aside>
  );
}
