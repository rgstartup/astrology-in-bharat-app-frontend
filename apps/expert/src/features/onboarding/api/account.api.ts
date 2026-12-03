import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import type { ExpertAccount, ProfessionItem, SpecializationItem } from "@repo/lib/contracts/expert/account-api";

/** Fetch the expert's account profile from /expert/account. */
export async function getAccount(): Promise<ExpertAccount | null> {
  const result = await apiV2.get<ExpertAccount>(
    API_ROUTES.ACCOUNT.ROOT,
  );
  if (!result.ok) return null;
  return result.data;
}

/** Fetch active professions for onboarding step 0. */
export async function getProfessions(): Promise<ProfessionItem[] | null> {
  const result = await apiV2.get<ProfessionItem[]>(
    API_ROUTES.PROFESSIONS.LIST,
  );
  if (!result.ok) return null;
  return result.data;
}

/** Fetch specializations available for the expert's professions. */
export async function getAvailableSpecializations(): Promise<
  SpecializationItem[] | null
> {
  const result = await apiV2.get<SpecializationItem[]>(
    API_ROUTES.SPECIALIZATIONS.AVAILABLE,
  );
  if (!result.ok) return null;
  return result.data;
}
