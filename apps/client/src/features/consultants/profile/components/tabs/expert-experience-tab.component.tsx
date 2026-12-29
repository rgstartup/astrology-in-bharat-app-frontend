"use client";

import { Box, Stack, Text, Title } from "@mantine/core";
import { Award, Calendar } from "@repo/design/lucide";
import type { IExpert } from "@repo/lib";
import classes from "../ExpertProfile.module.css";

interface ExperienceEntry {
  title?: string;
  role?: string;
  description?: string;
  details?: string;
}

interface ExpertExperienceTabProps {
  expert: IExpert;
}

/**
 * Experience tab displaying career milestones and years of practice.
 */
export function ExpertExperienceTab({ expert }: ExpertExperienceTabProps) {
  const expYears = expert.experience_in_years;
  const milestones = Array.isArray(expert.detailed_experience)
    ? (expert.detailed_experience as (ExperienceEntry | string)[])
    : [];

  if ((!expYears || expYears <= 0) && milestones.length === 0) {
    return (
      <Stack align="center" gap="xs" className={classes.emptyState}>
        <Award size={28} color="var(--app-text-muted)" />
        <Text size="sm" fw={600}>
          No experience details listed
        </Text>
        <Text size="xs" c="dimmed">
          Career milestones have not been added by this consultant yet.
        </Text>
      </Stack>
    );
  }

  return (
    <Stack gap="lg">
      {expYears && expYears > 0 ? (
        <Box>
          <Title order={3} size="h5">
            {expYears} Years of Practice
          </Title>
          <Text size="sm" c="dimmed" mt={4}>
            Verified consulting experience across Vedic guidance and client
            sessions.
          </Text>
        </Box>
      ) : null}

      {milestones.length > 0 ? (
        <Stack gap="md">
          <Title order={4} size="h6">
            Career Milestones
          </Title>
          {milestones.map((item, idx) => {
            const isString = typeof item === "string";
            const title = isString
              ? `Milestone ${idx + 1}`
              : item.title || item.role || `Milestone ${idx + 1}`;
            const description = isString
              ? item
              : item.description || item.details || "";

            return (
              <Box key={`${title}-${idx}`} className={classes.timelineItem}>
                <Stack gap={2}>
                  <Text size="sm" fw={600}>
                    <Calendar
                      size={13}
                      style={{
                        display: "inline",
                        marginRight: 6,
                        color: "var(--app-primary)",
                      }}
                    />
                    {title}
                  </Text>
                  {description ? (
                    <Text size="xs" c="dimmed" lh={1.55}>
                      {description}
                    </Text>
                  ) : null}
                </Stack>
              </Box>
            );
          })}
        </Stack>
      ) : (
        <Text size="sm" c="dimmed">
          No individual career milestones listed yet.
        </Text>
      )}
    </Stack>
  );
}
