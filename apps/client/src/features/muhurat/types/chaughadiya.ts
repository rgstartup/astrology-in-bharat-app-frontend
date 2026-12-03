export interface ChaughadiyaTiming {
  id: number;
  name: string;
  type: "Auspicious" | "Most Auspicious" | "Good" | "Inauspicious";
  vela: string | null;
  is_day: boolean;
  start: string;
  end: string;
}

export interface ChaughadiyaResponse {
  status: string;
  data: {
    muhurat: ChaughadiyaTiming[];
  };
}

export type ChaughadiyaType = "Auspicious" | "Most Auspicious" | "Good" | "Inauspicious";

export interface ChaughadiyaPeriod {
  id: number;
  name: string;
  type: ChaughadiyaType;
  vela: string | null;
  isDay: boolean;
  start: Date;
  end: Date;
  duration: number; // in minutes
}

export interface ChaughadiyaGuideItem {
  name: string;
  sanskritName: string;
  type: ChaughadiyaType;
  description: string;
  significance: string;
}

/** A laid-out segment of the horizontal Chaughadiya timeline bar. */
export interface TimelineSegment {
  period: ChaughadiyaPeriod;
  startPx: number;   // pixel offset from bar start
  widthPx: number;   // pixel width, proportional to duration
  index: number;     // position in the full day sequence (0-13)
  isDay: boolean;
}

export type QualityCategory = "auspicious" | "good" | "inauspicious";

export type PeriodStatus = "past" | "current" | "upcoming";

export interface QualityMeta {
  category: QualityCategory;
  label: string;
  shortLabel: string;
  ariaLabel: string;
  color: string;
  bg: string;
  border: string;
  barColor: string;
  mantineColor: string;
}