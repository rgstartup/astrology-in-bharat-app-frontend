import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/actions";
import type { IExpert, PaginationMeta } from "@repo/lib";
import { fetchExpertsClient } from "./fetch-experts-client";

export interface IFetchExpertsResponse {
  data: IExpert[];
  meta: PaginationMeta;
}

export { fetchExpertsClient };

/** Server-side expert list fetch (used by ExpertSliderList server component). */
export async function fetchExpertsServer(params: string) {
  return serverAPI.get<IExpert[]>(`${API_ROUTES.EXPERTS.LIST}?${params}`);
}

export default { fetchExpertsClient, fetchExpertsServer };
