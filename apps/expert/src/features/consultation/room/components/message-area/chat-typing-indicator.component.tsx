import { Group, Paper, Text } from "@mantine/core";
import type { TypingStatus } from "../../types";

interface ChatTypingIndicatorProps {
  typingStatus: TypingStatus | null;
}

/**
 * Typing indicator bubble in Mantine Paper + brown accents.
 */
export function ChatTypingIndicator({ typingStatus }: ChatTypingIndicatorProps) {
  if (!typingStatus?.isTyping) return null;

  return (
    <Group gap="xs" align="center" wrap="nowrap">
      <Paper
        px="sm"
        py={8}
        radius="md"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E3CDB5",
        }}
      >
        <span className="flex items-center gap-1.5" aria-hidden>
          <span className="size-1.5 animate-bounce rounded-full bg-[#6B3F1F]" />
          <span className="size-1.5 animate-bounce rounded-full bg-[#8A5A33] [animation-delay:0.2s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-[#8A5A33] [animation-delay:0.4s]" />
        </span>
      </Paper>
      <Text size="xs" fw={500} c="#7A5A40">
        {typingStatus.senderName} is typing
      </Text>
    </Group>
  );
}
