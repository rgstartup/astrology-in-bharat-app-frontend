"use client";

import { useCallback, useEffect, useState, type ComponentType } from "react";
import { Badge, Box, Button, Group, Stack, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  Flame,
  MapPin,
  Moon,
  Orbit,
  RefreshCw,
  Sparkles,
  Star,
  Sun,
} from "@repo/design/lucide";
import type { AstrologyPanchangData } from "@repo/lib/contracts/index";
import { useFormatter, useTranslations } from "next-intl";
import { API_ROUTES, clientAPI } from "@/actions";
import {
  findPeriodWindow,
  formatIsoWindow,
} from "@/features/home/components/daily-panchang/panchang-helpers.util";
import { usePanchangGeolocation } from "@/features/home/components/daily-panchang/use-panchang-geolocation";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@/lib/paths";
import styles from "./horoscope.module.css";

interface HoroscopeRailProps {
  initialPanchang: AstrologyPanchangData;
  locale: string;
}

interface PlanetaryRow {
  name: string;
  sign: string;
}

const DEFAULT_PLANETS: PlanetaryRow[] = [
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

const PLANET_ICONS: Record<string, ComponentType<{ size?: number }>> = {
  Sun,
  Moon,
  Mars: Flame,
  Mercury: Orbit,
  Jupiter: Sparkles,
  Venus: Star,
  Saturn: Compass,
};

/**
 * Sticky right rail for `/astrology/horoscope` combining geolocation-aware
 * Today's Panchang (auspicious vs inauspicious), planetary transits, and
 * a single consolidated consultation CTA.
 */
export function HoroscopeRail({ initialPanchang, locale }: HoroscopeRailProps) {
  const t = useTranslations("Horoscope");
  const format = useFormatter();
  const { panchang, locationLabel, timeZone, isUpdating, refreshLocation } =
    usePanchangGeolocation({ initialPanchang, locale });
  const [planets, setPlanets] = useState<PlanetaryRow[]>(DEFAULT_PLANETS);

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
  const rahuWindow = findPeriodWindow(
    panchang.inauspicious_period ?? [],
    "Rahu",
    formatLocalTime,
  );
  const abhijitWindow = formatIsoWindow(
    (panchang.auspicious_period ?? []).find((p) =>
      p.name.toLowerCase().includes("abhijit"),
    )?.period?.[0],
    formatLocalTime,
  );

  return (
    <aside className={styles.stickyRail}>
      {/* Today's Panchang Overview */}
      <Box className={styles.railSection}>
        <Group justify="space-between" align="center" mb="sm" gap="xs" wrap="wrap">
          <Group gap={6} wrap="nowrap">
            <Sun size={16} color="var(--app-primary)" aria-hidden="true" />
            <Title order={3} fz="md" fw={700} c="jet.7">
              {t("sidebar.overview")}
            </Title>
          </Group>

          <Button
            variant="subtle"
            color="gray"
            size="compact-xs"
            px={6}
            leftSection={<MapPin size={12} color="var(--app-primary)" />}
            rightSection={
              <RefreshCw
                size={11}
                aria-hidden="true"
                className={cx(isUpdating && styles.refreshSpin)}
              />
            }
            aria-busy={isUpdating}
            onClick={() => {
              if (!isUpdating) {
                void refreshLocation();
              }
            }}
            style={{ transition: "none", transform: "none" }}
          >
            {locationLabel}
          </Button>
        </Group>

        <Box className={styles.panchangMetaRow}>
          <div>
            <Text fz={11} fw={600} c="jet.5">
              {t("sidebar.tithi")}
            </Text>
            <Text fz="xs" fw={600} c="jet.7" lineClamp={1}>
              {primaryTithi}
            </Text>
          </div>
          <div>
            <Text fz={11} fw={600} c="jet.5">
              {t("sidebar.nakshatra")}
            </Text>
            <Text fz="xs" fw={600} c="jet.7" lineClamp={1}>
              {primaryNakshatra}
            </Text>
          </div>
          <div>
            <Text fz={11} fw={600} c="jet.5">
              {t("sidebar.sunrise")}
            </Text>
            <Text
              fz="xs"
              fw={600}
              c="jet.7"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {sunriseLabel}
            </Text>
          </div>
          <div>
            <Text fz={11} fw={600} c="jet.5">
              {t("sidebar.sunset")}
            </Text>
            <Text
              fz="xs"
              fw={600}
              c="jet.7"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {sunsetLabel}
            </Text>
          </div>
        </Box>

        <Stack gap="xs" mt="sm">
          <Box className={cx(styles.muhuratBand, styles.muhuratGood)}>
            <Group gap={6} wrap="nowrap">
              <Sparkles
                size={14}
                style={{ flexShrink: 0 }}
                aria-hidden="true"
              />
              <Text fz="xs" fw={600}>
                Abhijit Muhurat
              </Text>
            </Group>
            <Text
              fz="xs"
              fw={700}
              style={{
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {abhijitWindow}
            </Text>
          </Box>

          <Box className={cx(styles.muhuratBand, styles.muhuratAvoid)}>
            <Group gap={6} wrap="nowrap">
              <AlertTriangle
                size={14}
                style={{ flexShrink: 0 }}
                aria-hidden="true"
              />
              <Text fz="xs" fw={600}>
                Rahu Kalam
              </Text>
            </Group>
            <Text
              fz="xs"
              fw={700}
              style={{
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {rahuWindow}
            </Text>
          </Box>
        </Stack>
      </Box>

      {/* Planetary Positions */}
      <Box className={styles.railSection}>
        <Group gap={6} mb="sm">
          <Compass size={16} color="var(--app-primary)" aria-hidden="true" />
          <Title order={3} fz="md" fw={700} c="jet.7">
            {t("sidebar.planetaryPosition")}
          </Title>
        </Group>

        <Stack gap={0}>
          {planets.slice(0, 7).map((planet) => {
            const IconComp = PLANET_ICONS[planet.name] ?? Orbit;

            return (
              <Box key={planet.name} className={styles.planetRow}>
                <span className={styles.planetBadge} aria-hidden="true">
                  <IconComp size={13} />
                </span>
                <Text fz="xs" fw={600} c="jet.7">
                  {planet.name}
                </Text>
                <Badge variant="light" color="garnet" size="xs" radius="sm">
                  {planet.sign}
                </Badge>
              </Box>
            );
          })}
        </Stack>
      </Box>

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
