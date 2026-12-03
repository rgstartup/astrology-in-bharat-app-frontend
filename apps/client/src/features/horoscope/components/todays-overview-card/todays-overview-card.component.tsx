"use client";

import {
  Box,
  Group,
  Paper,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { cx } from "@repo/design/cn";
import styles from "./todays-overview-card.module.css";

export interface TimeWindow {
  start: string;
  end: string;
}

export interface TodaysOverviewCardProps {
  title?: string;
  tithi: string;
  nakshatra: string;
  sunrise: string;
  sunset: string;
  sunriseIso?: string | null;
  sunsetIso?: string | null;
  abhijit: TimeWindow;
  rahuKalam: TimeWindow;
  location: string;
  isUpdating?: boolean;
  onChangeLocation?: () => void;
}

function parseClockMinutes(timeStr: string): number | null {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = Number.parseInt(match[1] ?? "0", 10);
  const mins = Number.parseInt(match[2] ?? "0", 10);
  const meridiem = (match[3] ?? "").toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;
  return hours * 60 + mins;
}

function computeDaylightDuration(
  sunrise: string,
  sunset: string,
  sunriseIso?: string | null,
  sunsetIso?: string | null,
): string {
  if (sunriseIso && sunsetIso) {
    const startMs = Date.parse(sunriseIso);
    const endMs = Date.parse(sunsetIso);
    if (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs) {
      const totalMins = Math.round((endMs - startMs) / 60_000);
      return `${Math.floor(totalMins / 60)}h ${totalMins % 60}m`;
    }
  }

  const startMin = parseClockMinutes(sunrise);
  const endMin = parseClockMinutes(sunset);
  if (startMin !== null && endMin !== null && endMin > startMin) {
    const diff = endMin - startMin;
    return `${Math.floor(diff / 60)}h ${diff % 60}m`;
  }

  return "—";
}

function formatWindowRange(window: TimeWindow): string {
  if (
    !window.start ||
    !window.end ||
    window.start === "—" ||
    window.end === "—"
  ) {
    return "Unavailable";
  }
  return `${window.start} – ${window.end}`;
}

/**
 * Editorial Mantine-first "Today's Overview" Panchang card using hairline
 * typographic splits, dotted solar daylight arc, and restrained Muhurat rows.
 */
export function TodaysOverviewCard({
  title = "Today's Overview",
  tithi,
  nakshatra,
  sunrise,
  sunset,
  sunriseIso,
  sunsetIso,
  abhijit,
  rahuKalam,
  location,
  isUpdating = false,
  onChangeLocation,
}: TodaysOverviewCardProps) {
  const daylightDuration = computeDaylightDuration(
    sunrise,
    sunset,
    sunriseIso,
    sunsetIso,
  );

  return (
    <Paper
      component="section"
      withBorder
      radius="lg"
      p="lg"
      className={styles.card}
      aria-label={title}
    >
      <Stack gap="md">
        <Group justify="space-between" align="center" gap="sm" wrap="nowrap">
          <Title order={2} fz={18} fw={700} c="aibInk.7">
            {title}
          </Title>

          <UnstyledButton
            type="button"
            className={styles.locationButton}
            aria-label="Change location"
            aria-busy={isUpdating}
            onClick={onChangeLocation}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--app-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ display: "block", flexShrink: 0 }}
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <Text component="span" fz={12} fw={600} lh={1}>
              {location}
            </Text>
          </UnstyledButton>
        </Group>

        <Box className={styles.metaSplit}>
          <div>
            <Text className={styles.upperLabel}>TITHI</Text>
            <Text fz={15} fw={700} c="aibInk.7" mt={4} truncate="end">
              {tithi}
            </Text>
          </div>
          <div className={styles.metaCellRight}>
            <Text className={styles.upperLabel}>NAKSHATRA</Text>
            <Text fz={15} fw={700} c="aibInk.7" mt={4} truncate="end">
              {nakshatra}
            </Text>
          </div>
        </Box>

        <Box>
          <Group justify="space-between" align="center">
            <Text className={styles.upperLabel}>DAYLIGHT</Text>
            <Text
              fz="xs"
              fw={600}
              c="aibInk.5"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {daylightDuration}
            </Text>
          </Group>

          <svg
            viewBox="0 0 372 96"
            className={styles.daylightSvg}
            role="img"
            aria-label={`Sunrise ${sunrise}, sunset ${sunset}`}
          >
            <line
              x1="0"
              y1="84"
              x2="372"
              y2="84"
              stroke="var(--app-border)"
              strokeWidth="2"
            />
            <path
              d="M 16 84 Q 186 -34 356 84"
              fill="none"
              stroke="var(--mantine-color-aibOrange-6)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 7"
            />
            <circle cx="16" cy="84" r="5" fill="var(--mantine-color-aibOrange-6)" />
            <circle cx="356" cy="84" r="5" fill="var(--app-primary)" />
          </svg>

          <Group justify="space-between" align="flex-start" mt={4}>
            <div>
              <Text fz={11} fw={500} c="aibInk.5">
                Sunrise
              </Text>
              <Text
                fz="sm"
                fw={700}
                c="aibInk.7"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {sunrise}
              </Text>
            </div>
            <div style={{ textAlign: "right" }}>
              <Text fz={11} fw={500} c="aibInk.5">
                Sunset
              </Text>
              <Text
                fz="sm"
                fw={700}
                c="aibInk.7"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {sunset}
              </Text>
            </div>
          </Group>
        </Box>

        <Stack gap={8}>
          <Box className={cx(styles.windowRow, styles.windowGood)}>
            <Group gap={8} wrap="nowrap" miw={0}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <div style={{ minWidth: 0 }}>
                <Text fz={13} fw={600} lh={1.2}>
                  Abhijit Muhurat
                </Text>
                <Text fz={11} fw={500} mt={2} lh={1.2}>
                  Auspicious · good for new starts
                </Text>
              </div>
            </Group>
            <Text
              fz={13}
              fw={700}
              style={{
                whiteSpace: "nowrap",
                fontVariantNumeric: "tabular-nums",
                flexShrink: 0,
              }}
            >
              {formatWindowRange(abhijit)}
            </Text>
          </Box>

          <Box className={cx(styles.windowRow, styles.windowAvoid)}>
            <Group gap={8} wrap="nowrap" miw={0}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
              <div style={{ minWidth: 0 }}>
                <Text fz={13} fw={600} lh={1.2}>
                  Rahu Kalam
                </Text>
                <Text fz={11} fw={500} mt={2} lh={1.2}>
                  Avoid · inauspicious period
                </Text>
              </div>
            </Group>
            <Text
              fz={13}
              fw={700}
              style={{
                whiteSpace: "nowrap",
                fontVariantNumeric: "tabular-nums",
                flexShrink: 0,
              }}
            >
              {formatWindowRange(rahuKalam)}
            </Text>
          </Box>
        </Stack>
      </Stack>
    </Paper>
  );
}
