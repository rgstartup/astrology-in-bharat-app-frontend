import apiV2 from "@/api/apiV2";
import type { EnvelopeResult } from "@repo/safe-fetch";
import type { ApiError } from "@repo/safe-fetch";

export interface DashboardStats {
  total_chat_sessions: number;
  total_earnings: number;
  average_rating: number;
  total_reviews: number;
  wallet_balance: number;
  // New fields for Appointments page compatibility
  today_appointments?: number;
  completed_today?: number;
  expired_today?: number;
  today_earnings?: number;
  total_appointments?: number;
  total_completed?: number;
  total_expired?: number;
  trends: {
    sessions: string;
    earnings: string;
  };
}

/**
 * @deprecated Use {@link getDashboardStats} from {@link @/features/dashboard/api} instead.
 */
export const getDashboardStats = async (
  type: string = "monthly",
): Promise<[DashboardStats | null, ApiError | null]> => {
  const result: EnvelopeResult<DashboardStats> = await apiV2.get<DashboardStats>(`expert-dashboard/stats?type=${type}`);
  if (!result.ok) return [null, result.error];

  // apiV2 result returns the data directly (envelope already unwrapped)
  const data = result.data;

  return [
    {
      ...data, // Spread all raw data first (today_appointments, etc.)
      total_chat_sessions: data.total_chat_sessions || 0,
      total_earnings: data.total_earnings || data.today_earnings || 0,
      wallet_balance: data.wallet_balance || 0,
      average_rating: data.average_rating || 0,
      total_reviews: data.total_reviews || 0,
      trends: {
        sessions: data.trends?.sessions || "+0%",
        earnings: data.trends?.earnings || "+0%",
      },
    },
    null,
  ];
};

/**
 * @deprecated Use {@link getRecentAppointments} from {@link @/features/dashboard/api} instead.
 */
export const getRecentAppointments = async (): Promise<[any[] | null, ApiError | null]> => {
  const [
    pendingChatRes,
    completedChatRes,
    pendingCallRes,
    completedCallRes,
    pujaRes,
  ] = await Promise.all([
    apiV2.get<any>("/chat/sessions/appointments/pending"),
    apiV2.get<any>("/chat/sessions/appointments/completed"),
    apiV2.get<any>("/call/sessions/appointments/pending"),
    apiV2.get<any>("/call/sessions/appointments/completed"),
    apiV2.get<any>("/puja-appointments/expert"),
  ]);

  const extractData = (result: EnvelopeResult<any>) => {
    if (!result.ok) return [];
    const data = result.data?.data?.data || result.data?.data || result.data;
    return Array.isArray(data) ? data : [];
  };

  const allSessions = [
    ...extractData(pendingChatRes),
    ...extractData(completedChatRes),
    ...extractData(pendingCallRes),
    ...extractData(completedCallRes),
    ...extractData(pujaRes),
  ];

  // Deduplicate sessions by ID (Note: IDs might collide if chat and call use different sequences,
  // but usually they are unique across the system or we should prefix them)
  // To be safe, we can use a composite key or just rely on the fact that they are likely different.
  // If they are from different tables, IDs might collide. Let's use a unique identifier.
  const uniqueSessions = Array.from(
    new Map(
      allSessions.map((item) => {
        const typePrefix = (item as any).type ? "call" : "chat"; // Call sessions have a type (voice/video)
        return [`${typePrefix}_${item.id}`, item];
      }),
    ).values(),
  );

  // Sort by date (newest first)
  const sortedSessions = uniqueSessions.sort((a: any, b: any) => {
    const dateA = new Date(a.created_at || a.createdAt || a.start_time || 0).getTime();
    const dateB = new Date(b.created_at || b.createdAt || b.start_time || 0).getTime();
    return dateB - dateA;
  });

  return [sortedSessions.slice(0, 5), null];
};

/**
 * Compatibility wrapper for getRecentAppointments used by some components
 * that expect data directly instead of a tuple.
 */
export const getRecentSessions = async () => {
  const [sessions, error] = await getRecentAppointments();
  if (error) {
    console.error("Error fetching recent sessions:", error);
    return [];
  }
  return sessions || [];
};
