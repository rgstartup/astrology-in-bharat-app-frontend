import { Center, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { MessageSquare } from "@repo/design/lucide";
import type { ChatSessionStatus } from "../../types";

interface ChatEmptyStateProps {
  sessionStatus?: ChatSessionStatus;
}

/**
 * Empty conversation state: centered card with 48px #FFE4CC icon circle,
 * 16px/600 title, 14px #6B3F1F description, max-width 360px.
 */
export function ChatEmptyState({ sessionStatus = "active" }: ChatEmptyStateProps) {
  const isEnded = sessionStatus === "completed";
  const description = isEnded
    ? "No messages were exchanged in this session."
    : "Messages from your consultation will appear here in real time.";

  return (
    <Center h="100%" py="xl">
      <Paper
        p="xl"
        maw={360}
        w="100%"
        style={{
          backgroundColor: "var(--session-surface)",
          border: "1px solid var(--session-brown-200)",
          borderRadius: "var(--radius-card)",
        }}
      >
        <Stack align="center" gap="xs" ta="center">
          <ThemeIcon
            radius="xl"
            size={48}
            styles={{
              root: {
                width: 48,
                height: 48,
                backgroundColor: "var(--session-orange-100)",
                color: "var(--session-orange-900)",
                border: "1px solid var(--session-brown-200)",
              },
            }}
          >
            <MessageSquare size={22} />
          </ThemeIcon>
          <Text fw={600} fz={16} c="var(--session-brown-900)">
            No messages yet
          </Text>
          <Text fz={14} c="var(--session-brown-600)">
            {description}
          </Text>
        </Stack>
      </Paper>
    </Center>
  );
}
