"use client";

import { Moon, Sun } from "@repo/design/lucide";
import { Box, Tooltip } from "@mantine/core";
import type { ChaughadiyaPeriod } from "../../types/chaughadiya";
import { formatTimeRange, getQualityMeta } from "../../utils/muhurat-helpers";
import { cn } from "@repo/design/cn";
import classes from "./chaughadiya-timeline.module.css";

interface TimelineRowProps {
  period: ChaughadiyaPeriod;
  /** Segment left edge as % of the time axis. */
  leftPct: number;
  /** Segment width as % of the time axis. */
  widthPct: number;
  isCurrent: boolean;
  isPast: boolean;
  formatLocalTime: (iso?: string | null) => string;
  onSelect: (period: ChaughadiyaPeriod) => void;
}

const handleKeyDown =
  (onSelect: (period: ChaughadiyaPeriod) => void, period: ChaughadiyaPeriod) =>
  (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(period);
    }
  };

export function TimelineRow({
  period,
  leftPct,
  widthPct,
  isCurrent,
  isPast,
  formatLocalTime,
  onSelect,
}: TimelineRowProps) {
  const quality = getQualityMeta(period.type);
  const QualityIconComponent = quality.icon;
  const color = quality.barColor;
  const isDay = period.isDay;

  const tooltipContent = (
    <Box p="sm" style={{ minWidth: 240, color: "var(--app-text)" }}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 6,
          marginBottom: 4,
        }}
      >
        <span style={{ fontSize: "0.875rem", fontWeight: 700, color: color }}>
          {period.name}
        </span>
        {period.vela && (
          <span
            style={{
              fontSize: "0.6875rem",
              fontWeight: 600,
              color: "var(--app-text-muted)",
              backgroundColor: "var(--app-surface-tertiary)",
              padding: "1px 6px",
              borderRadius: 9999,
            }}
          >
            Vela: {period.vela}
          </span>
        )}
      </div>
      <div style={{ marginBottom: 6 }}>
        <span
          style={{
            display: "block",
            fontSize: "0.75rem",
            fontWeight: 500,
            color: "var(--app-text-secondary)",
            marginBottom: 2,
          }}
        >
          {period.isDay ? "Daytime" : "Nighttime"}
        </span>
        <span
          style={{
            fontSize: "0.875rem",
            fontWeight: 700,
            color: "var(--app-text)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatTimeRange(
            period.start.toISOString(),
            period.end.toISOString(),
            formatLocalTime,
          )}
        </span>
      </div>
      <div style={{ fontSize: "0.75rem", color: "var(--app-text-muted)" }}>
        {period.duration} min{isCurrent ? " (current)" : ""}
      </div>
    </Box>
  );

  return (
    <Tooltip withArrow withinPortal openDelay={300} closeDelay={300} position="top" label={tooltipContent}>
      <div
        className={cn(classes.timelineRow, isCurrent && classes.current, isPast && classes.past)}
        onClick={() => onSelect(period)}
        onKeyDown={handleKeyDown(onSelect, period)}
        role="button"
        tabIndex={0}
        aria-label={
          `${period.name}, ${period.type.toLowerCase()}, ` +
          `${formatLocalTime(period.start.toISOString())} to ${formatLocalTime(
            period.end.toISOString(),
          )}, ${period.duration} minutes`
        }
        aria-pressed={isCurrent}
      >
        {/* Left region: icon + name */}
        <div className={classes.rowLeft}>
          <span className={classes.rowIcon}>
            {isDay ? <Sun size={12} /> : <Moon size={12} />}
          </span>
          <span className={classes.rowName}>{period.name}</span>
        </div>

        {/* Center region: bar */}
        <div className={classes.rowCenter}>
          <div className={classes.rowSegment} style={{ left: `${leftPct}%`, width: `${widthPct}%` }}>
            <div
              className={classes.segmentFill}
              style={{ backgroundColor: color }}
            >
              {widthPct > 5 ? (
                <span className={classes.segmentIcon}>
                  <QualityIconComponent size={10} strokeWidth={2} />
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right region: start–end time */}
        <span className={classes.rowTime}>
          <strong>{formatLocalTime(period.start.toISOString())}</strong>{" "}
          <span style={{ color: "var(--app-text-muted)" }}>
            – {formatLocalTime(period.end.toISOString())}
          </span>
        </span>
      </div>
    </Tooltip>
  );
}
