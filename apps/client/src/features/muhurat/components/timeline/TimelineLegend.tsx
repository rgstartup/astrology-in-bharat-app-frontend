"use client";

import { useMemo } from "react";
import type { ChaughadiyaPeriod, ChaughadiyaType } from "../../types/chaughadiya";
import { getQualityMeta } from "../../utils/muhurat-helpers";
import classes from "./chaughadiya-timeline.module.css";

interface TimelineLegendProps {
  dayPeriods?: ChaughadiyaPeriod[];
  nightPeriods?: ChaughadiyaPeriod[];
}

const LEGEND_TYPES: ChaughadiyaType[] = ["Auspicious", "Good", "Inauspicious"];

export function TimelineLegend({
  dayPeriods = [],
  nightPeriods = [],
}: TimelineLegendProps) {
  const counts = useMemo(() => {
    const all = [...dayPeriods, ...nightPeriods];
    return {
      Auspicious: all.filter(
        (p) => p.type === "Auspicious" || p.type === "Most Auspicious",
      ).length,
      Good: all.filter((p) => p.type === "Good").length,
      Inauspicious: all.filter((p) => p.type === "Inauspicious").length,
    };
  }, [dayPeriods, nightPeriods]);

  return (
    <div className={classes.legend} aria-label="Chaughadiya quality legend">
      {LEGEND_TYPES.map((type) => {
        const meta = getQualityMeta(type);
        const count =
          type === "Auspicious"
            ? counts.Auspicious
            : type === "Good"
              ? counts.Good
              : counts.Inauspicious;

        return (
          <div key={type} className={classes.legendItem}>
            <span
              className={classes.legendSwatch}
              style={{ backgroundColor: meta.barColor }}
              aria-hidden="true"
            />
            <span>
              {meta.shortLabel} ({count})
            </span>
          </div>
        );
      })}
    </div>
  );
}
