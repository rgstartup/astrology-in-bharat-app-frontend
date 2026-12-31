import apiV2 from "@/api/apiV2";
import type { PersonalInfoApiPayload } from "../schema/personal-info.schema";

/**
 * Updates the expert's personal info section via `/expert/account/personal-info`.
 */
export async function updatePersonalInfoApi(payload: PersonalInfoApiPayload) {
  return apiV2.patch<Record<string, unknown>>("/expert/account/personal-info", payload);
}
