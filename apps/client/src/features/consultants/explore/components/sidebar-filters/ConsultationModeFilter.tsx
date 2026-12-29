"use client";

import { Button, Group, Stack, Title } from "@mantine/core";
import { MessageSquare, Phone, Sparkles, Video } from "@repo/design/lucide";
import { isVideoConsultationEnabled } from "@/lib/feature-flags";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import type { ConsultationMode } from "../../types";
import classes from "./SidebarFilters.module.css";

const MODES = [
  { id: "all", label: "All Modes", icon: Sparkles },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "audio", label: "Voice", icon: Phone },
  { id: "video", label: "Video", icon: Video },
] as const;

function getAvailableModes(): (typeof MODES)[number][] {
  if (!isVideoConsultationEnabled()) {
    return MODES.filter((mode) => mode.id !== "video");
  }
  return [...MODES];
}

/**
 * Consultation mode filter buttons (`chat`, `voice`, feature-gated `video`)
 * using unified `aibMaroon` active states.
 */
export function ConsultationModeFilter() {
  const { filters, setServiceType } = useExploreExpertsContext();
  const modes = getAvailableModes();

  return (
    <Stack gap="xs">
      <Title order={6} className={classes.sectionTitle}>
        Consultation Type
      </Title>

      <Group wrap="wrap" gap="xs">
        {modes.map(({ id, label, icon: Icon }) => {
          const active = filters.serviceType === id;
          const variant = active ? "filled" : "default";
          const color = active ? "aibMaroon" : "gray";

          return (
            <Button
              key={id}
              size="xs"
              variant={variant}
              color={color}
              radius="md"
              leftSection={<Icon className="w-3.5 h-3.5" />}
              onClick={() => setServiceType(id as ConsultationMode)}
              className={classes.modeBtn}
            >
              {label}
            </Button>
          );
        })}
      </Group>
    </Stack>
  );
}
