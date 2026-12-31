"use client";

import { useRef, type ReactNode } from "react";
import type { StoreApi } from "zustand";
import {
  createSettingsStore,
  SettingsStoreContext,
  type SettingsInitialData,
  type SettingsStoreState,
} from "./use-settings-store";

export interface SettingsProviderProps {
  initialData: SettingsInitialData;
  children: ReactNode;
}

/**
 * Provides a scoped Zustand store instance seeded with server-fetched
 * settings data for `/dashboard/settings/*`.
 */
export function SettingsProvider({
  initialData,
  children,
}: SettingsProviderProps) {
  const storeRef = useRef<StoreApi<SettingsStoreState> | null>(null);
  if (!storeRef.current) {
    storeRef.current = createSettingsStore(initialData);
  }

  return (
    <SettingsStoreContext.Provider value={storeRef.current}>
      {children}
    </SettingsStoreContext.Provider>
  );
}
