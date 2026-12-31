"use client";

import { createContext, useContext } from "react";
import { createStore, useStore, type StoreApi } from "zustand";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import type { OnboardingStatus } from "@/features/onboarding/types";
import type { PayoutAccountLink } from "@/features/payout-accounts/api";

export interface SettingsInitialData {
  account: ExpertAccount | null;
  onboardingStatus: OnboardingStatus | null;
  payoutAccounts: PayoutAccountLink[];
}

export interface SettingsStoreState extends SettingsInitialData {
  setAccount: (account: ExpertAccount | null) => void;
  patchAccount: (partial: Partial<ExpertAccount>) => void;
  setOnboardingStatus: (status: OnboardingStatus | null) => void;
  setPayoutAccounts: (accounts: PayoutAccountLink[]) => void;
}

export const SettingsStoreContext =
  createContext<StoreApi<SettingsStoreState> | null>(null);

export function createSettingsStore(initialData: SettingsInitialData) {
  return createStore<SettingsStoreState>((set) => ({
    account: initialData.account,
    onboardingStatus: initialData.onboardingStatus,
    payoutAccounts: initialData.payoutAccounts,
    setAccount: (account) => set({ account }),
    patchAccount: (partial) =>
      set((state) => ({
        account: state.account ? { ...state.account, ...partial } : state.account,
      })),
    setOnboardingStatus: (onboardingStatus) => set({ onboardingStatus }),
    setPayoutAccounts: (payoutAccounts) => set({ payoutAccounts }),
  }));
}

/**
 * Selects a slice from the scoped Settings store wrapped by `SettingsProvider`.
 */
export function useSettingsStore<T>(
  selector: (state: SettingsStoreState) => T,
): T {
  const store = useContext(SettingsStoreContext);
  if (!store) {
    throw new Error("useSettingsStore must be used within SettingsProvider");
  }
  return useStore(store, selector);
}
