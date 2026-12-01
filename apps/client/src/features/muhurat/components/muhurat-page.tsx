"use client";

import { useCallback, useMemo, useState } from "react";
import {
  Box,
  Button,
  ScrollArea,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { DonutChart } from "@repo/design/mantine";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  RefreshCw,
  Sun,
  Moon,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Info,
  ChevronDown,
  Sparkles,
  Star,
  Flame,
} from "@repo/design/lucide";
import { VedicIconSolid } from "@repo/design/icons";
import { cx } from "@repo/design/cn";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import { useFormatter, useTimeZone } from "next-intl";
import { useMuhurat } from "../hooks/use-muhurat";
import {
  formatTimeRange,
  formatDisplayDate,
  CHAUGHADIYA_GUIDE,
  CHAUGHADIYA_VEDIC_ICONS,
  type TimeFormatter,
} from "../utils/muhurat-helpers";
import type { ChaughadiyaPeriod, ChaughadiyaType } from "../types/chaughadiya";
import classes from "./muhurat-page.module.css";

interface RawMuhuratTiming {
  id: number;
  name: string;
  type: ChaughadiyaType;
  vela: string | null;
  is_day: boolean;
  start: string;
  end: string;
}

interface MuhuratPageProps {
  initialMuhurat?: RawMuhuratTiming[] | null;
  locale: string;
}

/** Semantic styling for the three auspiciousness classes, using --app tokens. */
function getTypeStyles(type: ChaughadiyaType) {
  switch (type) {
    case "Auspicious":
      return {
        bg: "var(--app-success-bg, rgba(38, 115, 77, 0.1))",
        border: "var(--app-success-border, rgba(38, 115, 77, 0.3))",
        text: "var(--app-success, #26734d)",
        label: "Most Auspicious",
      };
    case "Good":
      return {
        bg: "var(--app-warning-bg, rgba(154, 91, 0, 0.1))",
        border: "var(--app-warning-border, rgba(154, 91, 0, 0.3))",
        text: "var(--app-warning, #9a5b00)",
        label: "Good",
      };
    case "Inauspicious":
      return {
        bg: "var(--app-error-bg, rgba(180, 35, 24, 0.08))",
        border: "var(--app-error-border, rgba(180, 35, 24, 0.25))",
        text: "var(--app-error, #b42318)",
        label: "Inauspicious",
      };
    default:
      return {
        bg: "var(--app-surface-secondary, #F5F6F5)",
        border: "var(--app-border, #E5E9E6)",
        text: "var(--app-text-secondary, #58665F)",
        label: "Unknown",
      };
  }
}

function TypeBadge({
  type,
  large = false,
  onDark = false,
}: {
  type: ChaughadiyaType;
  large?: boolean;
  onDark?: boolean;
}) {
  const s = getTypeStyles(type);
  return (
    <span
      className={cx(classes.typeBadge, large && classes.typeBadgeLarge)}
      style={
        onDark
          ? {
              color: s.text,
              backgroundColor: "rgba(255,255,255,0.95)",
              borderColor: "transparent",
            }
          : { color: s.text, backgroundColor: s.bg, borderColor: s.border }
      }
    >
      {s.label}
    </span>
  );
}

/** Stable composite key — API `id` alone may not be unique across day/night. */
function periodKey(period: ChaughadiyaPeriod): string {
  // `id` may not be unique per the API contract, so include the section and
  // the period's start time for a stable, unique key across renders.
  return `${period.isDay ? "day" : "night"}-${period.start.getTime()}`;
}

const MUHURAT_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology", href: "/astrology" },
  { label: "Muhurat" },
];

export function MuhuratPage({ initialMuhurat, locale }: MuhuratPageProps) {
  const format = useFormatter();
  const intlTimeZone = useTimeZone();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const {
    dayPeriods,
    nightPeriods,
    currentPeriod,
    upcomingAuspiciousPeriods,
    locationLabel,
    timeZone,
    isLoading,
    isLocationLoading,
    error,
    refreshLocation,
    setSelectedDate,
    selectedDate,
  } = useMuhurat({ initialMuhurat, locale });

  const resolvedTimeZone = timeZone || intlTimeZone || "Asia/Kolkata";

  const formatLocalTime = useCallback<TimeFormatter>(
    (iso?: string | null): string => {
      if (!iso) return "—";
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return "—";
      return format.dateTime(date, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: resolvedTimeZone,
      });
    },
    [format, resolvedTimeZone],
  );

  const dateLabel = formatDisplayDate(selectedDate, locale, resolvedTimeZone);

  const navigateDate = useCallback(
    (days: number) => {
      const newDate = new Date(selectedDate);
      newDate.setDate(newDate.getDate() + days);
      setSelectedDate(newDate);
    },
    [selectedDate, setSelectedDate],
  );

  const isToday = useMemo(() => {
    const today = new Date();
    return (
      selectedDate.getDate() === today.getDate() &&
      selectedDate.getMonth() === today.getMonth() &&
      selectedDate.getFullYear() === today.getFullYear()
    );
  }, [selectedDate]);

  // Ratio of each period's duration to its day/night section total → proportional widths.
  const totalDayMinutes = useMemo(
    () => dayPeriods.reduce((sum, p) => sum + p.duration, 0) || 1,
    [dayPeriods],
  );
  const totalNightMinutes = useMemo(
    () => nightPeriods.reduce((sum, p) => sum + p.duration, 0) || 1,
    [nightPeriods],
  );

  const selectedPeriod = useMemo(
    () =>
      [...dayPeriods, ...nightPeriods].find(
        (p) => periodKey(p) === selectedKey,
      ) ?? null,
    [dayPeriods, nightPeriods, selectedKey],
  );

  // Use selectedDate as the reference time so timeline/schedule active/elapsed
  // states stay consistent with the hero's current period (sandbox periods may
  // be for a different date than real now).
  const nowMs = selectedDate.getTime();

  const renderScheduleRow = (period: ChaughadiyaPeriod) => {
    const styles = getTypeStyles(period.type);
    const isActive =
      period.start.getTime() <= nowMs && period.end.getTime() > nowMs;
    const isElapsed = period.end.getTime() <= nowMs;

    return (
      <div
        key={periodKey(period)}
        className={cx(
          classes.scheduleRow,
          isActive && classes.scheduleRowActive,
          isElapsed && classes.scheduleRowElapsed,
        )}
      >
        <div className={classes.scheduleInfo}>
          <div className={classes.scheduleName}>
            <span
              className={classes.typeIndicator}
              style={{ backgroundColor: styles.text }}
            />
            {period.name}
            {period.vela && (
              <span className={classes.velaTag}>{period.vela}</span>
            )}
          </div>
          <div className={classes.scheduleMeta}>
            <span className={classes.scheduleTime}>
              {formatLocalTime(period.start.toISOString())} –{" "}
              {formatLocalTime(period.end.toISOString())}
            </span>
            <span className={classes.scheduleDuration}>
              {period.duration} min
            </span>
          </div>
        </div>
        <div className={classes.scheduleRight}>
          {isActive && <span className={classes.nowBadge}>Now</span>}
          <TypeBadge type={period.type} />
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className={classes.page}>
        <div className={classes.header}>
          <div className={classes.headerLeft}>
            <h1 className={classes.pageTitle}>Muhurat</h1>
            <p className={classes.pageSubtitle}>
              Find auspicious timings throughout the day
            </p>
          </div>
        </div>
        <div className={classes.loadingState}>
          <div className={classes.spinner} />
          <Text size="sm" c="var(--app-text-muted)">
            Calculating Chaughadiya timings…
          </Text>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={classes.page}>
        <div className={classes.header}>
          <div className={classes.headerLeft}>
            <h1 className={classes.pageTitle}>Muhurat</h1>
            <p className={classes.pageSubtitle}>
              Find auspicious timings throughout the day
            </p>
          </div>
        </div>
        <div className={classes.errorState}>
          <AlertTriangle size={44} style={{ color: "var(--app-error)" }} />
          <Text fw={600} mt="md" c="var(--app-text)">
            Unable to load Muhurat
          </Text>
          <Text size="sm" c="var(--app-text-secondary)" mt="xs" maw={420}>
            {error}
          </Text>
          <Button
            variant="filled"
            color="garnet"
            onClick={refreshLocation}
            mt="md"
            leftSection={<RefreshCw size={16} />}
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={classes.page}>
      {/* A. Shared hero banner with breadcrumb */}
      <AstrologyHero breadcrumbs={MUHURAT_BREADCRUMBS} align="left">
        <Stack gap={6}>
          <Title order={1}>Muhurat</Title>
          <Box className={classes.heroControls}>
            <div className={classes.dateNav}>
              <button
                type="button"
                onClick={() => navigateDate(-1)}
                aria-label="Previous day"
                className={classes.navButton}
              >
                <ChevronLeft size={18} />
              </button>
              <Button
                variant={isToday ? "filled" : "light"}
                color="garnet"
                size="compact-sm"
                onClick={() => setSelectedDate(new Date())}
                className={classes.todayButton}
              >
                Today
              </Button>
              <div className={classes.dateDisplay}>
                <Calendar size={16} className={classes.dateIcon} />
                <span className={classes.dateText}>{dateLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => navigateDate(1)}
                aria-label="Next day"
                className={classes.navButton}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={refreshLocation}
              disabled={isLocationLoading}
              aria-busy={isLocationLoading}
              className={classes.locationButton}
            >
              <MapPin size={14} />
              <span>{locationLabel}</span>
              {isLocationLoading && (
                <RefreshCw size={12} className={classes.refreshSpin} />
              )}
            </button>
          </Box>
        </Stack>
      </AstrologyHero>

      {/* B. Current / next Chaughadiya hero */}
      <section className={classes.heroSection} aria-label="Current Chaughadiya">
        {currentPeriod ? (
          <HeroCard
            period={currentPeriod}
            nowMs={nowMs}
            formatLocalTime={formatLocalTime}
          />
        ) : (
          <div className={cx(classes.heroCard, classes.heroEmpty)}>
            <Clock size={40} className={classes.emptyIcon} />
            <Text fw={600} mt="md" c="#fff">
              No active period
            </Text>
            <Text size="sm" mt={4} style={{ color: "rgba(255,255,255,0.7)" }}>
              The next Chaughadiya will begin shortly
            </Text>
          </div>
        )}
      </section>

      {/* C. Day / Night radial time wheels */}
      <section
        className={classes.wheelSection}
        aria-label="Chaughadiya time wheels"
      >
        <div className={classes.wheelsContainer}>
          <TimeWheel
            periods={dayPeriods}
            label="Daytime Chaughadiya"
            iconName="surya"
          />
          <TimeWheel
            periods={nightPeriods}
            label="Nighttime Chaughadiya"
            iconName="chandra"
          />
        </div>

        {selectedPeriod && (
          <PeriodDetailPanel
            period={selectedPeriod}
            onClose={() => setSelectedKey(null)}
            formatLocalTime={formatLocalTime}
          />
        )}
      </section>

      {/* D. Detailed schedule */}
      <section
        className={classes.scheduleSection}
        aria-label="Detailed Chaughadiya schedule"
      >
        <h2 className={classes.sectionTitle}>Detailed Schedule</h2>

        <div className={classes.schedulePanel}>
          <div className={classes.scheduleHeader}>
            <div className={classes.scheduleHeaderLeft}>
              <Sun size={16} className={classes.scheduleIcon} />
              <span>Daytime</span>
            </div>
            <span className={classes.schedulePeriodCount}>
              {dayPeriods.length} periods
            </span>
          </div>
          <div
            className={classes.scheduleList}
            role="group"
            aria-label="Daytime schedule"
          >
            {dayPeriods.map((period) => renderScheduleRow(period))}
          </div>
        </div>

        <div className={classes.schedulePanel}>
          <div className={classes.scheduleHeader}>
            <div className={classes.scheduleHeaderLeft}>
              <Moon size={16} className={classes.scheduleIcon} />
              <span>Nighttime</span>
            </div>
            <span className={classes.schedulePeriodCount}>
              {nightPeriods.length} periods
            </span>
          </div>
          <div
            className={classes.scheduleList}
            role="group"
            aria-label="Nighttime schedule"
          >
            {nightPeriods.map((period) => renderScheduleRow(period))}
          </div>
        </div>
      </section>

      {/* E. Auspicious timing summary */}
      <section
        className={classes.summarySection}
        aria-label="Auspicious timing summary"
      >
        <h2 className={classes.sectionTitle}>
          <Sparkles size={18} className={classes.sectionIcon} />
          Auspicious Timings Today
        </h2>
        {upcomingAuspiciousPeriods.length > 0 ? (
          <div className={classes.summaryList}>
            {upcomingAuspiciousPeriods.slice(0, 5).map((period, index) => {
              const styles = getTypeStyles(period.type);
              const isNext = index === 0;
              return (
                <div
                  key={periodKey(period)}
                  className={cx(
                    classes.summaryItem,
                    isNext && classes.summaryItemNext,
                  )}
                >
                  <div className={classes.summaryItemMain}>
                    <span
                      className={cx(
                        classes.summaryTypeDot,
                        isNext && classes.summaryTypeDotNext,
                      )}
                      style={{ backgroundColor: styles.text }}
                    />
                    <div className={classes.summaryItemInfo}>
                      <div className={classes.summaryItemName}>
                        {period.name}
                        {isNext && (
                          <span className={classes.nextBadge}>Next</span>
                        )}
                      </div>
                      <div className={classes.summaryItemTime}>
                        <span>
                          {formatTimeRange(
                            period.start.toISOString(),
                            period.end.toISOString(),
                            formatLocalTime,
                          )}
                        </span>
                        <span className={classes.summaryItemDuration}>
                          · {period.duration} min
                        </span>
                      </div>
                    </div>
                  </div>
                  <TypeBadge type={period.type} />
                </div>
              );
            })}
          </div>
        ) : (
          <div className={classes.emptySummary}>
            <ShieldCheck size={30} className={classes.emptyIcon} />
            <Text fw={600} mt="sm" c="var(--app-text)">
              No upcoming auspicious periods
            </Text>
            <Text size="sm" c="var(--app-text-secondary)" mt="xs">
              All favourable periods for today have elapsed
            </Text>
          </div>
        )}
      </section>

      {/* F. Chaughadiya guide */}
      <section className={classes.guideSection} aria-label="Chaughadiya guide">
        <ChaughadiyaGuide />
      </section>
    </div>
  );
}

/** Hero card — works for the active period and for the next upcoming one. */
function HeroCard({
  period,
  nowMs,
  formatLocalTime,
}: {
  period: ChaughadiyaPeriod;
  nowMs: number;
  formatLocalTime: TimeFormatter;
}) {
  const styles = getTypeStyles(period.type);
  const isActive =
    period.start.getTime() <= nowMs && period.end.getTime() > nowMs;
  const total = period.end.getTime() - period.start.getTime();
  const elapsed = Math.min(Math.max(nowMs - period.start.getTime(), 0), total);
  const progress = total > 0 ? (elapsed / total) * 100 : 0;
  const remainingMin = Math.max(
    0,
    Math.ceil((period.end.getTime() - nowMs) / 60000),
  );
  const untilStartMin = Math.max(
    0,
    Math.ceil((period.start.getTime() - nowMs) / 60000),
  );
  const guide = CHAUGHADIYA_GUIDE.find(
    (g) => g.name.toLowerCase() === period.name.toLowerCase(),
  );

  return (
    <div className={classes.heroCard}>
      <div className={classes.heroMain}>
        <div className={classes.heroInfo}>
          <div className={classes.heroBadges}>
            <TypeBadge type={period.type} large onDark />
            {period.type === "Auspicious" && (
              <Star size={14} className={classes.heroStar} />
            )}
            <span className={classes.heroSectionTag}>
              {period.isDay ? <Sun size={12} /> : <Moon size={12} />}
              {period.isDay ? "Daytime" : "Nighttime"}
            </span>
          </div>
          <h2 className={classes.heroName}>{period.name}</h2>
          <p className={classes.heroDescription}>
            {guide?.description ?? "Chaughadiya period"}
          </p>
        </div>

        <div className={classes.heroTime}>
          <div className={classes.heroTimeRange}>
            <span className={classes.heroTimeLabel}>
              {isActive ? "Current period" : "Next period"}
            </span>
            <span className={classes.heroTimeValue}>
              {formatLocalTime(period.start.toISOString())} –{" "}
              {formatLocalTime(period.end.toISOString())}
            </span>
          </div>

          {isActive ? (
            <div className={classes.heroProgress}>
              <div className={classes.heroProgressTrack}>
                <div
                  className={classes.heroProgressFill}
                  style={{
                    width: `${progress}%`,
                    backgroundColor: styles.text,
                  }}
                />
              </div>
              <div className={classes.heroProgressMeta}>
                <span>{Math.floor(elapsed / 60000)} min elapsed</span>
                <span>{remainingMin} min remaining</span>
              </div>
            </div>
          ) : (
            <div className={classes.heroUpcoming}>
              <Clock size={14} />
              <span>Starts in {untilStartMin} min</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ChaughadiyaGuide() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={classes.guideDetails}>
      <button
        type="button"
        className={classes.guideSummary}
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
      >
        <span className={classes.guideSummaryContent}>
          <span className={classes.guideTitle}>Chaughadiya Guide</span>
          <span className={classes.guideSubtitle}>
            Traditional significance of each period
          </span>
        </span>
        <span
          className={cx(
            classes.guideChevron,
            isOpen && classes.guideChevronOpen,
          )}
        >
          <ChevronDown size={18} />
        </span>
      </button>
      {isOpen && (
        <div className={classes.guideContent}>
          <div className={classes.guideGrid}>
            {CHAUGHADIYA_GUIDE.map((item) => {
              const guideIcon =
                item.type === "Auspicious" ? (
                  <Star size={14} className={classes.guideIconAuspicious} />
                ) : item.type === "Good" ? (
                  <Flame size={14} className={classes.guideIconGood} />
                ) : (
                  <AlertTriangle
                    size={14}
                    className={classes.guideIconInauspicious}
                  />
                );
              return (
                <div key={item.name} className={classes.guideCard}>
                  <div className={classes.guideCardHeader}>
                    <span
                      className={classes.guideTypeIndicator}
                      style={{ backgroundColor: getTypeStyles(item.type).text }}
                    />
                    {guideIcon}
                    <div className={classes.guideNames}>
                      <span className={classes.guideName}>{item.name}</span>
                      <span className={classes.guideSanskritName}>
                        {item.sanskritName}
                      </span>
                    </div>
                    <TypeBadge type={item.type} />
                  </div>
                  <p className={classes.guideDescription}>{item.description}</p>
                  <p className={classes.guideSignificance}>
                    {item.significance}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/** Radial time wheel for a day/night section. Each segment is a pie slice
 *  proportional to the period's duration, marked with its Vedic icon. */
function TimeWheel({
  periods,
  label,
  iconName,
}: {
  periods: ChaughadiyaPeriod[];
  label: string;
  iconName: string;
}) {
  const colorFor = (
    type: ChaughadiyaType,
  ): "green" | "yellow" | "red" | "gray" => {
    switch (type) {
      case "Auspicious":
        return "green";
      case "Good":
        return "yellow";
      case "Inauspicious":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <div className={classes.wheelPanel}>
      <div className={classes.wheelHeader}>
        <VedicIconSolid
          name={iconName}
          size="lg"
          className={classes.wheelHeaderIcon}
        />
        <span className={classes.wheelHeaderTitle}>{label}</span>
        <span className={classes.wheelHeaderCount}>
          {periods.length} periods
        </span>
      </div>

      <div className={classes.wheelWrapper}>
        <DonutChart
          data={periods.map((p) => ({
            name: p.name,
            value: p.duration,
            color: colorFor(p.type),
          }))}
          size={200}
        />
      </div>
    </div>
  );
}

/** Detail panel for a selected period (Vedic icon, Sanskrit, time, vela, significance). */
function PeriodDetailPanel({
  period,
  onClose,
  formatLocalTime,
}: {
  period: ChaughadiyaPeriod;
  onClose: () => void;
  formatLocalTime: TimeFormatter;
}) {
  const styles = getTypeStyles(period.type);
  const guide = CHAUGHADIYA_GUIDE.find(
    (g) => g.name.toLowerCase() === period.name.toLowerCase(),
  );
  const icon = CHAUGHADIYA_VEDIC_ICONS[period.name] ?? "om";

  return (
    <div
      className={classes.periodDetail}
      role="dialog"
      aria-modal="true"
      aria-label={period.name}
    >
      <div className={classes.periodDetailContent}>
        <button
          type="button"
          className={classes.periodDetailClose}
          onClick={onClose}
          aria-label="Close details"
        >
          ✕
        </button>

        <div className={classes.periodDetailHeader}>
          <VedicIconSolid
            name={icon}
            size="xl"
            className={classes.periodDetailIcon}
          />
          <div>
            <span className={classes.periodDetailName}>{period.name}</span>
            <span className={classes.periodDetailSanskrit}>
              {guide?.sanskritName ?? ""}
            </span>
            <TypeBadge type={period.type} />
            <span className={classes.periodDetailSection}>
              {period.isDay ? "Daytime" : "Nighttime"}
            </span>
          </div>
        </div>

        <div className={classes.periodDetailMeta}>
          <span>
            {formatTimeRange(
              period.start.toISOString(),
              period.end.toISOString(),
              formatLocalTime,
            )}
          </span>
          <span className={classes.periodDetailDot}>·</span>
          <span>{period.duration} min</span>
          {period.vela && (
            <>
              <span className={classes.periodDetailDot}>·</span>
              <span className={classes.periodDetailVela}>
                Vela: {period.vela}
              </span>
            </>
          )}
        </div>

        {guide && (
          <div className={classes.periodDetailSignificance}>
            <span className={classes.periodDetailLabel}>Significance</span>
            <p className={classes.periodDetailText}>{guide.significance}</p>
          </div>
        )}
      </div>
    </div>
  );
}
