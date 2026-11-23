// "use server";

import { clientAPI, API_ROUTES } from "@/actions";
import type { Client, ClientWallet } from "@repo/lib";

export const AuthService = {
  logout: async () => {
    return clientAPI.post(API_ROUTES.AUTH.LOGOUT);
  },

  fetchProfile: async (serverHeaders?: HeadersInit) => {
    return clientAPI
      .extend({
        headers: {
          ...serverHeaders,
        },
      })
      .get<Client>(API_ROUTES.AUTH.ME);
  },

  fetchBalance: async () => {
    return clientAPI.get<ClientWallet>(API_ROUTES.WALLET.ROOT);
  },

  refreshToken: async () => {
    return clientAPI.post<{ accessToken: string; refreshToken: string }>(API_ROUTES.AUTH.REFRESH);
  },
};
