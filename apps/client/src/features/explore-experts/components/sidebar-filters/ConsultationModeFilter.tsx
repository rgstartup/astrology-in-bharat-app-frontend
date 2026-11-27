"use client";

import React from "react";
import { Sparkles, MessageSquare, Phone, Video } from "@repo/design/lucide";
import { ConsultationMode } from "../../types";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import { isVideoConsultationEnabled } from "@/lib/feature-flags";
import { Button, Group, Stack, Title } from "@mantine/core";
import classes from "./SidebarFilters.module.css";

const MODES = [
  { id: "all", label: "All Modes", icon: Sparkles },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "audio", label: "Audio Call", icon: Phone },
  { id: "video", label: "Video Call", icon: Video },
] as const;

function getAvailableModes(): (typeof MODES)[number][] {
  if (!isVideoConsultationEnabled()) {
    return MODES.filter((mode) => mode.id !== "video");
  }
  return [...MODES];
}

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
          return (
            <Button
              key={id}
              size="xs"
              variant={active ? "filled" : "default"}
              color={active ? "dark" : "gray"}
              radius="md"
              leftSection={<Icon className="size-3.5" />}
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
