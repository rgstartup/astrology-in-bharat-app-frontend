import { Button } from "@mantine/core";
import { AlertCircle, Power } from "@repo/design/lucide";
import type { ChatSessionStatus } from "../../types";

interface ChatHeaderActionsProps {
  sessionStatus: ChatSessionStatus;
  isActivating: boolean;
  /** New-flow rooms start via accept + join — the legacy Start button stays hidden. */
  isNewFlow?: boolean;
  onActivate: () => Promise<void>;
  onEndChat: () => Promise<void>;
}

function StartSessionAction({
  isActivating,
  onActivate,
}: Pick<ChatHeaderActionsProps, "isActivating" | "onActivate">) {
  return (
    <Button
      type="button"
      onClick={() => {
        void onActivate();
      }}
      loading={isActivating}
      radius="md"
      size="sm"
      leftSection={<Power size={14} />}
      styles={{
        root: {
          backgroundColor: "var(--session-orange-500)",
          color: "var(--session-surface)",
          borderRadius: "var(--radius-button)",
          minHeight: 44,
          paddingInline: 16,
          fontWeight: 600,
        },
        section: {
          marginInlineEnd: 6,
        },
      }}
    >
      {isActivating ? "Starting..." : "Start session"}
    </Button>
  );
}

function EndSessionAction({
  onEndChat,
}: Pick<ChatHeaderActionsProps, "onEndChat">) {
  return (
    <Button
      type="button"
      onClick={() => {
        void onEndChat();
      }}
      radius="md"
      size="sm"
      variant="outline"
      leftSection={<AlertCircle size={14} />}
      className="hover:border-red-300 hover:bg-red-50 hover:text-red-700"
      styles={{
        root: {
          borderColor: "var(--session-brown-200)",
          color: "var(--session-brown-900)",
          borderRadius: "var(--radius-button)",
          minHeight: 44,
          paddingInline: 16,
          fontWeight: 600,
        },
        section: {
          marginInlineEnd: 6,
        },
      }}
    >
      End session
    </Button>
  );
}

function NewFlowActions({
  sessionStatus,
  onEndChat,
}: Pick<ChatHeaderActionsProps, "sessionStatus" | "onEndChat">) {
  if (sessionStatus !== "active") return null;
  return <EndSessionAction onEndChat={onEndChat} />;
}

/**
 * Start/end session actions. Waterfall: one return per session state.
 */
export function ChatHeaderActions({
  sessionStatus,
  isActivating,
  isNewFlow = false,
  onActivate,
  onEndChat,
}: ChatHeaderActionsProps) {
  if (isNewFlow) {
    return <NewFlowActions sessionStatus={sessionStatus} onEndChat={onEndChat} />;
  }

  if (sessionStatus === "pending") {
    return <StartSessionAction isActivating={isActivating} onActivate={onActivate} />;
  }

  if (sessionStatus === "active") {
    return <EndSessionAction onEndChat={onEndChat} />;
  }

  return null;
}
