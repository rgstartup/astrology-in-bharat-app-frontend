"use client";

import { useCallback, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Box, Button } from "@mantine/core";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  RefreshCw,
} from "@repo/design/lucide";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useGeolocation } from "@/hooks/use-geolocation";
import classes from "./muhurat-page.module.css";

interface MuhuratControlsProps {
  dateIso: string;
  dateLabel: string;
  isToday: boolean;
  locationLabel: string;
}

const GEOLOCATION_OPTIONS = {
  fallbackToIpapi: true,
  ipapiTimeout: 5000,
  cacheTimeout: 1000 * 60 * 30,
} as const;

export function MuhuratControls({
  dateIso,
  dateLabel,
  isToday,
  locationLabel,
}: MuhuratControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { getLocation } = useGeolocation(GEOLOCATION_OPTIONS);
  const [isLocating, setIsLocating] = useState(false);

  const pushQuery = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (val === null) {
          next.delete(key);
        } else {
          next.set(key, val);
        }
      }
      const qs = next.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    },
    [pathname, router, searchParams],
  );

  const navigateDate = useCallback(
    (days: number) => {
      const target = new Date(dateIso);
      target.setDate(target.getDate() + days);
      const ymd = target.toISOString().slice(0, 10);
      pushQuery({ date: ymd });
    },
    [dateIso, pushQuery],
  );

  const handleToday = useCallback(() => {
    pushQuery({ date: null });
  }, [pushQuery]);

  const handleRefreshLocation = useCallback(async () => {
    if (isLocating) return;
    setIsLocating(true);
    try {
      const loc = await getLocation();
      pushQuery({
        lat: String(loc.latitude),
        lon: String(loc.longitude),
        city: loc.city ?? null,
      });
    } finally {
      setIsLocating(false);
    }
  }, [getLocation, isLocating, pushQuery]);

  return (
    <Box className={classes.heroControls}>
      <div className={classes.dateNav}>
        <button
          type="button"
          onClick={() => navigateDate(-1)}
          aria-label="Previous day"
          className={classes.navButton}
        >
          <ChevronLeft size={18} />
        </button>
        <Button
          variant={isToday ? "filled" : "light"}
          color="aibMaroon"
          size="compact-sm"
          onClick={handleToday}
          className={classes.todayButton}
        >
          Today
        </Button>
        <div className={classes.dateDisplay}>
          <Calendar size={16} className={classes.dateIcon} />
          <span className={classes.dateText}>{dateLabel}</span>
        </div>
        <button
          type="button"
          onClick={() => navigateDate(1)}
          aria-label="Next day"
          className={classes.navButton}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <button
        type="button"
        onClick={handleRefreshLocation}
        disabled={isLocating}
        aria-busy={isLocating}
        className={classes.locationButton}
      >
        <MapPin size={14} />
        <span>{locationLabel}</span>
        {isLocating && (
          <RefreshCw size={12} className={classes.refreshSpin} />
        )}
      </button>
    </Box>
  );
}
