import type {
  AstrologyPanchangData,
  AstrologyPanchangEnvelope,
} from "@repo/lib/contracts/index";
import { API_ROUTES, serverAPI } from "@/actions/server-api";

export interface FetchDailyPanchangParams {
  lang: string;
  datetime?: string;
  lat?: string;
  lon?: string;
}

/**
 * Fetches daily panchang details from `GET /astrology/panchang` on the server.
 */
export async function fetchDailyPanchang({
  lang,
  datetime = new Date().toISOString(),
  lat = "28.6139",
  lon = "77.2090",
}: FetchDailyPanchangParams): Promise<AstrologyPanchangData> {
  const result = await serverAPI.get<
    AstrologyPanchangEnvelope | AstrologyPanchangData
  >(API_ROUTES.ASTROLOGY.PANCHANG, {
    params: {
      datetime,
      lat,
      lon,
      lang,
    },
  });

  if (!result.ok) {
    throw new Error(result.error.message || "Failed to load daily panchang");
  }

  const raw = result.data;
  const payload =
    raw && "data" in raw && raw.data
      ? raw.data
      : (raw as AstrologyPanchangData | undefined);

  if (!payload || !payload.tithi) {
    throw new Error("Empty daily panchang payload");
  }

  return payload;
}
