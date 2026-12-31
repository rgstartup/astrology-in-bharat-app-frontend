"use client";

import { useState, useEffect, useRef } from "react";
import { SegmentedControl } from "@mantine/core";
import { useListState } from "@mantine/hooks";
import { notifications } from "@repo/design/mantine";
import { useAuthStore } from "@/store/useAuthStore";
import { SummaryModal } from "@/components/common/SummaryModal";
import { ChatRoomHeader } from "./components/header";
import { ChatMessageArea } from "./components/message-area";
import { ChatComposer } from "./components/composer";
import { ChatImagePreviewDialog } from "./components/modals";
import {
  SessionClientDossier,
  SessionAstrologerTools,
  workspaceStyles,
} from "./components/workspace";
import {
  addQuickQuestion,
  getSessionDossier,
  listQuickQuestions,
  removeQuickQuestion,
  type ExpertSessionDossier,
  type QuickQuestionItem,
} from "./api/session-workspace.api";
import { useChatRoomSession } from "./hooks/use-chat-room-session";
import { useChatRoomComposer } from "./hooks/use-chat-room-composer";
import { useConsultation } from "@/realtime/hooks/use-consultation";
import { useVoiceSession } from "@/realtime/hooks/use-voice-session";
import { useConsultationMedia } from "@/realtime/hooks/use-consultation-media";
import { MediaControlProvider } from "@/realtime/hooks/media-control.provider";
import { ExpertSessionDock } from "@/features/consultation/session";
import type {
  ClientIntakeProfile,
  ExpertConsultationMetrics,
  ExpertSessionKind,
  ExpertSessionPhase,
} from "@/features/consultation/session";
import type { ConsultationMode } from "@/realtime/types/consultation";

interface ChatRoomContentProps {
  sessionId: string;
  newFlowId: number | null;
  mode?: ConsultationMode;
}

function QuickQuestionChipStrip({
  questions,
  onSelect,
}: {
  questions: QuickQuestionItem[];
  onSelect: (text: string) => void;
}) {
  if (questions.length === 0) return null;

  return (
    <div className={workspaceStyles.quickQuestionStrip} aria-label="Quick questions">
      {questions.map((item) => (
        <button
          key={item.id}
          type="button"
          className={workspaceStyles.quickQuestionChip}
          onClick={() => onSelect(item.question)}
        >
          {item.question}
        </button>
      ))}
    </div>
  );
}

export function ChatRoomContent({
  sessionId,
  newFlowId,
  mode: modeProp,
}: ChatRoomContentProps) {
  const { user } = useAuthStore();
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  // Resolve consultation mode: the live state wins, so a client that continues
  // a voice call over chat flips the expert UI to chat as well.
  const { state: consultationState } = useConsultation(newFlowId, sessionId != null ? Number(sessionId) : null);
  const mode: ConsultationMode = consultationState?.mode ?? modeProp ?? "chat";
  const isVoiceMode = mode === "voice" || mode === "video";

  const {
    messages,
    setMessages,
    sessionStatus,
    timeLeft,
    elapsedTime,
    clientName,
    clientAvatar,
    typingStatus,
    isActivating,
    showSummary,
    summaryData,
    messagesEndRef,
    sendLiveMessage,
    sendLiveTyping,
    handleActivate,
    handleEndChat,
    paused,
    pauseWaitSeconds,
    voiceToken,
  } = useChatRoomSession(sessionId, newFlowId, mode);

  const {
    inputValue,
    setInputValue,
    uploading,
    uploadProgress,
    pendingAttachment,
    removePendingAttachment,
    fileInputRef,
    handleInputTyping,
    handleSendMessage,
    handleFileUpload,
  } = useChatRoomComposer({
    sessionId,
    newFlowId,
    setMessages,
    sendLiveMessage,
    sendLiveTyping,
  });

  const parsedSummaryData = (
    summaryData as {
      split?: { totalAmount: number; platformFee: number; expertShare: number };
    }
  )?.split;

  // Mic gate: verified in waiting modal prior to room entrance
  const [micConfirmed, setMicConfirmed] = useState(true);

  // Bilateral media readiness: local side reports ready after local Agora join;
  // peer readiness arrives via consultation:media_ready broadcast.
  const media = useConsultationMedia({
    consultationId: newFlowId,
    actorType: "expert",
  });

  // Voice session: join Agora when entering voice mode with a token, only after
  // the user has confirmed microphone access.
  const voice = useVoiceSession();
  const {
    active: voiceActive,
    busy: voiceBusy,
    join: voiceJoin,
    leave: voiceLeave,
    error: voiceError,
    clearError: voiceClearError,
  } = voice;
  const expertId = user?.id;
  const identity =
    expertId != null && newFlowId != null
      ? `expert_${expertId}_consult_${newFlowId}`
      : null;

  useEffect(() => {
    console.info("[ExpertVoice] room join eligibility", {
      consultationId: newFlowId,
      isVoiceMode,
      sessionStatus,
      voiceActive,
      voiceBusy,
      hasIdentity: identity !== null,
      micConfirmed,
      hasToken: Boolean(voiceToken?.token),
      channelName: voiceToken?.channelName ?? null,
    });
  }, [
    newFlowId,
    isVoiceMode,
    sessionStatus,
    voiceActive,
    voiceBusy,
    identity,
    micConfirmed,
    voiceToken?.token,
    voiceToken?.channelName,
  ]);

  useEffect(() => {
    const snapshot = voice.snapshot;
    console.info("[ExpertVoice] RTC snapshot", {
      consultationId: newFlowId,
      active: voiceActive,
      busy: voiceBusy,
      error: voiceError,
      phase: snapshot?.phase ?? null,
      roomName: snapshot?.roomName ?? null,
      participants: snapshot?.participants.map((participant) => ({
        identity: participant.identity,
        isLocal: participant.isLocal,
        audioEnabled: participant.audioEnabled,
      })) ?? [],
      microphoneEnabled: snapshot?.localMedia.microphoneEnabled ?? false,
    });
  }, [newFlowId, voiceActive, voiceBusy, voiceError, voice.snapshot]);

  useEffect(() => {
    if (
      sessionStatus === "completed" ||
      consultationState?.state === "completed"
    ) return;
    if (paused && (paused.reason === "billing_hold" || paused.reason === "insufficient_balance")) return;
    if (!isVoiceMode) return;
    if (voiceActive || voiceBusy) return;
    if (!identity) return;
    if (!newFlowId) return;
    if (!micConfirmed) return;
    const flowId = newFlowId;
    console.info("[ExpertVoice] requesting Agora join", {
      consultationId: flowId,
      identity,
      roomName: voiceToken?.channelName ?? `consultation:voice:${flowId}`,
    });
    void voiceJoin(flowId, identity, voiceToken, () => {
      console.info("[ExpertVoice] Agora join succeeded", {
        consultationId: flowId,
        roomName: voiceToken?.channelName ?? `consultation:voice:${flowId}`,
      });
      media.setLocalReady();
    });
  }, [
    isVoiceMode,
    consultationState?.state,
    paused,
    sessionStatus,
    voiceActive,
    voiceBusy,
    voiceJoin,
    identity,
    voiceToken,
    newFlowId,
    micConfirmed,
    media,
  ]);

  useEffect(() => {
    if (voiceError) {
      console.error("[ExpertVoice] Agora join failed", {
        consultationId: newFlowId,
        error: voiceError,
      });
      notifications.show({ message: voiceError, color: "red" });
      voiceClearError();
    }
  }, [voiceError, voiceClearError, newFlowId]);

  // Leave the Agora RTC session when the consultation ends, or when the client
  // continues the consultation over chat, so the SDK does not keep running.
  const hasLeftVoiceRef = useRef(false);
  useEffect(() => {
    const shouldLeave =
      sessionStatus === "completed" ||
      consultationState?.state === "completed" ||
      !isVoiceMode;
    if (shouldLeave) {
      if (!hasLeftVoiceRef.current) {
        hasLeftVoiceRef.current = true;
        void voiceLeave().catch(() => undefined);
      }
    } else {
      hasLeftVoiceRef.current = false;
    }
  }, [sessionStatus, consultationState?.state, isVoiceMode, voiceLeave]);

  const resolvedRatePerMinute = consultationState?.ratePerMinute || 30;
  const dockKind: ExpertSessionKind = mode === "video" ? "video" : "voice";
  const remainingSeconds = timeLeft > 0 ? timeLeft : undefined;

  const [dossier, setDossier] = useState<ExpertSessionDossier | null>(null);
  const [dossierLoading, setDossierLoading] = useState(false);
  const [quickQuestions, qqHandlers] = useListState<QuickQuestionItem>([]);
  const [mobileTab, setMobileTab] = useState<"client" | "chat" | "tools">("chat");

  useEffect(() => {
    let cancelled = false;
    void listQuickQuestions().then((res) => {
      if (!cancelled && res.ok && res.data) {
        qqHandlers.setState(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (newFlowId == null) return;
    let cancelled = false;
    setDossierLoading(true);
    void getSessionDossier(newFlowId).then((res) => {
      if (cancelled) return;
      setDossierLoading(false);
      if (res.ok && res.data) {
        setDossier(res.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [newFlowId]);

  const handleInsertQuickQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    setInputValue((prev) => (prev.trim() ? `${prev.trimEnd()} ${trimmed}` : trimmed));
    setMobileTab("chat");
  };

  const handleAddQuickQuestion = async (questionText: string): Promise<boolean> => {
    const res = await addQuickQuestion(questionText);
    if (!res.ok || !res.data) {
      notifications.show({ message: "Failed to add quick question", color: "red" });
      return false;
    }
    const added = res.data;
    if (!quickQuestions.some((q) => q.id === added.id)) {
      qqHandlers.append(added);
    }
    return true;
  };

  const handleRemoveQuickQuestion = async (id: number) => {
    const res = await removeQuickQuestion(id);
    if (!res.ok) {
      notifications.show({ message: "Failed to remove quick question", color: "red" });
      return;
    }
    qqHandlers.filter((q) => q.id !== id);
  };

  const leftColumnClass = [
    workspaceStyles.panelColumn,
    workspaceStyles.leftColumn,
    mobileTab === "client" ? workspaceStyles.panelColumnVisible : "",
  ]
    .filter(Boolean)
    .join(" ");

  const centerColumnClass = [
    workspaceStyles.centerColumn,
    mobileTab !== "chat" ? workspaceStyles.centerColumnHidden : "",
  ]
    .filter(Boolean)
    .join(" ");

  const rightColumnClass = [
    workspaceStyles.panelColumn,
    workspaceStyles.rightColumn,
    mobileTab === "tools" ? workspaceStyles.panelColumnVisible : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={workspaceStyles.workspaceShell}>
      <div className={workspaceStyles.mobileTabsBar}>
        <SegmentedControl
          fullWidth
          size="xs"
          radius="xl"
          color="orange"
          value={mobileTab}
          onChange={(val) => setMobileTab(val as "client" | "chat" | "tools")}
          data={[
            { label: "Client", value: "client" },
            { label: "Chat", value: "chat" },
            { label: "Notes", value: "tools" },
          ]}
        />
      </div>

      <div className={workspaceStyles.workspaceGrid}>
        <aside aria-label="Client context and Vedic details" className={leftColumnClass}>
          <SessionClientDossier
            dossier={dossier}
            loading={dossierLoading}
            fallbackName={clientName}
            fallbackAvatar={clientAvatar}
          />
        </aside>

        <section aria-label="Consultation room" className={centerColumnClass}>
          <ChatRoomHeader
            clientName={clientName}
            clientAvatar={clientAvatar}
            sessionStatus={sessionStatus}
            elapsedTime={elapsedTime}
            timeLeft={timeLeft}
            isActivating={isActivating}
            isNewFlow={newFlowId != null}
            onActivate={handleActivate}
            onEndChat={handleEndChat}
          />

          {isVoiceMode && (
            <MediaControlProvider consultationId={newFlowId ?? null}>
              <ExpertSessionDock
                client={{
                  name: clientName || "Client",
                  avatar: clientAvatar ?? undefined,
                }}
                kind={dockKind}
                phase={(voice.voicePhase ?? "connecting") as ExpertSessionPhase}
                metrics={{
                  elapsedSeconds: elapsedTime,
                  remainingSeconds,
                  ratePerMinute: resolvedRatePerMinute,
                }}
                muted={voice.muted}
                onToggleMute={voice.toggleMic}
                speakerMuted={voice.speakerMuted}
                onToggleSpeaker={voice.toggleSpeaker}
                onEndCall={handleEndChat}
              />
            </MediaControlProvider>
          )}

          {paused && pauseWaitSeconds !== null && (
            <div className="flex items-center justify-center gap-2 border-b border-[#C5C0B1] bg-[#FFF4EF] px-4 py-2 font-sans text-sm text-[#605D52]">
              <span>Client balance exhausted — chat paused.</span>
              <span className="font-semibold text-[#201515]">
                Waiting for recharge: {Math.floor(pauseWaitSeconds / 60)}:
                {String(pauseWaitSeconds % 60).padStart(2, "0")}
              </span>
            </div>
          )}

          <ChatMessageArea
            messages={messages}
            sessionStatus={sessionStatus}
            isNewFlow={newFlowId != null}
            clientName={clientName}
            clientAvatar={clientAvatar}
            expertAvatar={user?.profilePic || user?.avatar}
            expertName={user?.name || "Expert"}
            typingStatus={typingStatus}
            messagesEndRef={messagesEndRef}
            onPreviewImage={(url) => setPreviewImageUrl(url)}
          />

          {sessionStatus !== "completed" && (
            <QuickQuestionChipStrip
              questions={quickQuestions}
              onSelect={handleInsertQuickQuestion}
            />
          )}

          <ChatComposer
            inputValue={inputValue}
            onInputChange={setInputValue}
            onInputTyping={handleInputTyping}
            onSendMessage={handleSendMessage}
            onFileUpload={handleFileUpload}
            fileInputRef={fileInputRef}
            uploading={uploading}
            uploadProgress={uploadProgress}
            pendingAttachment={pendingAttachment}
            onRemoveAttachment={removePendingAttachment}
            sessionStatus={sessionStatus}
          />
        </section>

        <aside aria-label="Notes, tags, and quick questions" className={rightColumnClass}>
          <SessionAstrologerTools
            consultationId={newFlowId}
            initialNote={dossier?.notes.note ?? ""}
            initialEntries={dossier?.notes.entries ?? []}
            initialTags={dossier?.notes.tags ?? []}
            quickQuestions={quickQuestions}
            onInsertQuickQuestion={handleInsertQuickQuestion}
            onAddQuickQuestion={handleAddQuickQuestion}
            onRemoveQuickQuestion={handleRemoveQuickQuestion}
          />
        </aside>
      </div>

      <ChatImagePreviewDialog
        previewImageUrl={previewImageUrl}
        onClose={() => setPreviewImageUrl(null)}
      />

      {showSummary && parsedSummaryData && (
        <SummaryModal
          isOpen={showSummary}
          data={parsedSummaryData}
          title={
            isVoiceMode ? "Voice Consultation Ended" : "Chat Consultation Ended"
          }
        />
      )}
    </div>
  );
}
