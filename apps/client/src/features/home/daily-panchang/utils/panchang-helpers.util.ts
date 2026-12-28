import type {
  AstrologyPanchangPeriod,
  PanchangTimeRange,
} from "@repo/lib/contracts/index";

export interface FavorableActivity {
  key: string;
  label: string;
  windowText: string;
}

export type TimeFormatter = (iso?: string | null) => string;

/**
 * Formats an ISO 8601 timestamp into IST wall-clock time (e.g., `06:59 AM`).
 */
export function formatIstTime(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

/**
 * Formats a start/end ISO time range as `06:59 AM – 07:41 AM`.
 */
export function formatIsoWindow(
  range?: PanchangTimeRange | null,
  formatTime: TimeFormatter = formatIstTime,
): string {
  if (!range?.start || !range?.end) {
    return "Unavailable";
  }
  const start = formatTime(range.start);
  const end = formatTime(range.end);
  if (start === "—" || end === "—") {
    return "Unavailable";
  }
  return `${start} – ${end}`;
}

/**
 * Formats a Date into a readable weekday + date string in IST.
 */
export function formatPanchangDate(date: Date, locale: string): string {
  const safeLocale = locale === "hi" ? "hi-IN" : "en-IN";
  return date.toLocaleDateString(safeLocale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

const GOOD_FOR_MAP: Record<string, string> = {
  "Abhijit Muhurat": "Important Decisions & New Starts",
  "Amrit Kaal": "Auspicious Journeys, Contracts & Milestones",
  "Brahma Muhurat": "Meditation, Prayer & Study",
};

/**
 * Derives today's favorable activities from valid `auspicious_period` entries.
 */
export function deriveGoodForToday(
  periods: AstrologyPanchangPeriod[],
  formatTime: TimeFormatter = formatIstTime,
): FavorableActivity[] {
  const items: FavorableActivity[] = [];

  for (const periodItem of periods) {
    const firstRange = periodItem.period?.[0];
    const windowText = formatIsoWindow(firstRange, formatTime);
    if (windowText === "Unavailable") continue;

    items.push({
      key: `${periodItem.id}-${periodItem.name}`,
      label: GOOD_FOR_MAP[periodItem.name] || periodItem.name,
      windowText,
    });
  }

  return items;
}

/**
 * Finds a named period from an auspicious/inauspicious period list.
 */
export function findPeriodWindow(
  periods: AstrologyPanchangPeriod[],
  targetName: string,
  formatTime: TimeFormatter = formatIstTime,
): string {
  const match = periods.find(
    (item) => item.name.toLowerCase() === targetName.toLowerCase(),
  );
  return formatIsoWindow(match?.period?.[0], formatTime);
}
