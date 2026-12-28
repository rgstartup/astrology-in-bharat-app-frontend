import { getLocale } from "next-intl/server";
import DailyPanchangSection from "@/features/home/daily-panchang";
import { fetchDailyPanchang } from "@/features/home/daily-panchang/api/fetch-daily-panchang";

export const dynamic = "force-dynamic";

/**
 * Parallel route slot (`@panchang`) for the homepage Today's Panchang section.
 */
export default async function PanchangSlot() {
  const locale = await getLocale();
  const panchang = await fetchDailyPanchang({ lang: locale });

  return <DailyPanchangSection panchang={panchang} locale={locale} />;
}
