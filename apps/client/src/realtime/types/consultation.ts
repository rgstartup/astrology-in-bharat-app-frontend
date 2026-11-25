export interface ConsultationRoomsResult {
  consultationId: number;
  room: unknown;
}

export type ConsultationMode = "chat" | "voice" | "video";
export type ConsultationState = "requested" | "accepted" | "active" | "paused" | "budget_hold" | "reconnecting" | "completed" | "rejected" | "cancelled" | "expired";

export type ConsultationStateBaseState = Exclude<
  ConsultationState,
  "budget_hold" | "paused"
>;

export interface ConsultationStateCommon {
  consultationId: number;
  sessionId?: number | null;
  mode: ConsultationMode;
  reason?: string;
  startedAt?: string | null;
  elapsedSeconds?: number;
  maxMinutes?: number;
  ratePerMinute?: number;
  timestamp: string;
  token?: string;
  tokenExpiresAt?: string;
  channelName?: string;
}

export interface ConsultationStateBudgetHoldPayload extends ConsultationStateCommon {
  state: "budget_hold";
  reason: "insufficient_balance";
  graceDeadline: string;
  graceDurationSeconds: number;
  rechargeRequired?: boolean;
  minRechargeAmount?: number;
  waitingForClient?: boolean;
}

export interface ConsultationStatePausedPayload extends ConsultationStateCommon {
  state: "paused";
  elapsedSeconds: number;
  consumedAmount: number;
  maxMinutes: number;
  pauseExpiresInSec: number;
}

export interface ConsultationStateBasePayload extends ConsultationStateCommon {
  state: ConsultationStateBaseState;
}

export type ConsultationStatePayload =
  | ConsultationStateBudgetHoldPayload
  | ConsultationStatePausedPayload
  | ConsultationStateBasePayload;

export interface ConsultationSessionSummary {
  status: "completed" | "cancelled" | "expired" | "terminated";
  reason: string;
  durationSeconds: number;
  durationMinutes: number;
  ratePerMinute: number;
  grossAmount: number;
  promotionalDiscount: number;
  consumedPromotionalSeconds: number;
  isFree: boolean;
  freeMinutes: number;
  amountDeducted: number;
  payableAmount: number;
  remainingBalance?: number;
  currency: string;
}

export interface ConsultationEndedPayload {
  consultationId: number;
  sessionId?: number | null;
  mode: ConsultationMode;
  endedBy: string;
  reason: string;
  totalDurationSeconds?: number;
  summary?: ConsultationSessionSummary;
  timestamp: string;
}

export interface ConsultationActionAck {
  status: string;
  consultationId: number;
  /** New chat session id (voice/video -> chat switch). */
  sessionId?: number | null;
  payload?: ConsultationStatePayload | ConsultationEndedPayload;
  message?: string;
  /** Accept-time Agora voice token (voice/video), returned on accept. */
  token?: string;
  tokenExpiresAt?: string;
  channelName?: string;
}

export interface ConsultationBudgetHoldPayload {
  consultationId: number;
  sessionId?: number | null;
  mode: ConsultationMode;
  state: "budget_hold";
  reason: "insufficient_balance";
  graceDeadline: string;
  graceDurationSeconds: number;
  rechargeRequired?: boolean;
  minRechargeAmount?: number;
  waitingForClient?: boolean;
  timestamp: string;
}

export interface ConsultationBudgetTickPayload {
  consultationId: number;
  sessionId?: number | null;
  mode: ConsultationMode;
  remainingSeconds: number;
  elapsedSeconds: number;
  maxMinutes: number;
  ratePerMinute: number;
  timestamp: string;
  startedAt?: string | null;
  baseSeconds?: number | null;
}

export interface ConsultationBudgetWarningPayload {
  consultationId: number;
  sessionId?: number | null;
  mode: ConsultationMode;
  remainingSeconds: number;
  message?: string;
  timestamp: string;
}

export interface ConsultationMediaReadyPayload {
  consultationId: number;
  actorType: "client" | "expert";
  actorId: number;
  clientReady: boolean;
  expertReady: boolean;
  bothReady: boolean;
  timestamp: string;
}
