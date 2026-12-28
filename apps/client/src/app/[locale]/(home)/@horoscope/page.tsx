import type { SearchParams } from "@repo/lib";
import { normalizeSearchParam } from "@repo/lib";
import { getLocale, getTranslations } from "next-intl/server";
import { API_ROUTES, serverAPI } from "@/actions/server-api";
import DailyHoroscopeSection from "@/features/home/daily-horoscope";
import {
  extractAspectSnippets,
  extractHoroscopeSummary,
  extractLuckyTraits,
  getDeterministicAspectScores,
  pickRandomZodiacSlug,
  ZODIAC_LIST,
} from "@/features/home/daily-horoscope/utils/horoscope-scores.util";

export const dynamic = "force-dynamic";

interface HoroscopeSlotProps {
  searchParams: SearchParams;
}

function resolveRequestedSign(rawSign: string | string[] | undefined): string {
  const clean = normalizeSearchParam(rawSign)?.toLowerCase();
  if (!clean) {
    return pickRandomZodiacSlug();
  }

  const isValid = ZODIAC_LIST.some((item) => item.slug === clean);
  if (!isValid) {
    return pickRandomZodiacSlug();
  }

  return clean;
}

/**
 * Parallel route slot (`@horoscope`) for the home page Today's Horoscope section.
 * Resolves either the user-selected `?sign=` or a random sign, and fetches today's
 * horoscope on the server. Failures bubble to `@horoscope/error.tsx`.
 */
export default async function HoroscopeSlot({ searchParams }: HoroscopeSlotProps) {
  const [locale, t, params] = await Promise.all([
    getLocale(),
    getTranslations("Home.dailyHoroscope"),
    searchParams,
  ]);

  const activeSign = resolveRequestedSign(params?.sign);

  const result = await serverAPI.get(API_ROUTES.ASTROLOGY.HOROSCOPE_DAILY, {
    params: {
      sign: activeSign,
      lang: locale,
    },
  });

  if (!result.ok) {
    throw new Error(result.error.message || "Failed to load daily horoscope");
  }

  const raw = result.data as Record<string, unknown> | undefined;
  const payload = raw?.data ?? raw;
  const summary = extractHoroscopeSummary(payload, t("fallbackSummary"));
  const scores = getDeterministicAspectScores(activeSign);
  const luckyTraits = extractLuckyTraits(payload, activeSign);
  const snippets = extractAspectSnippets(payload, {
    love: t("aspectFallbacks.love"),
    career: t("aspectFallbacks.career"),
    health: t("aspectFallbacks.health"),
    wealth: t("aspectFallbacks.wealth"),
  });

  return (
    <DailyHoroscopeSection
      sign={activeSign}
      summary={summary}
      scores={scores}
      snippets={snippets}
      luckyTraits={luckyTraits}
    />
  );
}
