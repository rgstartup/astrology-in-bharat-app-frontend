import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import type { OnboardingStatus } from "../types";

export async function getOnboardingStatus(): Promise<{
  ok: boolean;
  data?: OnboardingStatus;
  error?: unknown;
}> {
  const result = await apiV2.get<OnboardingStatus>(
    API_ROUTES.ONBOARDING.STATUS,
  );
  if (!result.ok) return { ok: false, error: result.error };
  return { ok: true, data: result.data };
}

export async function completeOnboarding(): Promise<{
  ok: boolean;
  error?: unknown;
}> {
  const result = await apiV2.post<OnboardingStatus>(
    API_ROUTES.ONBOARDING.COMPLETE,
  );
  if (!result.ok) return { ok: false, error: result.error };
  return { ok: true };
}
