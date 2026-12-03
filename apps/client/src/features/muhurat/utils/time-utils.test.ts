import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatDurationHm,
  getAveragePeriodDurationMin,
  getNowOffsetMinutes,
  getOffsetMinutes,
  getPeriodStatus,
  normalizeAxisBounds,
// @ts-expect-error Node 24 native test runner requires explicit .ts extension
} from "./time-utils.ts";
import type { ChaughadiyaPeriod } from "../types/chaughadiya.ts";

function makePeriod(
  name: string,
  startIso: string,
  endIso: string,
  isDay: boolean,
): ChaughadiyaPeriod {
  const start = new Date(startIso);
  const end = new Date(endIso);
  return {
    id: 1,
    name,
    type: "Auspicious",
    vela: null,
    isDay,
    start,
    end,
    duration: Math.round((end.getTime() - start.getTime()) / 60000),
  };
}

describe("time-utils", () => {
  const sunrise = "2026-12-03T05:34:00+05:30";
  const sunset = "2026-12-03T17:34:00+05:30";
  const midnightPre = "2026-12-03T23:45:00+05:30";
  const midnightPost = "2026-12-04T01:28:00+05:30";
  const nextSunrise = "2026-12-04T05:34:00+05:30";

  const dayP = makePeriod("Amrut", sunrise, "2026-12-03T07:04:00+05:30", true);
  const nightPre = makePeriod("Shubh", sunset, midnightPre, false);
  const nightCross = makePeriod("Labh", midnightPre, midnightPost, false);
  const nightLast = makePeriod("Char", midnightPost, nextSunrise, false);
  const all = [dayP, nightPre, nightCross, nightLast];

  it("normalizes sunrise-to-next-sunrise axis bounds", () => {
    const bounds = normalizeAxisBounds([dayP], all);
    assert.equal(bounds.axisStartMs, new Date(sunrise).getTime());
    assert.equal(bounds.axisEndMs, new Date(nextSunrise).getTime());
    assert.equal(bounds.totalMinutes, 24 * 60);
  });

  it("computes positive offsets for daytime and post-midnight periods", () => {
    const { axisStartMs } = normalizeAxisBounds([dayP], all);
    assert.equal(getOffsetMinutes(dayP, axisStartMs), 0);
    assert.equal(getOffsetMinutes(nightCross, axisStartMs), 18 * 60 + 11);
    assert.equal(getOffsetMinutes(nightLast, axisStartMs), 19 * 60 + 54);
  });

  it("detects past, current, and upcoming during daytime", () => {
    const { axisStartMs } = normalizeAxisBounds([dayP], all);
    const midday = new Date("2026-12-03T18:00:00+05:30").getTime();
    assert.equal(getPeriodStatus(dayP, midday, axisStartMs), "past");
    assert.equal(getPeriodStatus(nightPre, midday, axisStartMs), "current");
    assert.equal(getPeriodStatus(nightCross, midday, axisStartMs), "upcoming");
  });

  it("detects past, current, and upcoming after midnight", () => {
    const { axisStartMs } = normalizeAxisBounds([dayP], all);
    const afterMidnight = new Date("2026-12-04T00:30:00+05:30").getTime();
    assert.equal(getPeriodStatus(dayP, afterMidnight, axisStartMs), "past");
    assert.equal(getPeriodStatus(nightPre, afterMidnight, axisStartMs), "past");
    assert.equal(getPeriodStatus(nightCross, afterMidnight, axisStartMs), "current");
    assert.equal(getPeriodStatus(nightLast, afterMidnight, axisStartMs), "upcoming");
  });

  it("computes NOW offset inside and outside axis", () => {
    const { axisStartMs, axisEndMs } = normalizeAxisBounds([dayP], all);
    const atTenAm = new Date("2026-12-03T10:34:00+05:30").getTime();
    const afterNextSunrise = new Date("2026-12-04T06:00:00+05:30").getTime();
    assert.equal(getNowOffsetMinutes(atTenAm, axisStartMs, axisEndMs), 300);
    assert.equal(getNowOffsetMinutes(afterNextSunrise, axisStartMs, axisEndMs), null);
  });

  it("formats durations as h m", () => {
    assert.equal(formatDurationHm(77), "1h 17m");
    assert.equal(formatDurationHm(103), "1h 43m");
    assert.equal(formatDurationHm(45), "45m");
    assert.equal(formatDurationHm(120), "2h");
  });

  it("computes average period duration", () => {
    assert.equal(getAveragePeriodDurationMin([{ duration: 75 }, { duration: 79 }]), 77);
    assert.equal(getAveragePeriodDurationMin([]), 0);
  });
});
