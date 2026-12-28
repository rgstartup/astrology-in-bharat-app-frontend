"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AstrologyPanchangData } from "@repo/lib/contracts/index";
import { useTimeZone } from "next-intl";
import { fetchDailyPanchangClient } from "../api/fetch-daily-panchang-client";
import { useGeolocation } from "@/hooks/use-geolocation";

const DEFAULT_LOCATION_LABEL = "New Delhi (IST)";
const DEFAULT_TIME_ZONE = "Asia/Kolkata";

const GEOLOCATION_OPTIONS = {
  fallbackToIpapi: true,
  enableHighAccuracy: false,
  timeout: 8000,
  maximumAge: 300_000,
} as const;

export interface UsePanchangGeolocationOptions {
  initialPanchang: AstrologyPanchangData;
  locale: string;
}

/**
 * Hydrates with SSR New Delhi (`Asia/Kolkata`) Panchang, then prompts for
 * browser geolocation (with silent `freeipapi.com` fallback) to refresh
 * Panchang timings and switch formatting to the visitor's local timezone.
 */
export function usePanchangGeolocation({
  initialPanchang,
  locale,
}: UsePanchangGeolocationOptions) {
  const intlTimeZone = useTimeZone();
  const { getLocation, isLoading: isLocating } =
    useGeolocation(GEOLOCATION_OPTIONS);

  const [panchang, setPanchang] =
    useState<AstrologyPanchangData>(initialPanchang);
  const [locationLabel, setLocationLabel] = useState<string>(
    DEFAULT_LOCATION_LABEL,
  );
  const [timeZone, setTimeZone] = useState<string>(DEFAULT_TIME_ZONE);
  const [isFetchingPanchang, setIsFetchingPanchang] = useState<boolean>(false);

  const isMountedRef = useRef<boolean>(true);
  const hasAutoFetchedRef = useRef<boolean>(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const resolveAndRefresh = useCallback(async () => {
    setIsFetchingPanchang(true);
    try {
      const location = await getLocation();
      if (!isMountedRef.current) return;

      const nextPanchang = await fetchDailyPanchangClient({
        lang: locale,
        lat: String(location.latitude),
        lon: String(location.longitude),
      });

      if (!isMountedRef.current) return;

      const resolvedTimeZone =
        Intl.DateTimeFormat().resolvedOptions().timeZone ||
        intlTimeZone ||
        DEFAULT_TIME_ZONE;

      if (nextPanchang) {
        setPanchang(nextPanchang);
      }

      setTimeZone(resolvedTimeZone);
      setLocationLabel(location.city || "Your Location");
    } catch {
      // Keep SSR New Delhi (IST) fallback silently if both browser and IP fail
    } finally {
      if (isMountedRef.current) {
        setIsFetchingPanchang(false);
      }
    }
  }, [getLocation, intlTimeZone, locale]);

  useEffect(() => {
    if (hasAutoFetchedRef.current) return;
    hasAutoFetchedRef.current = true;
    void resolveAndRefresh();
  }, [resolveAndRefresh]);

  return {
    panchang,
    locationLabel,
    timeZone,
    isUpdating: isLocating || isFetchingPanchang,
    refreshLocation: resolveAndRefresh,
  };
}
