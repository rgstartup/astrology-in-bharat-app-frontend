"use client";

import { useEffect, useState } from "react";
import { type IExpert } from "@repo/lib";
import { clientAPI } from "@/actions";
import { useAuthStore } from "@/store/authStore";
import type {
  ConsultationEndedPayload,
  ConsultationSessionSummary,
} from "@/realtime/types/consultation";
import type { RoomSessionStatus } from "./use-room-verdict";
import { buildSessionSummary } from "../application/consultation-billing";

type RoomSessionSummaryParams = {
  consultationId: number | string | null;
  expertData: IExpert;
  endedVerdict: ConsultationEndedPayload | null;
  sessionStatus: RoomSessionStatus;
  balance: number;
};

/**
 * Provides the authoritative backend-generated session summary for `SessionSummaryModal`.
 * Uses `endedVerdict.summary` from the `consultation:ended` socket event, falling back
 * to `GET /client/consultations/:id/summary` on page refresh of a completed room, and
 * syncs `authStore.balance` when `remainingBalance` is returned.
 *
 * @param params - Consultation ID, expert data, socket ended payload, room status, and wallet balance.
 * @returns Per-minute chat rate and mapped `sessionSummary`.
 */
export function useRoomSessionSummary({
  consultationId,
  expertData,
  endedVerdict,
  sessionStatus,
  balance,
}: RoomSessionSummaryParams) {
  const [fetchedSummary, setFetchedSummary] =
    useState<ConsultationSessionSummary | null>(null);

  const liveSummary = endedVerdict?.summary ?? null;

  useEffect(() => {
    if (liveSummary) {
      if (typeof liveSummary.remainingBalance === "number") {
        useAuthStore.getState().updateBalance(liveSummary.remainingBalance);
      }
      return;
    }

    if (consultationId == null || sessionStatus !== "completed" || fetchedSummary !== null) return;

    let cancelled = false;
    clientAPI
      .get<ConsultationSessionSummary>(
        `/client/consultations/${consultationId}/summary`,
      )
      .then((res) => {
        if (cancelled || !res.ok || !res.data) return;
        setFetchedSummary(res.data);
        if (typeof res.data.remainingBalance === "number") {
          useAuthStore.getState().updateBalance(res.data.remainingBalance);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [consultationId, liveSummary, sessionStatus, fetchedSummary]);

  const { chatRate, sessionSummary } = buildSessionSummary({
    expertData,
    endedVerdict,
    backendSummary: fetchedSummary,
    balance,
  });

  return { chatRate, sessionSummary };
}
