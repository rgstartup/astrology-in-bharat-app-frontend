"use client";

import { Box, Paper, Text } from "@mantine/core";
import { Check } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import type { SpecializationItem } from "@repo/lib/contracts/expert/account-api";
import classes from "./onboarding-wizard.module.css";

interface SpecializationsStepProps {
  specializations: SpecializationItem[];
  selected: string[];
  onToggle: (slug: string) => void;
  disabled?: boolean;
}

export function SpecializationsStep({
  specializations,
  selected,
  onToggle,
  disabled,
}: SpecializationsStepProps) {
  if (specializations.length === 0) {
    return (
      <Paper
        p="md"
        radius="md"
        bg="var(--app-canvas)"
        style={{ border: "1px solid var(--app-border)" }}
      >
        <Text size="sm" c="dimmed">
          No specializations are available for the professions you picked yet.
          You can continue to the next step.
        </Text>
      </Paper>
    );
  }

  return (
    <Box className={classes.optionGrid}>
      {specializations.map((specialization) => {
        const isSelected = selected.includes(specialization.slug);
        return (
          <button
            key={specialization.slug}
            type="button"
            disabled={disabled}
            onClick={() => onToggle(specialization.slug)}
            aria-pressed={isSelected}
            className={cx(
              classes.optionCard,
              isSelected && classes.optionCardSelected,
            )}
          >
            <Box style={{ minWidth: 0 }}>
              <Text size="sm" fw={600} c="var(--app-text)">
                {specialization.title}
              </Text>
              {specialization.description && (
                <Text size="xs" c="dimmed" mt={2}>
                  {specialization.description}
                </Text>
              )}
            </Box>
            <span
              className={cx(
                classes.checkCircle,
                isSelected && classes.checkCircleSelected,
              )}
              aria-hidden
            >
              {isSelected && <Check size={13} strokeWidth={2.5} />}
            </span>
          </button>
        );
      })}
    </Box>
  );
}
