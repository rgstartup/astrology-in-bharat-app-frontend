import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import type {
  ExpertAccount,
  ProfessionItem,
  SpecializationItem,
} from "@repo/lib/contracts/expert/account-api";

/** Fetch the expert's account profile from /expert/account. */
export async function getAccount(): Promise<ExpertAccount | null> {
  const result = await apiV2.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT);
  if (!result.ok) return null;
  return result.data;
}

/** Fetch active professions from the global taxonomy catalog. */
export async function getProfessions(): Promise<ProfessionItem[] | null> {
  const result = await apiV2.get<ProfessionItem[]>(API_ROUTES.PROFESSIONS.LIST);
  if (!result.ok) return null;
  return Array.isArray(result.data) ? result.data : null;
}

/** Add a new profession title to taxonomy.professions (returns existing if slug matches). */
export async function createProfession(
  title: string,
): Promise<{ ok: boolean; data?: ProfessionItem; error?: string }> {
  const result = await apiV2.post<ProfessionItem>(API_ROUTES.PROFESSIONS.CREATE, {
    title: title.trim(),
  });
  if (!result.ok) {
    return {
      ok: false,
      error: result.error?.message || "Failed to add profession",
    };
  }
  return { ok: true, data: result.data };
}

/** Fetch all active specializations from the public taxonomy catalog. */
export async function getAllSpecializations(): Promise<
  SpecializationItem[] | null
> {
  const result = await apiV2.get<SpecializationItem[]>(
    API_ROUTES.SPECIALIZATIONS.LIST,
  );
  if (!result.ok) return null;
  return Array.isArray(result.data) ? result.data : null;
}

/** Add a new specialization title to taxonomy.specializations (returns existing if slug matches). */
export async function createSpecialization(
  title: string,
): Promise<{ ok: boolean; data?: SpecializationItem; error?: string }> {
  const result = await apiV2.post<SpecializationItem>(
    API_ROUTES.SPECIALIZATIONS.CREATE,
    { title: title.trim() },
  );
  if (!result.ok) {
    return {
      ok: false,
      error: result.error?.message || "Failed to add specialization",
    };
  }
  return { ok: true, data: result.data };
}

/** Fetch specializations available for the expert's professions. */
export async function getAvailableSpecializations(): Promise<
  SpecializationItem[] | null
> {
  const result = await apiV2.get<SpecializationItem[]>(
    API_ROUTES.SPECIALIZATIONS.AVAILABLE,
  );
  if (!result.ok) return null;
  return Array.isArray(result.data) ? result.data : null;
}
