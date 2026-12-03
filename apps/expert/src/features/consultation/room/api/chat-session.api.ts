"use client";

import apiV2 from "@/api/apiV2";
import type { ChatMessage, ChatSessionData } from "../types";

/** Fetch a legacy chat session (status, client info, timers). */
export async function getChatSession(sessionId: string) {
  return apiV2.get<ChatSessionData>(
    `/chat/session/${sessionId}?_t=${Date.now()}`,
  );
}

/** Fetch message history for a legacy chat session. */
export async function getChatHistory(sessionId: string) {
  return apiV2.get<ChatMessage[]>(`/chat/history/${sessionId}`);
}

/** Activate a legacy chat session. */
export async function activateChatSession(sessionId: string) {
  return apiV2.post(`/chat/activate/${sessionId}`);
}
