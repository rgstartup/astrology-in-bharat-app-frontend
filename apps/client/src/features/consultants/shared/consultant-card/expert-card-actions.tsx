import type { MouseEvent } from "react";
import { Button, SimpleGrid } from "@mantine/core";
import { MessageSquare, Phone } from "@repo/design/lucide";
import classes from "./expert-card.module.css";

interface ExpertCardActionsProps {
  onConsult: (e: MouseEvent, mode: "chat" | "voice") => void;
}

/**
 * Renders Chat (outline) and Call (filled) consultation action buttons.
 */
export function ExpertCardActions({ onConsult }: ExpertCardActionsProps) {
  return (
    <SimpleGrid cols={2} spacing="xs">
      <Button
        size="sm"
        variant="outline"
        color="aibMaroon"
        radius="md"
        leftSection={<MessageSquare size={15} />}
        onClick={(e) => onConsult(e, "chat")}
        className={classes.ctaButton}
      >
        Chat
      </Button>

      <Button
        size="sm"
        variant="filled"
        color="aibMaroon"
        radius="md"
        leftSection={<Phone size={15} />}
        onClick={(e) => onConsult(e, "voice")}
        className={classes.ctaButton}
      >
        Call
      </Button>
    </SimpleGrid>
  );
}
