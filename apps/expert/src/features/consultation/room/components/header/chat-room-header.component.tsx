"use client";

import { useFormatter, useNow } from "next-intl";
import { Box, Group, Pill, Stack, Text } from "@mantine/core";
import { ChatSessionTimer } from "./chat-session-timer.component";
import { ChatHeaderActions } from "./chat-header-actions.component";
import type { ChatSessionStatus } from "../../types";

interface ChatRoomHeaderProps {
  clientName: string;
  clientAvatar: string | null;
  sessionStatus: ChatSessionStatus;
  elapsedTime: number;
  timeLeft: number;
  isActivating: boolean;
  /** New-flow rooms hide the legacy Start action. */
  isNewFlow?: boolean;
  onActivate: () => Promise<void>;
  onEndChat: () => Promise<void>;
}

function SessionStatusPill({ sessionStatus }: { sessionStatus: ChatSessionStatus }) {
  const baseStyle = {
    fontSize: 12,
    fontWeight: 600,
    padding: "4px 10px",
    height: "auto",
    lineHeight: 1.2,
  };

  if (sessionStatus === "active") {
    return (
      <Pill
        styles={{
          root: {
            ...baseStyle,
            border: "1px solid #A7F3D0",
            backgroundColor: "#E6F4EA",
            color: "#17612E",
          },
          label: {
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          },
        }}
      >
        <span className="inline-block size-1.5 rounded-full bg-emerald-700" aria-hidden />
        Live session
      </Pill>
    );
  }
  if (sessionStatus === "completed") {
    return (
      <Pill
        styles={{
          root: {
            ...baseStyle,
            border: "1px solid var(--session-brown-200)",
            backgroundColor: "var(--session-brown-100)",
            color: "var(--session-brown-600)",
          },
        }}
      >
        Session ended
      </Pill>
    );
  }
  return (
    <Pill
      styles={{
        root: {
          ...baseStyle,
          border: "1px solid #FFC999",
          backgroundColor: "var(--session-orange-50)",
          color: "var(--session-orange-700)",
        },
      }}
    >
      Pending start
    </Pill>
  );
}

function SessionTimerSlot({
  sessionStatus,
  elapsedTime,
  timeLeft,
}: Pick<ChatRoomHeaderProps, "sessionStatus" | "elapsedTime" | "timeLeft">) {
  if (sessionStatus !== "active") return null;
  return <ChatSessionTimer elapsedTime={elapsedTime} timeLeft={timeLeft} />;
}

/**
 * Expert chat room header: reduced to session title, status pill, date, timer,
 * and actions (avoids duplicating client name/avatar from left dossier).
 */
export function ChatRoomHeader({
  sessionStatus,
  elapsedTime,
  timeLeft,
  isActivating,
  isNewFlow,
  onActivate,
  onEndChat,
}: ChatRoomHeaderProps) {
  const format = useFormatter();
  const now = useNow({ updateInterval: 1000 * 60 });
  const sessionDate = format.dateTime(now, { dateStyle: "medium" });

  return (
    <Box
      component="header"
      px={{ base: "md", sm: "lg" }}
      py="sm"
      style={{
        backgroundColor: "var(--session-surface)",
        borderBottom: "1px solid var(--session-brown-200)",
      }}
    >
      <Group justify="space-between" align="center" gap="sm" wrap="nowrap">
        <Stack gap={4} style={{ minWidth: 0 }}>
          <Text
            component="h1"
            fw={600}
            fz={{ base: 14, sm: 16 }}
            lh={1.25}
            c="var(--session-brown-900)"
            truncate
            style={{ margin: 0 }}
          >
            Consultation Session
          </Text>
          <Group gap="xs" align="center" wrap="nowrap">
            <SessionStatusPill sessionStatus={sessionStatus} />
            <Text fz={12} fw={500} c="var(--session-brown-600)">
              {sessionDate}
            </Text>
          </Group>
        </Stack>

        <Group gap="md" wrap="nowrap" style={{ flexShrink: 0 }}>
          <SessionTimerSlot
            sessionStatus={sessionStatus}
            elapsedTime={elapsedTime}
            timeLeft={timeLeft}
          />
          <ChatHeaderActions
            sessionStatus={sessionStatus}
            isActivating={isActivating}
            isNewFlow={isNewFlow}
            onActivate={onActivate}
            onEndChat={onEndChat}
          />
        </Group>
      </Group>
    </Box>
  );
}
