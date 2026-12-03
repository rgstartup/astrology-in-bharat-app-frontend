"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormatter } from "next-intl";
import { Card, VisuallyHidden } from "@mantine/core";
import { BarChart } from "@repo/design/mantine";
import { Clock, Moon, Sun } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import type {
  ChaughadiyaPeriod,
  ChaughadiyaTiming,
  PeriodStatus,
} from "../../types/chaughadiya";
import {
  createTimeFormatter,
  formatTimeRange,
  getQualityMeta,
  groupPeriodsByDayNight,
  parseChaughadiyaTiming,
} from "../../utils/muhurat-helpers";
import {
  formatDurationHm,
  getNowOffsetMinutes,
  getOffsetMinutes,
  getPeriodStatus,
  normalizeAxisBounds,
} from "../../utils/time-utils";
import { TimelineLegend } from "./TimelineLegend";
import classes from "./chaughadiya-timeline.module.css";

interface ChaughadiyaTimelineProps {
  timings: ChaughadiyaTiming[];
  locationLabel: string;
  timeZone: string;
}

interface GanttRowDatum {
  rowKey: string;
  name: string;
  offset: number;
  auspicious: number;
  good: number;
  inauspicious: number;
  period: ChaughadiyaPeriod;
  status: PeriodStatus;
  timeRange: string;
}

function GanttTooltip({
  payload,
}: {
  payload?: ReadonlyArray<{ payload?: GanttRowDatum }>;
}) {
  const datum = payload?.[0]?.payload;
  if (!datum) return null;

  const quality = getQualityMeta(datum.period.type);

  return (
    <div className={classes.tooltipCard}>
      <div className={classes.tooltipHeader}>
        <span className={classes.tooltipTitle}>{datum.period.name}</span>
        <span className={classes.tooltipQuality} style={{ color: quality.color }}>
          {quality.label}
        </span>
      </div>
      <div className={classes.tooltipTime}>{datum.timeRange}</div>
      <div className={classes.tooltipMeta}>
        {datum.period.isDay ? "Daytime" : "Nighttime"} ({formatDurationHm(datum.period.duration)})
      </div>
    </div>
  );
}

export function ChaughadiyaTimeline({
  timings,
  locationLabel,
  timeZone,
}: ChaughadiyaTimelineProps) {
  const format = useFormatter();
  const formatLocalTime = useMemo(
    () => createTimeFormatter(format, timeZone),
    [format, timeZone],
  );
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNowMs(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  const { day: dayPeriods, night: nightPeriods } = useMemo(() => {
    const parsed = timings.map(parseChaughadiyaTiming);
    return groupPeriodsByDayNight(parsed);
  }, [timings]);

  const { axisStartMs, axisEndMs, totalMinutes } = useMemo(
    () => normalizeAxisBounds(dayPeriods, [...dayPeriods, ...nightPeriods], nowMs),
    [dayPeriods, nightPeriods, nowMs],
  );

  const allPeriods = useMemo(() => {
    return [...dayPeriods, ...nightPeriods].sort(
      (a, b) => getOffsetMinutes(a, axisStartMs) - getOffsetMinutes(b, axisStartMs),
    );
  }, [dayPeriods, nightPeriods, axisStartMs]);

  const nowOffsetMin = useMemo(
    () => getNowOffsetMinutes(nowMs, axisStartMs, axisEndMs),
    [nowMs, axisStartMs, axisEndMs],
  );

  const ganttRows: GanttRowDatum[] = useMemo(() => {
    return allPeriods.map((period, idx) => {
      const quality = getQualityMeta(period.type);
      const offset = getOffsetMinutes(period, axisStartMs);
      const dur = Math.max(1, period.duration);

      return {
        rowKey: `${idx}-${period.name}`,
        name: period.name,
        offset,
        auspicious: quality.category === "auspicious" ? dur : 0,
        good: quality.category === "good" ? dur : 0,
        inauspicious: quality.category === "inauspicious" ? dur : 0,
        period,
        status: getPeriodStatus(period, nowMs, axisStartMs),
        timeRange: formatTimeRange(
          period.start.toISOString(),
          period.end.toISOString(),
          formatLocalTime,
        ),
      };
    });
  }, [allPeriods, axisStartMs, nowMs, formatLocalTime]);

  const xTicks = useMemo(() => {
    const ticks: number[] = [0];
    const step = 180; // 3-hour ticks
    for (let m = step; m < totalMinutes; m += step) {
      ticks.push(m);
    }
    ticks.push(totalMinutes);
    return ticks;
  }, [totalMinutes]);

  const formatAxisTick = (minutes: number) => {
    const iso = new Date(axisStartMs + minutes * 60000).toISOString();
    return formatLocalTime(iso);
  };

  if (ganttRows.length === 0) return null;

  const chartHeight = Math.max(360, ganttRows.length * 32 + 52);

  return (
    <section
      className={classes.timelineSection}
      aria-label="Today at a Glance"
    >
      <div className={classes.sectionHeader}>
        <h2 className={classes.timelineSectionTitle}>
          <Clock size={18} className={classes.timelineSectionIcon} />
          Today at a Glance
        </h2>
        <span className={classes.timelineSubtleMeta}>{locationLabel}</span>
      </div>

      <Card
        withBorder
        radius="md"
        shadow="sm"
        padding="lg"
        className={classes.chartCard}
      >
        <div className={classes.chartScrollWrap}>
          <div className={classes.ganttGrid}>
            {/* Left column: icon + period name */}
            <div className={classes.labelColumn} aria-hidden="true">
              {ganttRows.map((row) => (
                <div
                  key={row.rowKey}
                  className={cx(
                    classes.rowMetaCell,
                    row.status === "past" && classes.rowPast,
                    row.status === "current" && classes.rowCurrent,
                  )}
                >
                  <span className={classes.rowIcon}>
                    {row.period.isDay ? <Sun size={12} /> : <Moon size={12} />}
                  </span>
                  <span className={classes.rowName}>{row.name}</span>
                </div>
              ))}
            </div>

            {/* Center column: @mantine/charts horizontal stacked BarChart */}
            <div className={classes.chartColumn}>
              <BarChart
                h={chartHeight}
                data={ganttRows}
                dataKey="rowKey"
                orientation="vertical"
                type="stacked"
                withYAxis={false}
                gridAxis="y"
                gridProps={{ vertical: true, horizontal: false }}
                tickLine="x"
                xAxisProps={{
                  type: "number",
                  domain: [0, totalMinutes],
                  ticks: xTicks,
                  tickFormatter: formatAxisTick,
                }}
                series={[
                  { name: "offset", label: "Offset", color: "transparent" },
                  {
                    name: "auspicious",
                    label: "Most Auspicious",
                    color: "var(--app-success, #26734d)",
                  },
                  {
                    name: "good",
                    label: "Good",
                    color: "var(--app-warning, #9a5b00)",
                  },
                  {
                    name: "inauspicious",
                    label: "Inauspicious",
                    color: "var(--app-error, #b42318)",
                  },
                ]}
                barProps={(s) =>
                  s.name === "offset"
                    ? { fill: "transparent", isAnimationActive: false }
                    : { radius: 4, barSize: 18, isAnimationActive: false }
                }
                referenceLines={
                  nowOffsetMin !== null
                    ? [
                        {
                          x: nowOffsetMin,
                          color: "var(--app-error, #b42318)",
                          label: "NOW",
                          strokeWidth: 2,
                        },
                      ]
                    : undefined
                }
                tooltipProps={{
                  content: ({ payload }) => <GanttTooltip payload={payload} />,
                }}
              />
            </div>

            {/* Right column: start – end time range */}
            <div className={classes.timeColumn} aria-hidden="true">
              {ganttRows.map((row) => (
                <div
                  key={row.rowKey}
                  className={cx(
                    classes.rowTimeCell,
                    row.status === "past" && classes.rowPast,
                    row.status === "current" && classes.rowCurrent,
                  )}
                >
                  {row.timeRange}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visually hidden accessible table for screen readers */}
        <VisuallyHidden>
          <table>
            <caption>Today at a Glance Chaughadiya schedule</caption>
            <thead>
              <tr>
                <th>Period</th>
                <th>Quality</th>
                <th>Time</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {ganttRows.map((row) => (
                <tr key={`sr-${row.rowKey}`}>
                  <td>{row.name}</td>
                  <td>{getQualityMeta(row.period.type).label}</td>
                  <td>{row.timeRange}</td>
                  <td>{formatDurationHm(row.period.duration)}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </VisuallyHidden>

        <TimelineLegend dayPeriods={dayPeriods} nightPeriods={nightPeriods} />
      </Card>
    </section>
  );
}
