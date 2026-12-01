import { cookies, headers } from "next/headers";

export interface ServerLocation {
  lat: number;
  lon: number;
  city?: string;
  region?: string;
  country?: string;
  timezone?: string;
}

/**
 * Gets the user's location from server-side context (cookies/headers).
 * Falls back to New Delhi coordinates if not available.
 */
export async function getServerLocation(): Promise<ServerLocation> {
  const cookieStore = await cookies();
  const headersList = await headers();

  // Try to get location from cookie (set by client-side geolocation)
  const locationCookie = cookieStore.get("user-location")?.value;
  if (locationCookie) {
    try {
      const parsed = JSON.parse(locationCookie);
      if (parsed.lat && parsed.lon) {
        return {
          lat: parsed.lat,
          lon: parsed.lon,
          city: parsed.city,
          region: parsed.region,
          country: parsed.country,
          timezone: parsed.timezone,
        };
      }
    } catch {
      // Invalid cookie, fall through to defaults
    }
  }

  // Try to infer from headers (CF-IPCountry, etc.)
  const cfCountry = headersList.get("cf-ipcountry");
  const cfCity = headersList.get("cf-ipcity");
  const cfRegion = headersList.get("cf-region");
  const cfTimezone = headersList.get("cf-timezone");

  // Fallback to New Delhi defaults
  return {
    lat: 28.6139,
    lon: 77.209,
    city: cfCity || "New Delhi",
    region: cfRegion || "Delhi",
    country: cfCountry || "IN",
    timezone: cfTimezone || "Asia/Kolkata",
  };
}

/**
 * Default location for New Delhi (IST)
 */
export const DEFAULT_LOCATION: ServerLocation = {
  lat: 28.6139,
  lon: 77.209,
  city: "New Delhi",
  region: "Delhi",
  country: "IN",
  timezone: "Asia/Kolkata",
};