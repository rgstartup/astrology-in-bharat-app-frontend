import type { ChaughadiyaPeriod, PeriodStatus } from "../types/chaughadiya";

const DAY_MS = 24 * 60 * 60 * 1000;

export interface AxisBounds {
  axisStartMs: number;
  axisEndMs: number;
  totalMinutes: number;
}

/**
 * Computes sunrise-to-next-sunrise axis bounds in epoch milliseconds.
 * Periods that end earlier in clock time than axisStartMs are shifted +24h.
 */
export function normalizeAxisBounds(
  dayPeriods: ChaughadiyaPeriod[],
  allPeriods: ChaughadiyaPeriod[],
  fallbackNowMs = Date.now(),
): AxisBounds {
  const ordered =
    allPeriods.length > 0
      ? allPeriods
      : dayPeriods;

  if (ordered.length === 0) {
    return {
      axisStartMs: fallbackNowMs,
      axisEndMs: fallbackNowMs + DAY_MS,
      totalMinutes: 24 * 60,
    };
  }

  const axisStartMs =
    dayPeriods.length > 0
      ? Math.min(...dayPeriods.map((p) => p.start.getTime()))
      : Math.min(...ordered.map((p) => p.start.getTime()));

  const axisEndMs = Math.max(
    ...ordered.map((p) => {
      const s = p.start.getTime();
      const e = p.end.getTime();
      const adjStart = s < axisStartMs ? s + DAY_MS : s;
      return e <= adjStart ? e + DAY_MS : e;
    }),
  );

  const totalMinutes = Math.max(1, Math.round((axisEndMs - axisStartMs) / 60000));
  return { axisStartMs, axisEndMs, totalMinutes };
}

/**
 * Returns a period's start offset in minutes from axisStartMs,
 * handling periods that start after midnight.
 */
export function getOffsetMinutes(
  period: Pick<ChaughadiyaPeriod, "start">,
  axisStartMs: number,
): number {
  let diffMs = period.start.getTime() - axisStartMs;
  if (diffMs < 0) diffMs += DAY_MS;
  return Math.max(0, Math.round(diffMs / 60000));
}

/**
 * Returns the NOW marker offset in minutes from axisStartMs,
 * or null if nowMs is outside the [axisStartMs, axisEndMs] window.
 */
export function getNowOffsetMinutes(
  nowMs: number,
  axisStartMs: number,
  axisEndMs: number,
): number | null {
  if (axisEndMs <= axisStartMs) return null;
  let relMs = nowMs - axisStartMs;
  // Handle post-midnight clock times when the axis started yesterday's sunrise
  if (relMs < 0 && nowMs + DAY_MS <= axisEndMs) {
    relMs += DAY_MS;
  }
  if (relMs < 0 || axisStartMs + relMs > axisEndMs) {
    return null;
  }
  return Math.round(relMs / 60000);
}

/**
 * Determines whether a period is past, current, or upcoming at nowMs.
 * Normalizes post-midnight periods against axisStartMs when provided.
 */
export function getPeriodStatus(
  period: Pick<ChaughadiyaPeriod, "start" | "end">,
  nowMs: number,
  axisStartMs?: number,
): PeriodStatus {
  let startMs = period.start.getTime();
  let endMs = period.end.getTime();
  let effectiveNowMs = nowMs;

  if (axisStartMs !== undefined) {
    if (startMs < axisStartMs) startMs += DAY_MS;
    if (endMs <= startMs) endMs += DAY_MS;
    if (effectiveNowMs < axisStartMs && effectiveNowMs + DAY_MS <= endMs + DAY_MS) {
      // Only shift nowMs if it falls in the post-midnight tail of this axis
      if (effectiveNowMs + DAY_MS >= axisStartMs && startMs >= axisStartMs) {
        const shiftedNow = effectiveNowMs + DAY_MS;
        if (shiftedNow <= axisStartMs + DAY_MS) {
          effectiveNowMs = shiftedNow;
        }
      }
    }
  } else if (endMs <= startMs) {
    endMs += DAY_MS;
  }

  if (effectiveNowMs >= startMs && effectiveNowMs < endMs) {
    return "current";
  }
  if (effectiveNowMs >= endMs) {
    return "past";
  }
  return "upcoming";
}

/**
 * Formats a duration in minutes as "1h 17m" (or "45m" when under 1 hour).
 */
export function formatDurationHm(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/**
 * Returns the average duration in minutes of a list of periods.
 */
export function getAveragePeriodDurationMin(
  periods: Array<Pick<ChaughadiyaPeriod, "duration">>,
): number {
  if (periods.length === 0) return 0;
  const total = periods.reduce((sum, p) => sum + p.duration, 0);
  return Math.round(total / periods.length);
}
