import type {
  ChaughadiyaTiming,
  ChaughadiyaPeriod,
  ChaughadiyaType,
  QualityMeta,
} from "../types/chaughadiya";
import { useFormatter } from "next-intl";
import { CheckCircle2, Star, XCircle, type LucideIcon } from "@repo/design/lucide";

export interface QualityIconConfig extends QualityMeta {
  icon: LucideIcon;
}

/**
 * Single source of truth for Chaughadiya quality icon, colors, label, and aria-label.
 */
export function getQualityMeta(type: ChaughadiyaType): QualityIconConfig {
  switch (type) {
    case "Auspicious":
    case "Most Auspicious":
      return {
        category: "auspicious",
        label: "Most Auspicious",
        shortLabel: "Auspicious",
        ariaLabel: "Most auspicious period",
        color: "var(--app-success, #26734d)",
        bg: "var(--app-success-bg, rgba(38, 115, 77, 0.12))",
        border: "var(--app-success-border, rgba(38, 115, 77, 0.3))",
        barColor: "var(--app-success, #26734d)",
        mantineColor: "teal",
        icon: Star,
      };
    case "Good":
      return {
        category: "good",
        label: "Good",
        shortLabel: "Good",
        ariaLabel: "Good period",
        color: "var(--app-warning, #9a5b00)",
        bg: "var(--app-warning-bg, rgba(154, 91, 0, 0.12))",
        border: "var(--app-warning-border, rgba(154, 91, 0, 0.3))",
        barColor: "var(--app-warning, #9a5b00)",
        mantineColor: "yellow",
        icon: CheckCircle2,
      };
    case "Inauspicious":
    default:
      return {
        category: "inauspicious",
        label: "Inauspicious",
        shortLabel: "Inauspicious",
        ariaLabel: "Inauspicious period",
        color: "var(--app-error, #b42318)",
        bg: "var(--app-error-bg, rgba(180, 35, 24, 0.1))",
        border: "var(--app-error-border, rgba(180, 35, 24, 0.25))",
        barColor: "var(--app-error, #b42318)",
        mantineColor: "red",
        icon: XCircle,
      };
  }
}

export type TimeFormatter = (iso?: string | null) => string;

/**
 * Vedic icon name (@yantrakit/vedic-icons) for each Chaughadiya period,
 * mapped to its ruling graha / traditional symbol.
 */
export const CHAUGHADIYA_VEDIC_ICONS: Record<string, string> = {
  Amrut: "kalash",      // pot of nectar (Moon / Chandra)
  Labh: "lakshmi",      // goddess of gain (Mercury / Budha)
  Shubh: "swastika",    // sacred auspicious symbol (Jupiter / Brihaspati)
  Char: "peacock",      // Venus vehicle / movement (Venus / Shukra)
  Rog: "trishul",       // fierce weapon (Mars / Mangala)
  Kaal: "shani",        // time / Saturn (Saturn / Shani)
  Udveg: "surya",       // sun deity / anxiety (Sun / Surya)
};

/**
 * Converts degrees to radians.
 */
export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Polar → cartesian coordinate on a circle.
 */
export function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
): { x: number; y: number } {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

/**
 * SVG arc path string for a pie slice from center.
 */
export function describeArc(
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number,
): string {
  const start = polarToCartesian(x, y, radius, startAngle);
  const end = polarToCartesian(x, y, radius, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  // Sweep clockwise (flag=1) so slices progress from 12 o'clock around the wheel.
  const sweepFlag = "1";
  const d = [
    "M", start.x, start.y,
    "A", radius, radius, 0, largeArcFlag, sweepFlag, end.x, end.y,
    "L", x, y,
  ].join(" ");
  return d;
}

/**
 * Formats an ISO 8601 timestamp using next-intl formatter with the given timezone.
 */
export function createTimeFormatter(format: ReturnType<typeof useFormatter>, timeZone: string): TimeFormatter {
  return (iso?: string | null): string => {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return format.dateTime(date, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone,
    });
  };
}

/**
 * Formats a start/end ISO time range as "06:59 AM – 07:41 AM".
 */
export function formatTimeRange(
  start?: string | null,
  end?: string | null,
  formatTime: TimeFormatter = (iso) => {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
  },
): string {
  if (!start || !end) return "Unavailable";
  const startFormatted = formatTime(start);
  const endFormatted = formatTime(end);
  if (startFormatted === "—" || endFormatted === "—") return "Unavailable";
  return `${startFormatted} – ${endFormatted}`;
}

/**
 * Calculates duration in minutes between two ISO timestamps.
 */
export function calculateDuration(start: string, end: string): number {
  const startTime = new Date(start).getTime();
  const endTime = new Date(end).getTime();
  if (Number.isNaN(startTime) || Number.isNaN(endTime)) return 0;
  let duration = Math.round((endTime - startTime) / (1000 * 60));
  // A period that ends "earlier" on the same date string spans past midnight
  // (e.g. 22:21 → 00:04 next day). Add a day to get the true duration.
  if (duration < 0) duration += 24 * 60;
  return duration;
}

/**
 * Maps Prokerala API type strings to frontend ChaughadiyaType enum.
 * API returns: "Most Auspicious", "Good", "Inauspicious"
 * Frontend expects: "Auspicious", "Good", "Inauspicious"
 */
function mapApiTypeToFrontend(apiType: string): ChaughadiyaType {
  const normalized = apiType.toLowerCase();
  switch (normalized) {
    case "most auspicious":
    case "auspicious":
      return "Auspicious";
    case "good":
      return "Good";
    case "inauspicious":
      return "Inauspicious";
    default:
      return "Inauspicious"; // Safe fallback
  }
}

/**
 * Converts API ChaughadiyaTiming to internal ChaughadiyaPeriod with parsed dates and duration.
 */
export function parseChaughadiyaTiming(timing: ChaughadiyaTiming): ChaughadiyaPeriod {
  return {
    id: timing.id,
    name: timing.name,
    type: mapApiTypeToFrontend(timing.type),
    vela: timing.vela,
    isDay: timing.is_day,
    start: new Date(timing.start),
    end: new Date(timing.end),
    duration: calculateDuration(timing.start, timing.end),
  };
}

/**
 * Determines the currently active period based on current time.
 * Returns the current period, or the next upcoming period if none is active.
 */
export function getCurrentPeriod(
  periods: ChaughadiyaPeriod[],
  currentTime: Date = new Date(),
  referenceTime?: Date,
): ChaughadiyaPeriod | null {
  const ref = referenceTime ?? currentTime;
  const now = ref.getTime();

  // Find currently active period
  const active = periods.find((p) => p.start.getTime() <= now && p.end.getTime() > now);
  if (active) return active;

  // Find next upcoming period
  const upcoming = periods
    .filter((p) => p.start.getTime() > now)
    .sort((a, b) => a.start.getTime() - b.start.getTime())[0];

  return upcoming ?? null;
}

/**
 * Determines if a period is currently active.
 */
export function isPeriodActive(period: ChaughadiyaPeriod, currentTime: Date = new Date()): boolean {
  const now = currentTime.getTime();
  return period.start.getTime() <= now && period.end.getTime() > now;
}

/**
 * Determines if a period has already elapsed.
 */
export function isPeriodElapsed(period: ChaughadiyaPeriod, currentTime: Date = new Date()): boolean {
  return period.end.getTime() <= currentTime.getTime();
}

/**
 * Determines if a period is upcoming (not yet started).
 */
export function isPeriodUpcoming(period: ChaughadiyaPeriod, currentTime: Date = new Date()): boolean {
  return period.start.getTime() > currentTime.getTime();
}

/**
 * Groups periods by day/night.
 */
export function groupPeriodsByDayNight(periods: ChaughadiyaPeriod[]): {
  day: ChaughadiyaPeriod[];
  night: ChaughadiyaPeriod[];
} {
  const day = periods
    .filter((p) => p.isDay)
    .sort((a, b) => a.start.getTime() - b.start.getTime());
  const sunriseMs = day[0]?.start.getTime() ?? 0;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const normStart = (p: ChaughadiyaPeriod) => {
    const t = p.start.getTime();
    return sunriseMs > 0 && t < sunriseMs ? t + DAY_MS : t;
  };
  const night = periods
    .filter((p) => !p.isDay)
    .sort((a, b) => normStart(a) - normStart(b));
  return { day, night };
}

/**
 * Gets auspicious periods (Auspicious and Good types) that are upcoming or current.
 */
export function getUpcomingAuspiciousPeriods(
  periods: ChaughadiyaPeriod[],
  currentTime: Date = new Date(),
  referenceTime?: Date,
): ChaughadiyaPeriod[] {
  const ref = referenceTime ?? currentTime;
  const now = ref.getTime();
  return periods
    .filter((p) => (p.type === "Auspicious" || p.type === "Good") && p.end.getTime() > now)
    .sort((a, b) => {
      // Sort by type priority (Auspicious first), then by start time
      const typePriority = { Auspicious: 0, "Most Auspicious": 0, Good: 1, Inauspicious: 2 };
      const typeDiff = typePriority[a.type] - typePriority[b.type];
      if (typeDiff !== 0) return typeDiff;
      return a.start.getTime() - b.start.getTime();
    });
}

/**
 * Chaughadiya guide data with traditional significance.
 */
export const CHAUGHADIYA_GUIDE: Array<{
  name: string;
  sanskritName: string;
  type: ChaughadiyaType;
  description: string;
  significance: string;
}> = [
  {
    name: "Amrut",
    sanskritName: "अमृत",
    type: "Auspicious",
    description: "The most auspicious period, ruled by the Moon.",
    significance: "Ideal for all important beginnings: marriages, house warming, business launches, travel, and spiritual practices. Activities started during Amrut yield lasting success and prosperity.",
  },
  {
    name: "Labh",
    sanskritName: "लाभ",
    type: "Auspicious",
    description: "The period of gain and profit, ruled by Mercury.",
    significance: "Excellent for financial transactions, investments, signing contracts, starting new ventures, and educational pursuits. Brings material gains and intellectual growth.",
  },
  {
    name: "Shubh",
    sanskritName: "शुभ",
    type: "Auspicious",
    description: "The auspicious period ruled by Jupiter.",
    significance: "Favorable for religious ceremonies, prayers, learning, teaching, and seeking blessings. Good for all sattvic (pure) activities and spiritual growth.",
  },
  {
    name: "Char",
    sanskritName: "चर",
    type: "Good",
    description: "The movable period ruled by Venus.",
    significance: "Suitable for travel, movement, buying vehicles, and activities requiring change or relocation. Moderately favorable for new beginnings.",
  },
  {
    name: "Rog",
    sanskritName: "रोग",
    type: "Inauspicious",
    description: "The period of illness, ruled by Mars.",
    significance: "Avoid starting new ventures, surgeries, or important decisions. Suitable only for ongoing treatments or dealing with existing health matters.",
  },
  {
    name: "Kaal",
    sanskritName: "काल",
    type: "Inauspicious",
    description: "The period of time/death, ruled by Saturn.",
    significance: "Most inauspicious for new beginnings. Avoid travel, investments, and important ceremonies. Only for completion of ongoing tasks or spiritual practices.",
  },
  {
    name: "Udveg",
    sanskritName: "उद्वेग",
    type: "Inauspicious",
    description: "The period of anxiety, ruled by the Sun.",
    significance: "Creates mental agitation and obstacles. Avoid important decisions, confrontations, and new ventures. Suitable for introspection and meditation.",
  },
];

/**
 * Formats a date for display (weekday, day, month, year).
 */
export function formatDisplayDate(date: Date, locale: string, timeZone: string): string {
  const safeLocale = locale === "hi" ? "hi-IN" : "en-IN";
  return date.toLocaleDateString(safeLocale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  });
}

