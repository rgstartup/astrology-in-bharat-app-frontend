"use client";

import { useMemo } from "react";
import type { ChaughadiyaPeriod } from "../../types/chaughadiya";
import classes from "./chaughadiya-timeline.module.css";

interface TimelineLegendProps {
  dayPeriods: ChaughadiyaPeriod[];
  nightPeriods: ChaughadiyaPeriod[];
}

export function TimelineLegend({
  dayPeriods,
  nightPeriods,
}: TimelineLegendProps) {
  const counts = useMemo(
    () => {
      const all = [...dayPeriods, ...nightPeriods];
      return {
        Auspicious: all.filter((p) => p.type === "Auspicious").length,
        Good: all.filter((p) => p.type === "Good").length,
        Inauspicious: all.filter((p) => p.type === "Inauspicious").length,
      };
    },
    [dayPeriods, nightPeriods],
  );

  return (
    <div className={classes.timelineLegend}>
      <div className={classes.legendItem}>
        <span className={cn(classes.legendDot, classes.auspicious)} />
        <span>
          Auspicious <span className={classes.legendCount}>({counts.Auspicious})</span>
        </span>
      </div>
      <div className={classes.legendItem}>
        <span className={cn(classes.legendDot, classes.good)} />
        <span>
          Good <span className={classes.legendCount}>({counts.Good})</span>
        </span>
      </div>
      <div className={classes.legendItem}>
        <span className={cn(classes.legendDot, classes.inauspicious)} />
        <span>
          Inauspicious <span className={classes.legendCount}>({counts.Inauspicious})</span>
        </span>
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(" ");
}
