import type { IExpert } from "@repo/lib";
import { API_ROUTES, clientAPI } from "@/actions";

/**
 * Client-side expert list fetch (safe for Client Components; no `next/headers`).
 */
export async function fetchExpertsClient(query: string) {
  return clientAPI.get<IExpert[]>(`${API_ROUTES.EXPERTS.LIST}?${query}`);
}
