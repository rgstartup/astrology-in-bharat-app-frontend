import apiV2 from "@/api/apiV2";
import type { EnvelopeResult } from "@repo/safe-fetch";

export interface UpdatePricingPayload {
  chat_price: number;
  call_price: number;
  video_call_price: string;
  report_price: number;
  horoscope_price: number;
  specialization: string;
  languages: string[];
}

export function updatePricingApi(
  payload: UpdatePricingPayload,
): Promise<EnvelopeResult<Record<string, unknown>>> {
  return apiV2.patch<Record<string, unknown>>(
    "/expert/account/pricing",
    payload,
  );
}
