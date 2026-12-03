import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Stack, Title } from "@mantine/core";
import { getFormatter, getTimeZone, getTranslations } from "next-intl/server";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import { fetchChaughadiya } from "@/features/muhurat/api/fetch-chaughadiya";
import { AuspiciousTimingsSection } from "@/features/muhurat/components/AuspiciousTimingsSection";
import { ChaughadiyaGuide } from "@/features/muhurat/components/ChaughadiyaGuide";
import { DetailedScheduleSection } from "@/features/muhurat/components/DetailedScheduleSection";
import { MuhuratControls } from "@/features/muhurat/components/MuhuratControls";
import { ChaughadiyaTimeline } from "@/features/muhurat/components/timeline";
import {
  formatDisplayDate,
  getUpcomingAuspiciousPeriods,
  groupPeriodsByDayNight,
  parseChaughadiyaTiming,
  type TimeFormatter,
} from "@/features/muhurat/utils/muhurat-helpers";
import classes from "@/features/muhurat/components/muhurat-page.module.css";
import { getServerLocation } from "@/lib/server-location";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    date?: string;
    lat?: string;
    lon?: string;
    city?: string;
  }>;
}

const MUHURAT_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology", href: "/astrology" },
  { label: "Muhurat" },
];

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  await params;
  const t = await getTranslations("Muhurat");
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function MuhuratPageRoute({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const { date, lat, lon, city } = await searchParams;

  const serverLocation = await getServerLocation();
  const latitude = lat ?? serverLocation.lat;
  const longitude = lon ?? serverLocation.lon;
  const resolvedTimeZone =
    serverLocation.timezone || (await getTimeZone()) || "Asia/Kolkata";
  const locationLabel = city || serverLocation.city || "New Delhi (IST)";

  const targetDate = date ? new Date(date) : new Date();
  if (Number.isNaN(targetDate.getTime())) {
    notFound();
  }

  const timings = await fetchChaughadiya({
    datetime: targetDate.toISOString(),
    lat: String(latitude),
    lon: String(longitude),
    lang: locale,
  });

  const parsed = (timings ?? []).map(parseChaughadiyaTiming);
  const { day: dayPeriods, night: nightPeriods } =
    groupPeriodsByDayNight(parsed);

  const now = new Date();
  const isToday =
    targetDate.getDate() === now.getDate() &&
    targetDate.getMonth() === now.getMonth() &&
    targetDate.getFullYear() === now.getFullYear();

  const referenceTime = isToday ? now : targetDate;
  const upcomingAuspiciousPeriods = getUpcomingAuspiciousPeriods(
    parsed,
    now,
    referenceTime,
  );

  const formatter = await getFormatter();
  const formatLocalTime: TimeFormatter = (iso?: string | null): string => {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return formatter.dateTime(d, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: resolvedTimeZone,
    });
  };

  const dateLabel = formatDisplayDate(targetDate, locale, resolvedTimeZone);

  return (
    <div className={classes.page}>
      <AstrologyHero breadcrumbs={MUHURAT_BREADCRUMBS} align="left">
        <Stack gap={6}>
          <Title order={1}>Muhurat</Title>
          <Suspense fallback={null}>
            <MuhuratControls
              dateIso={targetDate.toISOString()}
              dateLabel={dateLabel}
              isToday={isToday}
              locationLabel={locationLabel}
            />
          </Suspense>
        </Stack>
      </AstrologyHero>

      <AuspiciousTimingsSection
        periods={upcomingAuspiciousPeriods}
        formatLocalTime={formatLocalTime}
      />

      <ChaughadiyaTimeline
        timings={timings ?? []}
        locationLabel={locationLabel}
        timeZone={resolvedTimeZone}
      />

      <DetailedScheduleSection
        dayPeriods={dayPeriods}
        nightPeriods={nightPeriods}
        nowMs={referenceTime.getTime()}
        formatLocalTime={formatLocalTime}
      />

      <ChaughadiyaGuide />
    </div>
  );
}
