"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTimeZone } from "next-intl";
import { fetchChaughadiya } from "../api/fetch-chaughadiya";
import { useGeolocation } from "@/hooks/use-geolocation";
import type { ChaughadiyaTiming, ChaughadiyaPeriod } from "../types/chaughadiya";
import {
  parseChaughadiyaTiming,
  groupPeriodsByDayNight,
  getCurrentPeriod,
  getUpcomingAuspiciousPeriods,
} from "../utils/muhurat-helpers";

const DEFAULT_LOCATION_LABEL = "New Delhi (IST)";
const DEFAULT_TIME_ZONE = "Asia/Kolkata";

const GEOLOCATION_OPTIONS = {
  fallbackToIpapi: true,
  ipapiTimeout: 5000,
  cacheTimeout: 1000 * 60 * 30, // 30 minutes
} as const;

export interface UseMuhuratOptions {
  initialMuhurat?: ChaughadiyaTiming[] | null;
  locale: string;
  selectedDate?: Date;
}

export interface UseMuhuratReturn {
  periods: ChaughadiyaPeriod[];
  dayPeriods: ChaughadiyaPeriod[];
  nightPeriods: ChaughadiyaPeriod[];
  currentPeriod: ChaughadiyaPeriod | null;
  upcomingAuspiciousPeriods: ChaughadiyaPeriod[];
  locationLabel: string;
  timeZone: string;
  isLoading: boolean;
  isLocationLoading: boolean;
  error: string | null;
  refreshLocation: () => Promise<void>;
  setSelectedDate: (date: Date) => void;
  selectedDate: Date;
}

export function useMuhurat({
  initialMuhurat,
  locale,
  selectedDate: initialSelectedDate,
}: UseMuhuratOptions): UseMuhuratReturn {
  const intlTimeZone = useTimeZone();
  const { getLocation, isLoading: isLocating } = useGeolocation(GEOLOCATION_OPTIONS);

  const [periods, setPeriods] = useState<ChaughadiyaPeriod[]>([]);
  const [dayPeriods, setDayPeriods] = useState<ChaughadiyaPeriod[]>([]);
  const [nightPeriods, setNightPeriods] = useState<ChaughadiyaPeriod[]>([]);
  const [currentPeriod, setCurrentPeriod] = useState<ChaughadiyaPeriod | null>(null);
  const [upcomingAuspiciousPeriods, setUpcomingAuspiciousPeriods] = useState<ChaughadiyaPeriod[]>([]);
  const [locationLabel, setLocationLabel] = useState(DEFAULT_LOCATION_LABEL);
  const [timeZone, setTimeZone] = useState(DEFAULT_TIME_ZONE);
  const [isLoading, setIsLoading] = useState(!initialMuhurat);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(initialSelectedDate ?? new Date());

  const isMountedRef = useRef(true);
  const currentTimeRef = useRef(new Date());
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Update current time every minute for real-time current period detection
  useEffect(() => {
    currentTimeRef.current = new Date();
    const now = currentTimeRef.current;

    if (periods.length > 0) {
      // Use selectedDate as reference for sandbox compatibility (periods are for that date)
      const referenceTime = selectedDate;
      const current = getCurrentPeriod(periods, now, referenceTime);
      setCurrentPeriod(current);
      setUpcomingAuspiciousPeriods(getUpcomingAuspiciousPeriods(periods, now, referenceTime));
    }

    refreshIntervalRef.current = setInterval(() => {
      currentTimeRef.current = new Date();
      const updatedNow = currentTimeRef.current;

      if (periods.length > 0) {
        const referenceTime = selectedDate;
        const current = getCurrentPeriod(periods, updatedNow, referenceTime);
        setCurrentPeriod(current);
        setUpcomingAuspiciousPeriods(getUpcomingAuspiciousPeriods(periods, updatedNow, referenceTime));
      }
    }, 60000); // Update every minute

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [periods, selectedDate]);

  // Parse initial muhurat data
  useEffect(() => {
    if (initialMuhurat && isMountedRef.current) {
      const parsed = initialMuhurat.map(parseChaughadiyaTiming);
      setPeriods(parsed);
      const { day, night } = groupPeriodsByDayNight(parsed);
      setDayPeriods(day);
      setNightPeriods(night);
      const referenceTime = selectedDate;
      setCurrentPeriod(getCurrentPeriod(parsed, new Date(), referenceTime));
      setUpcomingAuspiciousPeriods(getUpcomingAuspiciousPeriods(parsed, new Date(), referenceTime));
      setIsLoading(false);
    }
  }, [initialMuhurat]);

  const resolveAndRefresh = useCallback(async (date?: Date) => {
    if (!isMountedRef.current) return;

    setIsLocationLoading(true);
    setError(null);

    try {
      const location = await getLocation();
      if (!isMountedRef.current) return;

      const targetDate = date ?? selectedDate;
      const datetime = targetDate.toISOString();

      const nextMuhurat = await fetchChaughadiya({
        lang: locale,
        datetime,
        lat: String(location.latitude),
        lon: String(location.longitude),
      });

      if (!isMountedRef.current) return;

      const resolvedTimeZone =
        location.timeZone ||
        Intl.DateTimeFormat().resolvedOptions().timeZone ||
        intlTimeZone ||
        DEFAULT_TIME_ZONE;

      if (nextMuhurat) {
        const parsed = nextMuhurat.map(parseChaughadiyaTiming);
        setPeriods(parsed);
        const { day, night } = groupPeriodsByDayNight(parsed);
        setDayPeriods(day);
        setNightPeriods(night);
        const now = new Date();
        const referenceTime = selectedDate;
        setCurrentPeriod(getCurrentPeriod(parsed, now, referenceTime));
        setUpcomingAuspiciousPeriods(getUpcomingAuspiciousPeriods(parsed, now, referenceTime));
      }

      setTimeZone(resolvedTimeZone);
      setLocationLabel(location.city || "Unknown");
    } catch (err) {
      if (!isMountedRef.current) return;
      setError("Failed to load Muhurat timings");
      console.error("[useMuhurat] Error:", err);
    } finally {
      if (isMountedRef.current) {
        setIsLocationLoading(false);
        setIsLoading(false);
      }
    }
  }, [fetchChaughadiya, getLocation, locale, selectedDate, intlTimeZone]);

  // Initial load — only when the server did not provide timings.
  useEffect(() => {
    if (!initialMuhurat) {
      resolveAndRefresh();
    }
  }, [initialMuhurat, resolveAndRefresh]);

  // Refresh when the user navigates to another date (skip the first run,
  // which is covered by the initial load above).
  const didMountRef = useRef(false);
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    resolveAndRefresh(selectedDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  const handleRefreshLocation = useCallback(async () => {
    if (!isLocationLoading) {
      await resolveAndRefresh(selectedDate);
    }
  }, [isLocationLoading, resolveAndRefresh, selectedDate]);

  const handleSetSelectedDate = useCallback((date: Date) => {
    setSelectedDate(date);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, []);

  return {
    periods,
    dayPeriods,
    nightPeriods,
    currentPeriod,
    upcomingAuspiciousPeriods,
    locationLabel,
    timeZone,
    isLoading,
    isLocationLoading,
    error,
    refreshLocation: handleRefreshLocation,
    setSelectedDate: handleSetSelectedDate,
    selectedDate,
  };
}