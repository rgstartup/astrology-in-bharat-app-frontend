import type { MouseEvent } from "react";
import { Button, SimpleGrid, Stack } from "@mantine/core";
import { MessageSquare, Phone } from "@repo/design/lucide";
import classes from "./expert-card.module.css";

interface ExpertCardActionsProps {
  chatPrice: number;
  callPrice: number;
  onConsult: (e: MouseEvent, mode: "chat" | "voice") => void;
}

/**
 * Renders Chat and Call consultation action buttons with per-minute pricing.
 */
export function ExpertCardActions({
  chatPrice,
  callPrice,
  onConsult,
}: ExpertCardActionsProps) {
  return (
    <SimpleGrid cols={2} spacing="xs">
      <Button
        size="sm"
        variant="outline"
        color="garnet"
        radius="md"
        onClick={(e) => onConsult(e, "chat")}
        className={classes.ctaButton}
      >
        <Stack gap={2} align="center">
          <span className={classes.ctaLabelRow}>
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat</span>
          </span>
          <span className={classes.ctaPrice}>₹{chatPrice}/min</span>
        </Stack>
      </Button>

      <Button
        size="sm"
        variant="filled"
        color="garnet"
        radius="md"
        onClick={(e) => onConsult(e, "voice")}
        className={classes.ctaButton}
      >
        <Stack gap={2} align="center">
          <span className={classes.ctaLabelRow}>
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </span>
          <span className={classes.ctaPrice}>₹{callPrice}/min</span>
        </Stack>
      </Button>
    </SimpleGrid>
  );
}
