"use client";

import { useCallback } from "react";
import { Box, Button, Container, Group, Stack, Text } from "@mantine/core";
import {
  Ban,
  Calendar,
  CheckCircle2,
  MapPin,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "@repo/design/lucide";
import type { AstrologyPanchangData } from "@repo/lib/contracts/index";
import { cx } from "@repo/design/cn";
import { useFormatter } from "next-intl";
import {
  MoonriseSvg,
  MoonsetSvg,
  SunriseSvg,
  SunsetSvg,
} from "./components/celestial-svgs.component";
import classes from "./daily-panchang.module.css";
import { FullPanchangLink } from "./components/full-panchang-link";
import {
  deriveGoodForToday,
  findPeriodWindow,
  formatIsoWindow,
} from "./utils/panchang-helpers.util";
import { usePanchangGeolocation } from "./hooks/use-panchang-geolocation";

export interface DailyPanchangSectionProps {
  panchang: AstrologyPanchangData;
  locale: string;
}

function SolarArcDecoration() {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={classes.solarBackdrop}
    >
      <circle cx="140" cy="140" r="120" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="140"
        cy="140"
        r="86"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle cx="140" cy="140" r="46" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Bold editorial homepage Today's Panchang section with a Jet-Forest solar/lunar
 * focal stage (crisp inline geometric SVGs) and an icon-led Shubh / Ashubh timing board.
 */
export function DailyPanchangSection({
  panchang: initialPanchang,
  locale,
}: DailyPanchangSectionProps) {
  const format = useFormatter();
  const { panchang, locationLabel, timeZone, isUpdating, refreshLocation } =
    usePanchangGeolocation({
      initialPanchang,
      locale,
    });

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

  const dateLabel = format.dateTime(new Date(), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  });
  const auspiciousPeriods = panchang.auspicious_period ?? [];
  const inauspiciousPeriods = panchang.inauspicious_period ?? [];
  const favorableActivities = deriveGoodForToday(
    auspiciousPeriods,
    formatLocalTime,
  );

  const primaryTithi = panchang.tithi?.[0];
  const primaryNakshatra = panchang.nakshatra?.[0];
  const primaryYoga = panchang.yoga?.[0];
  const primaryKarana = panchang.karana?.[0];

  const tithiTitle = primaryTithi?.name || "Panchang";
  const pakshaLabel = primaryTithi?.paksha || "";
  const nakshatraLabel = primaryNakshatra
    ? `${primaryNakshatra.name}${primaryNakshatra.lord?.vedic_name ? ` (${primaryNakshatra.lord.vedic_name})` : ""}`
    : "—";

  const celestialTiles = [
    {
      label: "Sunrise",
      time: formatLocalTime(panchang.sunrise),
      icon: <SunriseSvg />,
    },
    {
      label: "Sunset",
      time: formatLocalTime(panchang.sunset),
      icon: <SunsetSvg />,
    },
    {
      label: "Moonrise",
      time: formatLocalTime(panchang.moonrise),
      icon: <MoonriseSvg />,
    },
    {
      label: "Moonset",
      time: formatLocalTime(panchang.moonset),
      icon: <MoonsetSvg />,
    },
  ];

  return (
    <section className={classes.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <Group
          justify="space-between"
          align="flex-end"
          mb="xl"
          wrap="wrap"
          gap="md"
        >
          <div>
            <h2 className="section-heading-premium mb-0">
              <span>Today&apos;s Panchang</span>
            </h2>
            <Box className={classes.metaStrip}>
              <span className={classes.metaItem}>
                <Calendar size={15} color="var(--app-primary)" />
                <span>{dateLabel}</span>
              </span>
              <Button
                variant="subtle"
                color="gray"
                size="compact-xs"
                leftSection={<MapPin size={14} color="var(--app-primary)" />}
                rightSection={
                  <RefreshCw
                    size={12}
                    aria-hidden="true"
                    className={cx(isUpdating && classes.refreshSpin)}
                  />
                }
                aria-busy={isUpdating}
                onClick={() => {
                  if (!isUpdating) {
                    void refreshLocation();
                  }
                }}
                className={classes.locationButton}
                aria-label="Refresh Panchang for your location"
              >
                {locationLabel}
              </Button>
            </Box>
          </div>

          <FullPanchangLink />
        </Group>

        <Box className={classes.board}>
          {/* Left Focal Stage: Jet-Forest + Celestial Geometric SVGs */}
          <Box className={classes.focalStage}>
            <SolarArcDecoration />

            <Box className={classes.vaaraBadgeRow}>
              <span className={classes.vaaraChip}>
                {panchang.vaara || "Today"}
              </span>
              {pakshaLabel ? (
                <span className={classes.pakshaChip}>{pakshaLabel}</span>
              ) : null}
            </Box>

            <Box className={classes.tithiBlock}>
              <div className={classes.tithiEyebrow}>Today&apos;s Tithi</div>
              <div className={classes.tithiTitle}>{tithiTitle}</div>

              <Box className={classes.almanacInline}>
                <span>
                  Nakshatra:{" "}
                  <span className={classes.almanacHighlight}>
                    {nakshatraLabel}
                  </span>
                </span>
                <span>
                  Yoga:{" "}
                  <span className={classes.almanacHighlight}>
                    {primaryYoga?.name || "—"}
                  </span>{" "}
                  · Karana:{" "}
                  <span className={classes.almanacHighlight}>
                    {primaryKarana?.name || "—"}
                  </span>
                </span>
              </Box>
            </Box>

            <Box className={classes.solarGrid}>
              {celestialTiles.map((tile) => (
                <Box key={tile.label} className={classes.solarItem}>
                  <span className={classes.celestialIcon}>{tile.icon}</span>
                  <Box style={{ minWidth: 0 }}>
                    <div className={classes.solarLabel}>{tile.label}</div>
                    <div className={classes.solarTime}>{tile.time}</div>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Stage: Icon-Led Auspicious & Inauspicious Timing Board */}
          <Box className={classes.timingStage}>
            <Stack gap="sm">
              <Box className={classes.sectionLabelRow}>
                <Sparkles size={15} color="var(--app-primary)" />
                <span className={classes.sectionLabelText}>
                  Auspicious Timings (Shubh Muhurat)
                </span>
              </Box>

              {auspiciousPeriods.slice(0, 3).map((item) => (
                <Box key={item.id} className={classes.shubhRow}>
                  <span className={classes.shubhLeft}>
                    <ShieldCheck size={16} className={classes.shubhIcon} />
                    <span>{item.name}</span>
                  </span>
                  <span className={classes.timeValue}>
                    {formatIsoWindow(item.period?.[0], formatLocalTime)}
                  </span>
                </Box>
              ))}
            </Stack>

            <Box className={classes.goodForSection}>
              <Stack gap="xs">
                <Box className={classes.sectionLabelRow}>
                  <CheckCircle2
                    size={15}
                    color="var(--app-primary)"
                  />
                  <span className={classes.sectionLabelText}>
                    Today is Good For
                  </span>
                </Box>

                {favorableActivities.length > 0 ? (
                  favorableActivities.map((activity) => (
                    <Box key={activity.key} className={classes.goodForItem}>
                      <span className={classes.goodForLeft}>
                        <CheckCircle2
                          size={14}
                          color="var(--app-primary)"
                        />
                        <span>{activity.label}</span>
                      </span>
                      <span className={classes.goodForTime}>
                        {activity.windowText}
                      </span>
                    </Box>
                  ))
                ) : (
                  <Text size="sm" c="dimmed">
                    Daily spiritual practices, routine work, and quiet
                    reflection.
                  </Text>
                )}
              </Stack>
            </Box>

            <Box className={classes.ashubhBox}>
              <Stack gap="xs">
                <Box className={classes.sectionLabelRow}>
                  <ShieldAlert
                    size={15}
                    color="var(--mantine-color-aibMaroon-7)"
                  />
                  <span className={classes.ashubhTitle}>
                    Non-Auspicious Timings (Avoid New Starts)
                  </span>
                </Box>

                <Box className={classes.ashubhRow}>
                  <span className={classes.ashubhLeft}>
                    <Ban size={13} className={classes.ashubhIcon} />
                    <span>Rahu Kalam</span>
                  </span>
                  <span className={classes.timeValue}>
                    {findPeriodWindow(
                      inauspiciousPeriods,
                      "Rahu",
                      formatLocalTime,
                    )}
                  </span>
                </Box>

                <Box className={classes.ashubhRow}>
                  <span className={classes.ashubhLeft}>
                    <Ban size={13} className={classes.ashubhIcon} />
                    <span>Yamaganda</span>
                  </span>
                  <span className={classes.timeValue}>
                    {findPeriodWindow(
                      inauspiciousPeriods,
                      "Yamaganda",
                      formatLocalTime,
                    )}
                  </span>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Box>
      </Container>
    </section>
  );
}

export default DailyPanchangSection;
