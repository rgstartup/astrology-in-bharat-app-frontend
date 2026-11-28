"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { HoroscopeService } from "@/services/horoscope.service";
import {
  extractHoroscopeSummary,
  getDeterministicAspectScores,
  type HoroscopeAspectScores,
} from "./horoscope-scores.util";

interface UseDailyHoroscopePreviewOptions {
  initialSign: string;
  initialSummary: string;
  initialScores: HoroscopeAspectScores;
  fallbackSummary: string;
}

/**
 * Hydrates with server-fetched random sign horoscope data and fetches
 * updated predictions on demand when the user selects another sign.
 */
export function useDailyHoroscopePreview({
  initialSign,
  initialSummary,
  initialScores,
  fallbackSummary,
}: UseDailyHoroscopePreviewOptions) {
  const locale = useLocale();
  const [selectedSign, setSelectedSign] = useState<string>(initialSign);
  const [summary, setSummary] = useState<string>(initialSummary);
  const [scores, setScores] = useState<HoroscopeAspectScores>(initialScores);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isFirstRender = useRef<boolean>(true);

  const loadHoroscope = useCallback(
    async (sign: string, active: { cancelled: boolean }) => {
      setIsLoading(true);
      const result = await HoroscopeService.getDailyHoroscope(sign, locale);

      if (active.cancelled) {
        return;
      }

      if (!result.ok) {
        setSummary(fallbackSummary);
        setScores(getDeterministicAspectScores(sign));
        setIsLoading(false);
        return;
      }

      const raw = result.data as Record<string, unknown> | undefined;
      const payload = raw?.data ?? raw;
      setSummary(extractHoroscopeSummary(payload, fallbackSummary));
      setScores(getDeterministicAspectScores(sign));
      setIsLoading(false);
    },
    [fallbackSummary, locale],
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const active = { cancelled: false };
    void loadHoroscope(selectedSign, active);

    return () => {
      active.cancelled = true;
    };
  }, [selectedSign, loadHoroscope]);

  return {
    selectedSign,
    summary,
    scores,
    isLoading,
    selectSign: setSelectedSign,
  };
}
