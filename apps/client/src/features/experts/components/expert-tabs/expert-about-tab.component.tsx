"use client";

import { Badge, Group, Stack, Text, Title } from "@mantine/core";
import { User } from "@repo/design/lucide";
import type { IExpert } from "@repo/lib";
import {
  extractProfessionNames,
  extractSpecializationNames,
} from "@/utils/expert-utils";
import classes from "../ExpertProfile.module.css";

interface ExpertAboutTabProps {
  expert: IExpert;
}

/**
 * About tab displaying consultant biography, areas of expertise, and professions.
 */
export function ExpertAboutTab({ expert }: ExpertAboutTabProps) {
  const bioText = expert.about?.trim() || expert.bio?.trim() || "";
  const specializations = extractSpecializationNames(
    expert.specializations || expert.specialization || expert.expertise,
  );
  const professions = extractProfessionNames(expert);

  if (!bioText && specializations.length === 0 && professions.length === 0) {
    return (
      <Stack align="center" gap="xs" className={classes.emptyState}>
        <User size={28} color="var(--app-text-muted)" />
        <Text size="sm" fw={600}>
          No biography added yet
        </Text>
        <Text size="xs" c="dimmed">
          This consultant has not published a detailed introduction yet.
        </Text>
      </Stack>
    );
  }

  return (
    <Stack gap="lg">
      {bioText ? (
        <Stack gap={6}>
          <Title order={3} size="h5">
            About {expert.name || "Consultant"}
          </Title>
          <Text size="sm" c="dimmed" lh={1.7} style={{ whiteSpace: "pre-line" }}>
            {bioText}
          </Text>
        </Stack>
      ) : (
        <Text size="sm" c="dimmed">
          No detailed biography provided yet by this consultant.
        </Text>
      )}

      {specializations.length > 0 ? (
        <Stack gap="xs">
          <Title order={4} size="h6">
            Specializations
          </Title>
          <Group gap="xs">
            {specializations.map((spec) => (
              <Badge key={spec} variant="light" color="aibMaroon" radius="sm">
                {spec}
              </Badge>
            ))}
          </Group>
        </Stack>
      ) : null}

      {professions.length > 0 ? (
        <Stack gap="xs">
          <Title order={4} size="h6">
            Disciplines
          </Title>
          <Group gap="xs">
            {professions.map((prof) => (
              <Badge key={prof} variant="default" radius="sm">
                {prof}
              </Badge>
            ))}
          </Group>
        </Stack>
      ) : null}
    </Stack>
  );
}
