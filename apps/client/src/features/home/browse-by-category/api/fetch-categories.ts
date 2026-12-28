import { serverAPI, API_ROUTES } from "@/actions/server-api";
import type { IConsultationTopic } from "@repo/lib";

/**
 * Fetches active consultation topics server-side for the home page
 * Browse by Topic section. Returns an empty array on failure so SSR
 * degrades gracefully without crashing the home route.
 */
export async function fetchConsultationTopicsServer(
  limit = 12,
): Promise<IConsultationTopic[]> {
  try {
    const result = await serverAPI.get<IConsultationTopic[]>(
      `${API_ROUTES.CONSULTATION.TOPICS}?limit=${limit}`,
    );

    if (!result.ok || !Array.isArray(result.data)) {
      return [];
    }

    return result.data
      .filter((topic) => topic.is_active)
      .sort((a, b) => a.sort_order - b.sort_order);
  } catch {
    return [];
  }
}

export default fetchConsultationTopicsServer;
