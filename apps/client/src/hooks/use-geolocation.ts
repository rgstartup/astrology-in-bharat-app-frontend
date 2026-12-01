"use client";

import { useCallback, useEffect, useState } from "react";

import type {
  GeolocationResult,
  GeolocationSource,
} from "./ipapi";
import { fetchIpapiLocation } from "./ipapi";

/** Permission state for geolocation (browser API). */
export type GeolocationPermissionState = "granted" | "denied" | "prompt" | "unsupported";

/** Options for the geolocation hook. */
export interface UseGeolocationOptions {
  /** Enable high accuracy (GPS) mode. Default: true. */
  enableHighAccuracy?: boolean;
  /** Maximum time to wait for browser geolocation (ms). Default: 10000. */
  timeout?: number;
  /** Maximum age of cached position (ms). Default: 0. */
  maximumAge?: number;
  /** Fallback to freeipapi.com when browser geolocation fails. Default: true. */
  fallbackToIpapi?: boolean;
  /** Optional API key for freeipapi.com (higher rate limits). */
  ipapiApiKey?: string;
}

/** Return type of the useGeolocation hook. */
export interface UseGeolocationReturn {
  /** Current permission state (browser). */
  permissionState: GeolocationPermissionState;
  /** Whether a geolocation request is in progress. */
  isLoading: boolean;
  /** Error from the last request, if any. */
  error: Error | null;
  /** Request current geolocation. */
  getLocation: () => Promise<GeolocationResult>;
}

/** Check if we're in a browser environment. */
function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof navigator !== "undefined";
}

/** Query the browser permission state for geolocation. */
async function getPermissionState(): Promise<GeolocationPermissionState> {
  if (!isBrowser() || !navigator.permissions?.query) {
    return "unsupported";
  }
  try {
    const status = await navigator.permissions.query({ name: "geolocation" });
    return status.state as GeolocationPermissionState;
  } catch {
    return "unsupported";
  }
}

/** Get geolocation via browser API. */
async function getBrowserLocation(options: UseGeolocationOptions): Promise<GeolocationResult> {
  if (!isBrowser() || !navigator.geolocation) {
    throw new Error("Geolocation is not supported by this browser");
  }

  const { enableHighAccuracy = true, timeout = 10000, maximumAge = 0 } = options;

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          source: "browser",
        });
      },
      (error) => {
        let message: string;
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = "Location permission denied";
            break;
          case error.POSITION_UNAVAILABLE:
            message = "Location information is unavailable";
            break;
          case error.TIMEOUT:
            message = "Location request timed out";
            break;
          default:
            message = "An unknown geolocation error occurred";
        }
        reject(new Error(message));
      },
      { enableHighAccuracy, timeout, maximumAge },
    );
  });
}

/**
 * Hook for getting user geolocation with browser API first, then IP fallback.
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { getLocation, isLoading, error, permissionState } = useGeolocation({
 *     fallbackToIpapi: true,
 *   });
 *
 *   const handleClick = async () => {
 *     try {
 *       const location = await getLocation();
 *       console.log(location.latitude, location.longitude, location.source);
 *     } catch (err) {
 *       console.error("Failed to get location:", err);
 *     }
 *   };
 *
 *   return <button onClick={handleClick} disabled={isLoading}>Get Location</button>;
 * }
 * ```
 */
export function useGeolocation(options: UseGeolocationOptions = {}): UseGeolocationReturn {
  const { fallbackToIpapi = true } = options;

  const [permissionState, setPermissionState] = useState<GeolocationPermissionState>("prompt");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Initialize permission state on mount
  useEffect(() => {
    if (!isBrowser()) return;
    let active = true;
    void getPermissionState().then((state) => {
      if (active) {
        setPermissionState(state);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const getLocation = useCallback(async (): Promise<GeolocationResult> => {
    setIsLoading(true);
    setError(null);

    try {
      // Try browser geolocation first
      const browserResult = await getBrowserLocation(options);
      setPermissionState("granted");
      return browserResult;
    } catch (browserError) {
      // Browser geolocation failed
      const isPermissionDenied =
        browserError instanceof Error && browserError.message.includes("permission denied");

      if (isPermissionDenied) {
        setPermissionState("denied");
      }

      // Fallback to IP geolocation if enabled
      if (fallbackToIpapi) {
        try {
          const ipapiResult = await fetchIpapiLocation(options.ipapiApiKey);
          return ipapiResult;
        } catch (ipapiError) {
          const finalError =
            ipapiError instanceof Error ? ipapiError : new Error("IP geolocation failed");
          setError(finalError);
          throw finalError;
        }
      }

      // No fallback, throw the original browser error
      const finalError =
        browserError instanceof Error ? browserError : new Error("Geolocation failed");
      setError(finalError);
      throw finalError;
    } finally {
      setIsLoading(false);
    }
  }, [options, fallbackToIpapi]);

  return {
    permissionState,
    isLoading,
    error,
    getLocation,
  };
}
