"use client";

import { createContext, useContext } from "react";
import { createStore, useStore, type StoreApi } from "zustand";
import type { OnboardingStatus } from "../types";
import type {
  ExpertAccount,
  ProfessionItem,
  SpecializationItem,
} from "@repo/lib/contracts/expert/account-api";

export const TOTAL_ONBOARDING_STEPS = 4;

export interface OnboardingInitialData {
  status: OnboardingStatus | null;
  account: ExpertAccount | null;
  professions: ProfessionItem[];
  specializations: SpecializationItem[];
}

export interface OnboardingWizardStore {
  status: OnboardingStatus | null;
  account: ExpertAccount | null;
  loading: boolean;
  error: unknown | null;

  step: number;
  totalSteps: number;
  skippedSteps: number[];
  submitting: boolean;
  skipping: boolean;

  professions: ProfessionItem[];
  selectedProfessions: string[];

  specializations: SpecializationItem[];
  selectedSpecializations: string[];

  fullName: string;
  gender: string;
  phone: string;
  aboutMe: string;
  avatarUrl: string | null;

  setStatus: (status: OnboardingStatus | null) => void;
  setAccount: (account: ExpertAccount | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: unknown | null) => void;

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  markStepCompleted: (stepIndex: number) => void;
  markStepSkipped: (stepIndex: number) => void;
  skipStep: () => boolean;
  setSubmitting: (submitting: boolean) => void;
  setSkipping: (skipping: boolean) => void;

  setProfessions: (professions: ProfessionItem[]) => void;
  toggleProfession: (slug: string) => void;

  setSpecializations: (specializations: SpecializationItem[]) => void;
  toggleSpecialization: (slug: string) => void;

  setFullName: (value: string) => void;
  setGender: (value: string) => void;
  setPhone: (value: string) => void;
  setAboutMe: (value: string) => void;
  setAvatarUrl: (url: string | null) => void;

  reset: () => void;
}

function deriveInitialProfile(account: ExpertAccount | null) {
  if (!account) {
    return { fullName: "", gender: "", phone: "", aboutMe: "", avatarUrl: null };
  }
  return {
    fullName: account.name ?? "",
    gender: account.gender ?? "",
    phone: account.phone ?? account.phone_number ?? "",
    aboutMe: account.about ?? "",
    avatarUrl: account.avatar_media?.url || account.avatar || null,
  };
}

export function createOnboardingStore(
  initial?: OnboardingInitialData,
): StoreApi<OnboardingWizardStore> {
  const profile = deriveInitialProfile(initial?.account ?? null);

  return createStore<OnboardingWizardStore>((set, get) => ({
    status: initial?.status ?? null,
    account: initial?.account ?? null,
    loading: false,
    error: null,

    step: 0,
    totalSteps: TOTAL_ONBOARDING_STEPS,
    skippedSteps: [],
    submitting: false,
    skipping: false,

    professions: initial?.professions ?? [],
    selectedProfessions: [],

    specializations: initial?.specializations ?? [],
    selectedSpecializations: [],

    fullName: profile.fullName,
    gender: profile.gender,
    phone: profile.phone,
    aboutMe: profile.aboutMe,
    avatarUrl: profile.avatarUrl,

    setStatus: (status) => set({ status }),
    setAccount: (account) => set({ account }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),

    setStep: (step) =>
      set({
        step: Math.max(0, Math.min(step, TOTAL_ONBOARDING_STEPS - 1)),
      }),
    nextStep: () =>
      set((state) => ({
        step: Math.min(state.step + 1, TOTAL_ONBOARDING_STEPS - 1),
      })),
    prevStep: () =>
      set((state) => ({
        step: Math.max(0, state.step - 1),
      })),
    markStepCompleted: (stepIndex) =>
      set((state) => ({
        skippedSteps: state.skippedSteps.filter((s) => s !== stepIndex),
      })),
    markStepSkipped: (stepIndex) =>
      set((state) => ({
        skippedSteps: state.skippedSteps.includes(stepIndex)
          ? state.skippedSteps
          : [...state.skippedSteps, stepIndex],
      })),
    skipStep: () => {
      const { step, skippedSteps } = get();
      const nextSkipped = skippedSteps.includes(step)
        ? skippedSteps
        : [...skippedSteps, step];
      const hasNext = step < TOTAL_ONBOARDING_STEPS - 1;
      set({
        totalSteps: TOTAL_ONBOARDING_STEPS,
        skippedSteps: nextSkipped,
        step: hasNext ? step + 1 : step,
      });
      return hasNext;
    },
    setSubmitting: (submitting) => set({ submitting }),
    setSkipping: (skipping) => set({ skipping }),

    setProfessions: (professions) => set({ professions }),
    toggleProfession: (slug) =>
      set((state) => ({
        selectedProfessions: state.selectedProfessions.includes(slug)
          ? state.selectedProfessions.filter((p) => p !== slug)
          : [...state.selectedProfessions, slug],
      })),

    setSpecializations: (specializations) => set({ specializations }),
    toggleSpecialization: (slug) =>
      set((state) => ({
        selectedSpecializations: state.selectedSpecializations.includes(slug)
          ? state.selectedSpecializations.filter((sid) => sid !== slug)
          : [...state.selectedSpecializations, slug],
      })),

    setFullName: (fullName) => set({ fullName }),
    setGender: (gender) => set({ gender }),
    setPhone: (phone) => set({ phone }),
    setAboutMe: (aboutMe) => set({ aboutMe }),
    setAvatarUrl: (avatarUrl) => set({ avatarUrl }),

    reset: () =>
      set({
        status: null,
        account: null,
        loading: false,
        error: null,
        step: 0,
        totalSteps: TOTAL_ONBOARDING_STEPS,
        skippedSteps: [],
        submitting: false,
        skipping: false,
        professions: [],
        selectedProfessions: [],
        specializations: [],
        selectedSpecializations: [],
        fullName: "",
        gender: "",
        phone: "",
        aboutMe: "",
        avatarUrl: null,
      }),
  }));
}

export const OnboardingStoreContext =
  createContext<StoreApi<OnboardingWizardStore> | null>(null);

export function useOnboardingStore(): OnboardingWizardStore;
export function useOnboardingStore<T>(
  selector: (state: OnboardingWizardStore) => T,
): T;
export function useOnboardingStore<T>(
  selector?: (state: OnboardingWizardStore) => T,
) {
  const store = useContext(OnboardingStoreContext);
  if (!store) {
    throw new Error(
      "useOnboardingStore must be used within an <OnboardingProvider>",
    );
  }
  return useStore(
    store,
    selector ?? ((state) => state as unknown as T),
  );
}
