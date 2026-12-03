import { create } from "zustand";
import apiV2 from "@/api/apiV2";
import type { EnvelopeResult } from "@repo/safe-fetch";
import type { ExpertAppointment } from "@repo/lib";

interface RecentAppointment {
  id: string | number;
  name: string;
  service: string;
  date: string;
  status: string;
  terminatedBy?: string | null;
}

interface RecentAppointmentsState {
  data: RecentAppointment[];
  search: string;
  loading: boolean;
  error: string | null;
  fetch: (search: string) => Promise<void>;
}

export const useRecentAppointmentsStore = create<RecentAppointmentsState>(
  (set) => ({
    data: [],
    search: "",
    loading: false,
    error: null,

    fetch: async (search) => {
      set({ loading: true, error: null, search });
      try {
        const [
          pendingChatRes,
          completedChatRes,
          pendingCallRes,
          completedCallRes,
          pujaRes,
        ] = await Promise.all([
          apiV2.get<ExpertAppointment[]>("/chat/sessions/appointments/pending"),
          apiV2.get<ExpertAppointment[]>("/chat/sessions/appointments/completed"),
          apiV2.get<ExpertAppointment[]>("/call/sessions/appointments/pending"),
          apiV2.get<ExpertAppointment[]>("/call/sessions/appointments/completed"),
          apiV2.get<ExpertAppointment[]>("/puja-appointments/expert"),
        ]);

        const extractData = (result: EnvelopeResult<ExpertAppointment[]>) => {
          if (!result.ok) return [];
          return Array.isArray(result.data) ? result.data : [];
        };

        const allSessions = [
          ...extractData(pendingChatRes),
          ...extractData(completedChatRes),
          ...extractData(pendingCallRes),
          ...extractData(completedCallRes),
          ...extractData(pujaRes),
        ];

        const uniqueSessions = Array.from(
          new Map(
            allSessions.map((item) => {
              const typePrefix = item.type ? "call" : "chat";
              return [`${typePrefix}_${item.id}`, item];
            }),
          ).values(),
        );

        const sortedSessions = uniqueSessions.sort((a, b) => {
          const dateA = new Date(
            a.created_at || a.createdAt || a.start_time || 0,
          ).getTime();
          const dateB = new Date(
            b.created_at || b.createdAt || b.start_time || 0,
          ).getTime();
          return dateB - dateA;
        });

        const data = sortedSessions.slice(0, 20).map((s) => ({
          id: s.id,
          name:
            s.user?.name ||
            s.client?.user?.name ||
            s.client?.name ||
            "Client",
          service: (s.type ||
            s.session_type ||
            (s.puja_name ? "Puja" : "Consultation")).toString().replace("_", " "),
          date: s.created_at || s.createdAt || new Date().toISOString(),
          status: s.status || "pending",
          terminatedBy: s.terminated_by || s.terminatedBy,
        }));

        set({ data, loading: false, error: null });
      } catch (e) {
        set({ error: String(e), loading: false });
      }
    },
  }),
);
