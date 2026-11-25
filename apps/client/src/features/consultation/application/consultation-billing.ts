import { type IExpert } from "@repo/lib";
import type { ChatSession } from "@/lib/types";
import type {
  ConsultationEndedPayload,
  ConsultationSessionSummary,
} from "@/realtime/types/consultation";
import { resolveChatRate } from "@/lib/pricing";

/**
 * Normalizes backend end reasons into client summary keys.
 *
 * @param reason - Raw reason string from socket or server.
 * @returns Clean reason token.
 */
export function normalizeEndReason(
  reason: string | undefined,
): string | undefined {
  if (!reason) return undefined;
  if (reason === "balance_exhausted") return "insufficient_balance";
  return reason;
}

type BuildSessionSummaryParams = {
  expertData: IExpert;
  endedVerdict: ConsultationEndedPayload | null;
  backendSummary: ConsultationSessionSummary | null;
  balance: number;
};

/**
 * Maps the authoritative backend `ConsultationSessionSummary` into the
 * `ChatSession` shape consumed by `SessionSummaryModal` and `BillingBreakdown`.
 *
 * @param params - Expert data, socket ended payload, backend summary, and fallback balance.
 * @returns Chat rate and mapped session summary (null if session has not ended).
 */
export function buildSessionSummary({
  expertData,
  endedVerdict,
  backendSummary,
  balance,
}: BuildSessionSummaryParams): {
  chatRate: number;
  sessionSummary: ChatSession | null;
} {
  const chatRate = resolveChatRate(expertData);
  const summary = endedVerdict?.summary ?? backendSummary;

  if (!endedVerdict && !summary) {
    return { chatRate, sessionSummary: null };
  }

  const reason = normalizeEndReason(summary?.reason ?? endedVerdict?.reason);
  const durationSeconds =
    summary?.durationSeconds ?? endedVerdict?.totalDurationSeconds ?? 0;
  const durationMinutes =
    summary?.durationMinutes ??
    (durationSeconds > 0 ? durationSeconds / 60 : 0);
  const ratePerMinute = summary?.ratePerMinute ?? chatRate;
  const amountDeducted = summary?.amountDeducted ?? 0;
  const remainingBalance = summary?.remainingBalance ?? balance;

  return {
    chatRate,
    sessionSummary: {
      status: summary?.status ?? "completed",
      reason,
      duration_seconds: durationSeconds,
      durationMins: durationMinutes,
      pricePerMinute: ratePerMinute,
      price_per_minute: ratePerMinute,
      totalCost: amountDeducted,
      total_cost: amountDeducted,
      promotionalDiscount: summary?.promotionalDiscount ?? 0,
      grossAmount: summary?.grossAmount ?? amountDeducted,
      remainingBalance,
      isFree: summary?.isFree ?? false,
      is_free: summary?.isFree ?? false,
      freeMinutes: summary?.freeMinutes ?? 0,
    } as unknown as ChatSession,
  };
}
