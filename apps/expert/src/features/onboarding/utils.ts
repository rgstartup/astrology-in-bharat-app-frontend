"use client";

import apiV2 from "@/api/apiV2";
import { getOnboardingStatus } from "./api";
import type { OnboardingStatus } from "./types";

/** Post-login/register destination: first-run experts go to onboarding. */
export async function resolvePostAuthDestination(): Promise<string> {
  const result = await getOnboardingStatus();
  if (!result.ok || !result.data || result.data.onboarding_completed)
    return "/dashboard";
  return "/onboarding";
}
