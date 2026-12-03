import { create } from "zustand";
import apiV2 from "@/api/apiV2";
import type { ExpertAccount } from "@repo/lib";

interface ManageServicesState {
  profile: ExpertAccount | null;
  loading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  updateService: (data: Partial<ExpertAccount>) => Promise<ExpertAccount | null>;
}

export const useManageServicesStore = create<ManageServicesState>((set) => ({
  profile: null,
  loading: false,
  error: null,

  fetch: async () => {
    set({ loading: true, error: null });
    try {
      const result = await apiV2.get<ExpertAccount>("/expert");
      if (result.ok) {
        set({ profile: result.data, loading: false, error: null });
      } else {
        set({ error: result.error.message, loading: false });
      }
    } catch (e) {
      set({ error: String(e), loading: false });
    }
  },

  updateService: async (data) => {
    try {
      const result = await apiV2.patch<ExpertAccount>("/expert", data);
      if (result.ok) {
        set((state) => ({
          profile: result.data ? { ...state.profile, ...result.data } : state.profile,
        }));
        return result.data;
      }
      return null;
    } catch (e) {
      set({ error: String(e) });
      return null;
    }
  },
}));
