"use client";

/** Source of a geolocation result. */
export type GeolocationSource = "browser" | "ipapi";

/** Result of a successful geolocation lookup. */
export interface GeolocationResult {
  /** Latitude in decimal degrees. */
  latitude: number;
  /** Longitude in decimal degrees. */
  longitude: number;
  /** Accuracy radius in meters (browser only). */
  accuracy?: number;
  /** City name resolved from IP (IP source only). */
  city?: string;
  /** IANA time zone for the resolved location, when known. */
  timeZone?: string;
  /** Source of the result. */
  source: GeolocationSource;
}

/** Error response from freeipapi.com. */
interface IpapiErrorResponse {
  error: true;
  reason: string;
}

/** Success response from freeipapi.com. */
interface IpapiSuccessResponse {
  ip: string;
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  timeZones?: string[];
}

/** Check if we're in a browser environment. */
function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * Get geolocation via freeipapi.com IP lookup.
 *
 * @param apiKey - Optional API key for freeipapi.com (higher rate limits).
 * @returns Latitude, longitude, and source ("ipapi").
 * @throws Error when the request fails or the API returns an error.
 */
export async function fetchIpapiLocation(
  apiKey?: string,
): Promise<GeolocationResult> {
  if (!isBrowser()) {
    throw new Error("IP geolocation is not supported outside the browser");
  }

  const url = apiKey
    ? `https://freeipapi.com/api/json?key=${encodeURIComponent(apiKey)}`
    : "https://freeipapi.com/api/json";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`IP geolocation failed: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as IpapiSuccessResponse | IpapiErrorResponse;

  if ("error" in data && data.error) {
    throw new Error(data.reason || "IP geolocation returned an error");
  }

  const result = data as IpapiSuccessResponse;
  return {
    latitude: result.latitude,
    longitude: result.longitude,
    city: result.city,
    timeZone: result.timeZones?.[0],
    source: "ipapi",
  };
}
