/**
 * Metadata and pure deterministic scoring/summary utilities for the
 * home page Today's Horoscope preview section.
 */

export interface ZodiacSignMeta {
  slug: string;
  enTitle: string;
  hiTitle: string;
  enDate: string;
  hiDate: string;
  enElement: string;
  hiElement: string;
}

export interface HoroscopeAspectScores {
  love: number;
  career: number;
  health: number;
  wealth: number;
}

export interface HoroscopeAspectSnippets {
  love: string;
  career: string;
  health: string;
  wealth: string;
}

interface RawPredictionItem {
  type?: string;
  prediction?: string;
  description?: string;
}

interface RawDailyHoroscopePayload {
  daily_predictions?: Array<{
    predictions?: RawPredictionItem[];
    prediction?: string;
    overview?: string;
    description?: string;
  }>;
  predictions?: RawPredictionItem[];
  prediction?: string;
  overview?: string;
  description?: string;
}

const DEFAULT_ZODIAC: ZodiacSignMeta = {
  slug: "aries",
  enTitle: "Aries",
  hiTitle: "मेष",
  enDate: "Mar 21 - Apr 19",
  hiDate: "21 मार्च - 19 अप्रैल",
  enElement: "Fire",
  hiElement: "अग्नि",
};

export const ZODIAC_LIST: readonly ZodiacSignMeta[] = [
  DEFAULT_ZODIAC,
  {
    slug: "taurus",
    enTitle: "Taurus",
    hiTitle: "वृषभ",
    enDate: "Apr 20 - May 20",
    hiDate: "20 अप्रैल - 20 मई",
    enElement: "Earth",
    hiElement: "पृथ्वी",
  },
  {
    slug: "gemini",
    enTitle: "Gemini",
    hiTitle: "मिथुन",
    enDate: "May 21 - Jun 20",
    hiDate: "21 मई - 20 जून",
    enElement: "Air",
    hiElement: "वायु",
  },
  {
    slug: "cancer",
    enTitle: "Cancer",
    hiTitle: "कर्क",
    enDate: "Jun 21 - Jul 22",
    hiDate: "21 जून - 22 जुलाई",
    enElement: "Water",
    hiElement: "जल",
  },
  {
    slug: "leo",
    enTitle: "Leo",
    hiTitle: "सिंह",
    enDate: "Jul 23 - Aug 22",
    hiDate: "23 जुलाई - 22 अगस्त",
    enElement: "Fire",
    hiElement: "अग्नि",
  },
  {
    slug: "virgo",
    enTitle: "Virgo",
    hiTitle: "कन्या",
    enDate: "Aug 23 - Sep 22",
    hiDate: "23 अगस्त - 22 सितंबर",
    enElement: "Earth",
    hiElement: "पृथ्वी",
  },
  {
    slug: "libra",
    enTitle: "Libra",
    hiTitle: "तुला",
    enDate: "Sep 23 - Oct 22",
    hiDate: "23 सितंबर - 22 अक्टूबर",
    enElement: "Air",
    hiElement: "वायु",
  },
  {
    slug: "scorpio",
    enTitle: "Scorpio",
    hiTitle: "वृश्चिक",
    enDate: "Oct 23 - Nov 21",
    hiDate: "23 अक्टूबर - 21 नवंबर",
    enElement: "Water",
    hiElement: "जल",
  },
  {
    slug: "sagittarius",
    enTitle: "Sagittarius",
    hiTitle: "धनु",
    enDate: "Nov 22 - Dec 21",
    hiDate: "22 नवंबर - 21 दिसंबर",
    enElement: "Fire",
    hiElement: "अग्नि",
  },
  {
    slug: "capricorn",
    enTitle: "Capricorn",
    hiTitle: "मकर",
    enDate: "Dec 22 - Jan 19",
    hiDate: "22 दिसंबर - 19 जनवरी",
    enElement: "Earth",
    hiElement: "पृथ्वी",
  },
  {
    slug: "aquarius",
    enTitle: "Aquarius",
    hiTitle: "कुंभ",
    enDate: "Jan 20 - Feb 18",
    hiDate: "20 जनवरी - 18 फरवरी",
    enElement: "Air",
    hiElement: "वायु",
  },
  {
    slug: "pisces",
    enTitle: "Pisces",
    hiTitle: "मीन",
    enDate: "Feb 19 - Mar 20",
    hiDate: "19 फरवरी - 20 मार्च",
    enElement: "Water",
    hiElement: "जल",
  },
];

/**
 * Picks a random zodiac sign slug from the 12 signs.
 */
export function pickRandomZodiacSlug(): string {
  const idx = Math.floor(Math.random() * ZODIAC_LIST.length);
  return ZODIAC_LIST[idx]?.slug ?? "aries";
}

/**
 * Looks up metadata for a zodiac sign slug, defaulting to Aries.
 */
export function getZodiacMeta(slug: string): ZodiacSignMeta {
  const normalized = slug.toLowerCase();
  const found = ZODIAC_LIST.find((item) => item.slug === normalized);
  return found ?? DEFAULT_ZODIAC;
}

function fnv1aHash(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function scoreFromSeed(sign: string, dateStr: string, aspect: string): number {
  const hashed = fnv1aHash(`${sign.toLowerCase()}:${dateStr}:${aspect}`);
  return 62 + (hashed % 35);
}

/**
 * Computes deterministic daily aspect percentages (62–96) for a sign and date.
 */
export function getDeterministicAspectScores(
  sign: string,
  dateStr: string = new Date().toISOString().slice(0, 10),
): HoroscopeAspectScores {
  return {
    love: scoreFromSeed(sign, dateStr, "love"),
    career: scoreFromSeed(sign, dateStr, "career"),
    health: scoreFromSeed(sign, dateStr, "health"),
    wealth: scoreFromSeed(sign, dateStr, "wealth"),
  };
}

/**
 * Computes the rounded overall daily score from the four aspect scores.
 */
export function getOverallScore(scores: HoroscopeAspectScores): number {
  const total = scores.love + scores.career + scores.health + scores.wealth;
  return Math.round(total / 4);
}

const NAMED_HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
};

/**
 * Safely decodes common HTML entities without DOM/innerHTML injection.
 */
export function decodeHtmlEntities(input: string): string {
  return input.replace(
    /&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g,
    (match, entity: string) => {
      if (entity.startsWith("#x") || entity.startsWith("#X")) {
        const code = Number.parseInt(entity.slice(2), 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : match;
      }
      if (entity.startsWith("#")) {
        const code = Number.parseInt(entity.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : match;
      }
      return NAMED_HTML_ENTITIES[entity.toLowerCase()] ?? match;
    },
  );
}

function trimText(rawText: string | undefined, maxLen: number): string | undefined {
  if (!rawText || typeof rawText !== "string") {
    return undefined;
  }

  const normalized = decodeHtmlEntities(rawText).replace(/\s+/g, " ").trim();
  if (normalized.length === 0) {
    return undefined;
  }

  if (!Number.isFinite(maxLen) || normalized.length <= maxLen) {
    return normalized;
  }

  return `${normalized.slice(0, maxLen - 3).trimEnd()}...`;
}

function getPredictionsArray(rawData: unknown): RawPredictionItem[] {
  if (!rawData || typeof rawData !== "object") {
    return [];
  }

  const payload = rawData as RawDailyHoroscopePayload;
  const firstDay = payload.daily_predictions?.[0];
  return firstDay?.predictions ?? payload.predictions ?? [];
}

/**
 * Extracts a concise 2–3 line horoscope summary from the backend payload.
 */
export function extractHoroscopeSummary(
  rawData: unknown,
  fallbackSummary: string,
  maxLength = 210,
): string {
  if (!rawData || typeof rawData !== "object") {
    return fallbackSummary;
  }

  const payload = rawData as RawDailyHoroscopePayload;
  const firstDay = payload.daily_predictions?.[0];
  const predictions = getPredictionsArray(rawData);

  const preferred =
    predictions.find((p) => {
      const type = p.type?.toLowerCase();
      return type === "general" || type === "overview" || type === "love";
    }) ?? predictions[0];

  const candidate =
    preferred?.prediction ??
    preferred?.description ??
    firstDay?.prediction ??
    firstDay?.overview ??
    firstDay?.description ??
    payload.prediction ??
    payload.overview ??
    payload.description;

  return trimText(candidate, maxLength) ?? fallbackSummary;
}

/**
 * Extracts aspect snippets for Love, Career, Health, and Wealth.
 */
export function extractAspectSnippets(
  rawData: unknown,
  fallbacks: HoroscopeAspectSnippets,
  maxLength = 88,
): HoroscopeAspectSnippets {
  const predictions = getPredictionsArray(rawData);

  const findAspect = (keys: string[], fallback: string): string => {
    const match = predictions.find((p) => {
      const type = p.type?.toLowerCase();
      return Boolean(type && keys.includes(type));
    });
    return trimText(match?.prediction ?? match?.description, maxLength) ?? fallback;
  };

  return {
    love: findAspect(["love", "relationships"], fallbacks.love),
    career: findAspect(["career", "work"], fallbacks.career),
    health: findAspect(["health", "wellbeing"], fallbacks.health),
    wealth: findAspect(["money", "finance", "wealth"], fallbacks.wealth),
  };
}
