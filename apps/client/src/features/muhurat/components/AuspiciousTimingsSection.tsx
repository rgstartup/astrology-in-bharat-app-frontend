import { SimpleGrid, Text, ThemeIcon } from "@mantine/core";
import { ArrowRight, ShieldCheck, Sparkles } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import type { ChaughadiyaPeriod } from "../types/chaughadiya";
import {
  formatTimeRange,
  getQualityMeta,
  type TimeFormatter,
} from "../utils/muhurat-helpers";
import classes from "./muhurat-page.module.css";

interface AuspiciousTimingsSectionProps {
  periods: ChaughadiyaPeriod[];
  formatLocalTime: TimeFormatter;
}

function periodKey(period: ChaughadiyaPeriod): string {
  return `${period.isDay ? "day" : "night"}-${period.start.getTime()}`;
}

function NextBadge({ isNext }: { isNext: boolean }) {
  if (!isNext) return null;
  return (
    <span className={classes.nextBadgeGroup}>
      <span className={classes.nextBadge}>NEXT</span>
      <ArrowRight size={14} className={classes.nextArrow} aria-hidden="true" />
    </span>
  );
}

export function AuspiciousTimingsSection({
  periods,
  formatLocalTime,
}: AuspiciousTimingsSectionProps) {
  const items = periods.slice(0, 5);

  return (
    <section
      className={classes.summarySection}
      aria-label="Auspicious Timings Today"
    >
      <h2 className={classes.sectionTitle}>
        <Sparkles size={18} className={classes.sectionIcon} />
        Auspicious Timings Today
      </h2>

      {items.length === 0 ? (
        <div className={classes.emptySummary}>
          <ShieldCheck size={30} className={classes.emptyIcon} />
          <Text fw={600} mt="sm" c="var(--app-text)">
            No upcoming auspicious periods
          </Text>
          <Text size="sm" c="var(--app-text-secondary)" mt="xs">
            All favourable periods for today have elapsed
          </Text>
        </div>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 5 }} spacing="md">
          {items.map((period, index) => {
            const quality = getQualityMeta(period.type);
            const Icon = quality.icon;
            const isNext = index === 0;

            return (
              <div
                key={periodKey(period)}
                className={cx(
                  classes.summaryCard,
                  isNext && classes.summaryCardNext,
                )}
              >
                <div className={classes.summaryCardTop}>
                  <ThemeIcon
                    size={46}
                    radius="xl"
                    variant="light"
                    style={{
                      backgroundColor: quality.bg,
                      color: quality.color,
                    }}
                    aria-label={quality.ariaLabel}
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </ThemeIcon>
                  <NextBadge isNext={isNext} />
                </div>

                <div className={classes.summaryCardBody}>
                  <span className={classes.summaryCardName}>{period.name}</span>
                  <span className={classes.summaryCardTime}>
                    {formatTimeRange(
                      period.start.toISOString(),
                      period.end.toISOString(),
                      formatLocalTime,
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </SimpleGrid>
      )}
    </section>
  );
}
