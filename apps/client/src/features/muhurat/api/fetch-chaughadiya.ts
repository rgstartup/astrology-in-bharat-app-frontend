import type {
  ChaughadiyaTiming,
  ChaughadiyaResponse,
} from "../types/chaughadiya";
import { API_ROUTES, clientAPI } from "@/actions";

export interface FetchChaughadiyaParams {
  datetime?: string;
  lat: string;
  lon: string;
  lang?: string;
}

/**
 * Fetches Chaughadiya (Muhurat) timings from the API.
 * The API returns 16 periods: 8 daytime and 8 nighttime.
 */
export async function fetchChaughadiya({
  datetime = new Date().toISOString(),
  lat,
  lon,
  lang = "en",
}: FetchChaughadiyaParams): Promise<ChaughadiyaTiming[] | null> {
  const result = await clientAPI.get<ChaughadiyaResponse>(API_ROUTES.ASTROLOGY.MUHURAT, {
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

  return result.data?.data?.muhurat ?? null;
}