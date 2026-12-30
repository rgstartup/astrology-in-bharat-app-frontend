import { cookies } from "next/headers";
import { createSafeFetchEnvelopeInstance } from "@repo/safe-fetch";

const baseUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL!;

/**
 * Server-only API instance that automatically forwards HTTP-only cookies
 * (accessToken/refreshToken) on every request. Do NOT import this in
 * client components — it depends on `next/headers`.
 */
export const serverAPI = createSafeFetchEnvelopeInstance({
  baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
  credentials: "include",
  timeoutMs: 100 * 1000,
  async onRequest(_url: string, fetchInit: RequestInit) {
    try {
      const cookieStore = await cookies();
      const headers = fetchInit.headers
        ? new Headers(fetchInit.headers)
        : new Headers();
      headers.set("Cookie", cookieStore.toString());
      fetchInit.headers = headers;
    } catch {
      // Not in a server context
    }
  },
});
