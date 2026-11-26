"use client";

import { ActionIcon } from "@mantine/core";
import { ArrowDown } from "@repo/design/lucide";

interface ChatScrollButtonProps {
  visible: boolean;
  onScrollToBottom: () => void;
}

/**
 * Floating scroll-to-bottom pill CTA for the expert timeline.
 */
export function ChatScrollButton({ visible, onScrollToBottom }: ChatScrollButtonProps) {
  if (!visible) return null;

  return (
    <ActionIcon
      type="button"
      onClick={onScrollToBottom}
      aria-label="Scroll to latest messages"
      radius="xl"
      size="lg"
      variant="default"
      className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 shadow-md"
      styles={{
        root: {
          borderColor: "#E3CDB5",
          backgroundColor: "#FFFFFF",
          color: "#2B1608",
        },
      }}
    >
      <ArrowDown size={16} />
    </ActionIcon>
  );
}
