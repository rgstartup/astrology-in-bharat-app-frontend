import { SimpleGrid } from "@mantine/core";
import { Moon, Sun } from "@repo/design/lucide";
import type { ChaughadiyaPeriod } from "../types/chaughadiya";
import type { TimeFormatter } from "../utils/muhurat-helpers";
import {
  formatDurationHm,
  getAveragePeriodDurationMin,
  getPeriodStatus,
  normalizeAxisBounds,
} from "../utils/time-utils";
import { PeriodTile } from "./PeriodTile";
import classes from "./muhurat-page.module.css";

interface DetailedScheduleSectionProps {
  dayPeriods: ChaughadiyaPeriod[];
  nightPeriods: ChaughadiyaPeriod[];
  nowMs: number;
  formatLocalTime: TimeFormatter;
}

function periodKey(period: ChaughadiyaPeriod): string {
  return `${period.isDay ? "day" : "night"}-${period.start.getTime()}`;
}

export function DetailedScheduleSection({
  dayPeriods,
  nightPeriods,
  nowMs,
  formatLocalTime,
}: DetailedScheduleSectionProps) {
  if (dayPeriods.length === 0 && nightPeriods.length === 0) {
    return null;
  }

  const allPeriods = [...dayPeriods, ...nightPeriods];
  const { axisStartMs } = normalizeAxisBounds(dayPeriods, allPeriods, nowMs);

  const dayDurationLabel = formatDurationHm(
    getAveragePeriodDurationMin(dayPeriods),
  );
  const nightDurationLabel = formatDurationHm(
    getAveragePeriodDurationMin(nightPeriods),
  );

  return (
    <section
      className={classes.scheduleSection}
      aria-label="Detailed Schedule"
    >
      {dayPeriods.length > 0 && (
        <div className={classes.scheduleGroup}>
          <div className={classes.scheduleHeader}>
            <h2 className={classes.scheduleTitleGroup}>
              <Sun size={18} className={classes.sectionIcon} />
              Daytime
            </h2>
            <span className={classes.scheduleDuration}>{dayDurationLabel}</span>
          </div>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
            {dayPeriods.map((period) => (
              <PeriodTile
                key={periodKey(period)}
                period={period}
                status={getPeriodStatus(period, nowMs, axisStartMs)}
                formatLocalTime={formatLocalTime}
              />
            ))}
          </SimpleGrid>
        </div>
      )}

      {nightPeriods.length > 0 && (
        <div className={classes.scheduleGroup}>
          <div className={classes.scheduleHeader}>
            <h2 className={classes.scheduleTitleGroup}>
              <Moon size={18} className={classes.sectionIcon} />
              Nighttime
            </h2>
            <span className={classes.scheduleDuration}>
              {nightDurationLabel}
            </span>
          </div>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
            {nightPeriods.map((period) => (
              <PeriodTile
                key={periodKey(period)}
                period={period}
                status={getPeriodStatus(period, nowMs, axisStartMs)}
                formatLocalTime={formatLocalTime}
              />
            ))}
          </SimpleGrid>
        </div>
      )}
    </section>
  );
}
