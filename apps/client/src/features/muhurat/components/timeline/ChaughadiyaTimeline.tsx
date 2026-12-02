"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { Sun, Moon } from "@repo/design/lucide";
import { cn } from "@repo/design/cn";
import type { ChaughadiyaPeriod } from "../../types/chaughadiya";
import classes from "./chaughadiya-timeline.module.css";
import { CurrentTimeMarker } from "./CurrentTimeMarker";
import { TimelineHeader } from "./TimelineHeader";
import { TimelineLegend } from "./TimelineLegend";
import { TimelineRow } from "./TimelineRow";

interface ChaughadiyaTimelineProps {
  dayPeriods: ChaughadiyaPeriod[];
  nightPeriods: ChaughadiyaPeriod[];
  currentPeriod: ChaughadiyaPeriod | null;
  formatLocalTime: (iso?: string | null) => string;
  locationLabel: string;
  timeZone: string;
}

/** Minimum axis width used when the container hasn't been measured yet. */
const DEFAULT_AXIS_WIDTH = 320;

export function ChaughadiyaTimeline({
  dayPeriods,
  nightPeriods,
  currentPeriod,
  formatLocalTime,
  locationLabel,
  timeZone,
}: ChaughadiyaTimelineProps) {
  const isMobile = useMediaQuery("(max-width: 639px)");
  const [axisWidthPx, setAxisWidthPx] = useState(DEFAULT_AXIS_WIDTH);
  const axisRef = useRef<HTMLDivElement>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<ChaughadiyaPeriod | null>(null);
  const [nowMs, setNowMs] = useState(Date.now());

  // All periods in chronological order.
  const allPeriods = useMemo(() => {
    return [...dayPeriods, ...nightPeriods].sort(
      (a, b) => a.start.getTime() - b.start.getTime(),
    );
  }, [dayPeriods, nightPeriods]);

  // Time axis bounds: earliest start to latest end from the data.
  const axisStartMs = useMemo(() => {
    if (dayPeriods.length === 0) return Date.now();
    return Math.min(...dayPeriods.map((p) => p.start.getTime()));
  }, [dayPeriods]);

  const axisEndMs = useMemo(() => {
    if (allPeriods.length === 0) return Date.now() + 24 * 60 * 60 * 1000;
    return Math.max(
      ...allPeriods.map((p) => {
        const s = p.start.getTime();
        const e = p.end.getTime();
        const adjStart = s < axisStartMs ? s + 24 * 60 * 60 * 1000 : s;
        return e <= adjStart ? e + 24 * 60 * 60 * 1000 : e;
      }),
    );
  }, [allPeriods, axisStartMs]);

  const axisMs = axisEndMs - axisStartMs;

  // Per-period layout: left % and width % of the time axis.
  const periodLayout = useMemo(
    () =>
      allPeriods.map((period) => {
        if (axisMs <= 0) return { leftPct: 0, widthPct: 0 };
        let leftMs = period.start.getTime() - axisStartMs;
        if (leftMs < 0) leftMs += 24 * 60 * 60 * 1000;
        const leftPct = (leftMs / axisMs) * 100;
        const widthPct = (period.duration * 60 * 1000 / axisMs) * 100;
        return { leftPct, widthPct };
      }),
    [allPeriods, axisStartMs, axisMs],
  );

  // NOW position as % of the axis; refresh every minute.
  const [nowPct, setNowPct] = useState(0);

  useEffect(() => {
    const el = axisRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setAxisWidthPx(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      setNowMs(now);
      if (axisMs <= 0) {
        setNowPct(-1);
        return;
      }
      setNowPct(Math.min(100, Math.max(0, ((now - axisStartMs) / axisMs) * 100)));
    };
    tick();
    const interval = setInterval(tick, 60000);
    return () => clearInterval(interval);
  }, [axisStartMs, axisMs]);

  const handleSelect = useCallback((period: ChaughadiyaPeriod) => {
    setSelectedPeriod(period);
  }, []);

  // Compact summary: current Chaughadiya + next auspicious window.
  const upcomingAuspicious = useMemo(() => {
    const now = nowMs;
    return allPeriods
      .filter((p) => p.type === "Auspicious" && p.start.getTime() > now)
      .sort((a, b) => a.start.getTime() - b.start.getTime())
      .slice(0, 1);
  }, [allPeriods, nowMs]);

  // Grid line positions (one per tick) as pixel left values.
  const gridLines = useMemo(() => {
    const lines: number[] = [];
    const axisMsLocal = axisEndMs - axisStartMs;
    if (axisMsLocal <= 0 || axisWidthPx <= 0) return lines;
    const stepMs = 3 * 60 * 60 * 1000;
    for (let t = axisStartMs + stepMs; t < axisEndMs; t += stepMs) {
      lines.push(((t - axisStartMs) / axisMsLocal) * axisWidthPx);
    }
    return lines;
  }, [axisStartMs, axisEndMs, axisMs, axisWidthPx]);

  return (
    <section className={classes.timelineSection} aria-label="Chaughadiya timeline">
      <h2 className={classes.timelineSectionTitle}>
        {dayPeriods.length > 0 ? (
          <Sun size={14} className={classes.timelineSectionTitleSun} />
        ) : (
          <Moon size={14} className={classes.timelineSectionTitleSun} />
        )}
        Chaughadiya Timeline
      </h2>

      {/* Compact summary above the timeline */}
      {currentPeriod && (
        <div className={classes.timelineSummary}>
          <p className={classes.summaryTitle}>Current Chaughadiya</p>
          <div className={classes.summaryRow}>
            <span className={classes.summaryLabel}>Period</span>
            <span className={classes.summaryValue}>{currentPeriod.name}</span>
          </div>
          <div className={classes.summaryRow}>
            <span className={classes.summaryLabel}>Time</span>
            <span className={classes.summaryValue}>
              {formatLocalTime(currentPeriod.start.toISOString())} –
              {formatLocalTime(currentPeriod.end.toISOString())}
            </span>
          </div>
          <div className={classes.summaryRow}>
            <span className={classes.summaryLabel}>Status</span>
            <span className={classes.summaryBadge}>
              {currentPeriod.type === "Auspicious" ? "Most Auspicious" : currentPeriod.type}
            </span>
          </div>
          {upcomingAuspicious.length > 0 && (
            <div className={classes.summaryRow}>
              <span className={classes.summaryLabel}>Next auspicious</span>
              <span className={classes.summaryValue}>
                {formatLocalTime(upcomingAuspicious[0].start.toISOString())}
              </span>
            </div>
          )}
        </div>
      )}

      <div className={classes.timelineContainer} ref={axisRef}>
        {/* Time ruler header */}
        <TimelineHeader
          dayPeriods={dayPeriods}
          nightPeriods={nightPeriods}
          axisStartMs={axisStartMs}
          axisEndMs={axisEndMs}
          widthPx={axisWidthPx}
          formatLocalTime={formatLocalTime}
          nowPct={nowPct}
        />

        {/* Row grid lines (subtle vertical lines spanning header + rows) */}
        {gridLines.map((leftPx, i) => (
          <div
            key={`grid-${i}`}
            className={classes.gridLine}
            style={{ left: `${leftPx}px` }}
          />
        ))}

        {/* Rows container with separators */}
        <div className={classes.rowsContainer}>
          {allPeriods.map((period, i) => {
            const layout = periodLayout[i] ?? { leftPct: 0, widthPct: 0 };
            const isCurrentRow = Boolean(
              currentPeriod &&
                period.start.getTime() === currentPeriod.start.getTime() &&
                period.end.getTime() === currentPeriod.end.getTime(),
            );
            const isPastRow = period.end.getTime() <= nowMs;

            return (
              <TimelineRow
                key={`${period.isDay ? "d" : "n"}-${i}`}
                period={period}
                leftPct={layout.leftPct}
                widthPct={layout.widthPct}
                isCurrent={isCurrentRow}
                isPast={isPastRow}
                formatLocalTime={formatLocalTime}
                onSelect={handleSelect}
              />
            );
          })}
        </div>

        {/* Current-time indicator */}
        <CurrentTimeMarker
          axisStartMs={axisStartMs}
          axisEndMs={axisEndMs}
          widthPx={axisWidthPx}
          currentPeriod={currentPeriod}
          timeZone={timeZone}
        />
      </div>

      <TimelineLegend dayPeriods={dayPeriods} nightPeriods={nightPeriods} />

      {selectedPeriod && (
        <Box mt="md">
          <Text size="sm" c="var(--app-text-secondary)">
            Selected: <Text component="span" fw={600}>{selectedPeriod.name}</Text> —
            {formatLocalTime(selectedPeriod.start.toISOString())} to{" "}
            {formatLocalTime(selectedPeriod.end.toISOString())}
            ({selectedPeriod.duration} min)
          </Text>
        </Box>
      )}
    </section>
  );
}
