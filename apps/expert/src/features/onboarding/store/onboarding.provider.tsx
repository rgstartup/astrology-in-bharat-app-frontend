"use client";

import { useRef, type ReactNode } from "react";
import type { StoreApi } from "zustand";
import {
  createOnboardingStore,
  OnboardingStoreContext,
  type OnboardingInitialData,
  type OnboardingWizardStore,
} from "./use-onboarding-store";

export interface OnboardingProviderProps {
  initialData: OnboardingInitialData;
  children: ReactNode;
}

/**
 * Provides a scoped Zustand store instance seeded with server-fetched data.
 */
export function OnboardingProvider({
  initialData,
  children,
}: OnboardingProviderProps) {
  const storeRef = useRef<StoreApi<OnboardingWizardStore> | null>(null);
  if (!storeRef.current) {
    storeRef.current = createOnboardingStore(initialData);
  }

  return (
    <OnboardingStoreContext.Provider value={storeRef.current}>
      {children}
    </OnboardingStoreContext.Provider>
  );
}
