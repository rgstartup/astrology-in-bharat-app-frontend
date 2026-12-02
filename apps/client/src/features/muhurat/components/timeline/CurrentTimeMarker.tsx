"use client";

import { useEffect, useState } from "react";
import type { ChaughadiyaPeriod } from "../../types/chaughadiya";
import classes from "./chaughadiya-timeline.module.css";

interface CurrentTimeMarkerProps {
  axisStartMs: number;
  axisEndMs: number;
  widthPx: number;
  currentPeriod: ChaughadiyaPeriod | null;
  timeZone: string;
}

function clamp(pct: number): number {
  return Math.min(100, Math.max(0, pct));
}

function clampLabel(leftPx: number, halfW: number, widthPx: number): number {
  return Math.max(halfW, Math.min(widthPx - halfW, leftPx));
}

export function CurrentTimeMarker({
  axisStartMs,
  axisEndMs,
  widthPx,
  currentPeriod,
  timeZone,
}: CurrentTimeMarkerProps) {
  const [nowPct, setNowPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      if (!currentPeriod || widthPx <= 0) {
        setNowPct(-1);
        return;
      }
      const axisMs = axisEndMs - axisStartMs;
      if (axisMs <= 0) {
        setNowPct(-1);
        return;
      }
      setNowPct(clamp(((now - axisStartMs) / axisMs) * 100));
    };

    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [axisStartMs, axisEndMs, widthPx, currentPeriod]);

  if (nowPct < 0 || !currentPeriod) return null;

  const leftPx = (nowPct / 100) * widthPx;
  const label = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone,
  });

  const LABEL_HALF_W = 44;
  const clampedLeft = clampLabel(leftPx, LABEL_HALF_W, widthPx);

  return (
    <>
      <div className={classes.nowLine} style={{ left: `${leftPx}px` }} />
      <div className={classes.nowBadge} style={{ left: `${clampedLeft}px` }}>
        {label} · NOW
      </div>
    </>
  );
}
