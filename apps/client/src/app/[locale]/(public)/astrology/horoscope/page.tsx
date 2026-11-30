import type { SearchParams } from "@repo/lib";
import { normalizeSearchParam } from "@repo/lib";
import type { AstrologyPanchangData } from "@repo/lib/contracts/index";
import { getLocale, getTranslations } from "next-intl/server";
import { API_ROUTES, serverAPI } from "@/actions/server-api";
import {
  HoroscopeRoot,
  type HoroscopePeriod,
} from "@/features/horoscope/components/horoscope.root";
import { fetchDailyPanchang } from "@/features/home/api/fetch-daily-panchang";
import {
  extractAspectSnippets,
  extractHoroscopeSummary,
  getDeterministicAspectScores,
  pickRandomZodiacSlug,
  ZODIAC_LIST,
} from "@/features/home/components/daily-horoscope/horoscope-scores.util";

export const dynamic = "force-dynamic";

interface HoroscopePageProps {
  searchParams: SearchParams;
}

const VALID_PERIODS = new Set<HoroscopePeriod>([
  "daily",
  "weekly",
  "monthly",
  "yearly",
]);

function resolveRequestedSign(rawSign: string | string[] | undefined): string {
  const clean = normalizeSearchParam(rawSign)?.toLowerCase();
  if (!clean) {
    return pickRandomZodiacSlug();
  }

  const isValid = ZODIAC_LIST.some((item) => item.slug === clean);
  return isValid ? clean : pickRandomZodiacSlug();
}

function resolveRequestedPeriod(
  rawPeriod: string | string[] | undefined,
): HoroscopePeriod {
  const clean = normalizeSearchParam(rawPeriod)?.toLowerCase() as
    | HoroscopePeriod
    | undefined;
  return clean && VALID_PERIODS.has(clean) ? clean : "daily";
}

const FALLBACK_PANCHANG: AstrologyPanchangData = {
  vaara: "Today",
  sunrise: "",
  sunset: "",
  moonrise: "",
  moonset: "",
  tithi: [],
  nakshatra: [],
  yoga: [],
  karana: [],
  auspicious_period: [],
  inauspicious_period: [],
};

/**
 * Server Component for `/astrology/horoscope`.
 * Resolves `?sign=` (or a random sign when absent) and fetches only that
 * single sign's daily horoscope plus initial SSR Panchang in parallel.
 */
export default async function HoroscopePage({
  searchParams,
}: HoroscopePageProps) {
  const [locale, tHome, params] = await Promise.all([
    getLocale(),
    getTranslations("Home.dailyHoroscope"),
    searchParams,
  ]);

  const activeSign = resolveRequestedSign(params?.sign);
  const activePeriod = resolveRequestedPeriod(params?.period);

  const [horoscopeSettled, panchangSettled] = await Promise.allSettled([
    serverAPI.get(API_ROUTES.ASTROLOGY.HOROSCOPE_DAILY, {
      params: { sign: activeSign, lang: locale },
    }),
    fetchDailyPanchang({ lang: locale }),
  ]);

  const horoscopeResult =
    horoscopeSettled.status === "fulfilled" && horoscopeSettled.value.ok
      ? horoscopeSettled.value.data
      : undefined;

  const raw = horoscopeResult as Record<string, unknown> | undefined;
  const payload = raw?.data ?? raw;

  const summary = extractHoroscopeSummary(
    payload,
    tHome("fallbackSummary"),
    Number.POSITIVE_INFINITY,
  );
  const scores = getDeterministicAspectScores(activeSign);
  const snippets = extractAspectSnippets(
    payload,
    {
      love: tHome("aspectFallbacks.love"),
      career: tHome("aspectFallbacks.career"),
      health: tHome("aspectFallbacks.health"),
      wealth: tHome("aspectFallbacks.wealth"),
    },
    Number.POSITIVE_INFINITY,
  );

  const initialPanchang =
    panchangSettled.status === "fulfilled"
      ? panchangSettled.value
      : FALLBACK_PANCHANG;

  return (
    <HoroscopeRoot
      initialSign={activeSign}
      initialPeriod={activePeriod}
      initialSummary={summary}
      initialScores={scores}
      initialSnippets={snippets}
      initialPanchang={initialPanchang}
      locale={locale}
    />
  );
}
