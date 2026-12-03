"use client";

import React, { useMemo } from "react";
import { Moon, Sun } from "@repo/design/lucide";
import type { ChaughadiyaPeriod } from "../../types/chaughadiya";
import type { TimeFormatter } from "../../utils/muhurat-helpers";
import classes from "./chaughadiya-timeline.module.css";

interface TimelineHeaderProps {
  dayPeriods: ChaughadiyaPeriod[];
  nightPeriods: ChaughadiyaPeriod[];
  axisStartMs: number;
  axisEndMs: number;
  widthPx: number;
  formatLocalTime: TimeFormatter;
  nowPct: number;
}

interface Tick {
  x: number;
  label: string;
  isSunrise: boolean;
  isSunset: boolean;
  priority: number;
}

const LABEL_HALF_W = 44;
const LABEL_HALF_W_SUNRISE_SUNSET = 56;

function estimateLabelWidth(label: string): number {
  return label.length * 4.5 + 8;
}

function clampLabel(leftPx: number, halfW: number, widthPx: number): number {
  return Math.max(halfW, Math.min(widthPx - halfW, leftPx));
}

export function TimelineHeader({
  dayPeriods,
  nightPeriods,
  axisStartMs,
  axisEndMs,
  widthPx,
  formatLocalTime,
  nowPct,
}: TimelineHeaderProps) {
  const axisMs = axisEndMs - axisStartMs;
  const sunrise = dayPeriods[0]?.start;
  const sunset = dayPeriods[dayPeriods.length - 1]?.end;

  const ticks: Tick[] = useMemo(() => {
    const result: Tick[] = [];

    if (sunrise && axisMs > 0) {
      result.push({
        x: ((sunrise.getTime() - axisStartMs) / axisMs) * 100,
        label: formatLocalTime(sunrise.toISOString()),
        isSunrise: true,
        isSunset: false,
        priority: 3,
      });
    }

    const stepMs = 3 * 60 * 60 * 1000;
    if (axisMs > 0) {
      for (let t = axisStartMs + stepMs; t < axisEndMs; t += stepMs) {
        result.push({
          x: ((t - axisStartMs) / axisMs) * 100,
          label: formatLocalTime(new Date(t).toISOString()),
          isSunrise: false,
          isSunset: false,
          priority: 1,
        });
      }
    }

    if (sunset && axisMs > 0) {
      result.push({
        x: ((sunset.getTime() - axisStartMs) / axisMs) * 100,
        label: formatLocalTime(sunset.toISOString()),
        isSunrise: false,
        isSunset: true,
        priority: 3,
      });
    }

    return result.sort((a, b) => a.x - b.x);
  }, [dayPeriods, nightPeriods, axisStartMs, axisEndMs, axisMs, formatLocalTime, sunrise, sunset]);

  if (widthPx <= 0 || axisMs <= 0) return null;

  // Intelligent collision handling: hide secondary labels when they collide.
  const visible: boolean[] = new Array(ticks.length).fill(true);

  for (let i = 0; i < ticks.length; i++) {
    const tickI = ticks[i];
    if (!visible[i] || !tickI) continue;
    const halfW = tickI.isSunrise || tickI.isSunset ? LABEL_HALF_W_SUNRISE_SUNSET : LABEL_HALF_W;
    const centerPx = clampLabel((tickI.x / 100) * widthPx, halfW, widthPx);
    const labelW = estimateLabelWidth(tickI.label);
    const leftEdge = centerPx - labelW / 2;
    const rightEdge = centerPx + labelW / 2;

    for (let j = i + 1; j < ticks.length; j++) {
      const tickJ = ticks[j];
      if (!visible[j] || !tickJ) continue;
      const halfWj = tickJ.isSunrise || tickJ.isSunset ? LABEL_HALF_W_SUNRISE_SUNSET : LABEL_HALF_W;
      const centerPxj = clampLabel((tickJ.x / 100) * widthPx, halfWj, widthPx);
      const labelWj = estimateLabelWidth(tickJ.label);
      const leftEdgej = centerPxj - labelWj / 2;
      const rightEdgej = centerPxj + labelWj / 2;

      if (leftEdge < rightEdgej && rightEdge > leftEdgej) {
        if (tickI.priority >= tickJ.priority) {
          visible[j] = false;
        } else {
          visible[i] = false;
          break;
        }
      }
    }
  }

  return (
    <div className={classes.timeRuler}>
      <div className={classes.axisLine} />

      {ticks.map((tick, i) => {
        if (!visible[i]) return null;
        const halfW = tick.isSunrise || tick.isSunset ? LABEL_HALF_W_SUNRISE_SUNSET : LABEL_HALF_W;
        const centerPx = clampLabel((tick.x / 100) * widthPx, halfW, widthPx);
        const tickLeft = centerPx - 0.5;

        return (
          <React.Fragment key={i}>
            <div className={classes.tick} style={{ left: `${tickLeft}px` }} />
            <div className={classes.tickLabel}
              style={{ left: `${centerPx - estimateLabelWidth(tick.label) / 2}px` }}
            >
              {tick.label}
            </div>
            {(tick.isSunrise || tick.isSunset) && (
              <span
                key={`marker-${i}`}
                className={classes.markerIcon}
                style={{ left: `${centerPx}px` }}
              >
                {tick.isSunrise ? <Sun size={10} /> : <Moon size={10} />}
              </span>
            )}
          </React.Fragment>
        );
      })}

      {nowPct >= 0 && nowPct <= 100 && (
        <div
          className={classes.nowPill}
          style={{
            left: `${clampLabel((nowPct / 100) * widthPx, LABEL_HALF_W, widthPx)}px`,
          }}
        >
          NOW
        </div>
      )}
    </div>
  );
}
