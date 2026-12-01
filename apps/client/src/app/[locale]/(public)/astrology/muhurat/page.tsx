import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MuhuratPage } from "@/features/muhurat/components/muhurat-page";
import { fetchChaughadiya } from "@/features/muhurat/api/fetch-chaughadiya";
import { getServerLocation } from "@/lib/server-location";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ date?: string; lat?: string; lon?: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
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
  const { date, lat, lon } = await searchParams;

  // Get location from server (cookie/headers) or use defaults
  const serverLocation = await getServerLocation();
  const latitude = lat ?? serverLocation.lat;
  const longitude = lon ?? serverLocation.lon;

  // Parse date if provided, otherwise use today
  const targetDate = date ? new Date(date) : new Date();
  if (Number.isNaN(targetDate.getTime())) {
    notFound();
  }

  const datetime = targetDate.toISOString();

  // Fetch Chaughadiya data server-side
  let initialMuhurat = null;
  try {
    initialMuhurat = await fetchChaughadiya({
      datetime,
      lat: String(latitude),
      lon: String(longitude),
      lang: locale,
    });

    console.log(initialMuhurat);
  } catch (error) {
    console.error("[MuhuratPage] Failed to fetch initial muhurat:", error);
    // Continue with client-side fetch as fallback
  }

  return <MuhuratPage initialMuhurat={initialMuhurat} locale={locale} />;
}
