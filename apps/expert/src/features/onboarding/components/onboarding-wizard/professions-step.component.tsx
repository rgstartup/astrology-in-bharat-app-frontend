"use client";

import { Box, Text } from "@mantine/core";
import { Check } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import type { ProfessionItem } from "@repo/lib/contracts/expert/account-api";
import classes from "./onboarding-wizard.module.css";

interface ProfessionsStepProps {
  professions: ProfessionItem[];
  selected: string[];
  onToggle: (slug: string) => void;
  disabled?: boolean;
}

export function ProfessionsStep({
  professions,
  selected,
  onToggle,
  disabled,
}: ProfessionsStepProps) {
  return (
    <Box className={classes.optionGrid}>
      {professions.map((profession) => {
        const isSelected = selected.includes(profession.slug);
        return (
          <button
            key={profession.slug}
            type="button"
            disabled={disabled}
            onClick={() => onToggle(profession.slug)}
            aria-pressed={isSelected}
            className={cx(
              classes.optionCard,
              isSelected && classes.optionCardSelected,
            )}
          >
            <Box style={{ minWidth: 0 }}>
              <Text size="sm" fw={600} c="var(--app-text)">
                {profession.title}
              </Text>
              {profession.description && (
                <Text size="xs" c="dimmed" mt={2}>
                  {profession.description}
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
