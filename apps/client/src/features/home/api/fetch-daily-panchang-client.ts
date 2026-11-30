import type {
  AstrologyPanchangData,
  AstrologyPanchangEnvelope,
} from "@repo/lib/contracts/index";
import { API_ROUTES, clientAPI } from "@/actions";

export interface FetchDailyPanchangClientParams {
  lang: string;
  datetime?: string;
  lat: string;
  lon: string;
}

/**
 * Fetches daily panchang details from `GET /astrology/panchang` on the client.
 */
export async function fetchDailyPanchangClient({
  lang,
  datetime = new Date().toISOString(),
  lat,
  lon,
}: FetchDailyPanchangClientParams): Promise<AstrologyPanchangData | null> {
  const result = await clientAPI.get<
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
    return null;
  }

  const raw = result.data;
  const payload =
    raw && "data" in raw && raw.data
      ? raw.data
      : (raw as AstrologyPanchangData | undefined);

  return payload?.tithi ? payload : null;
}
