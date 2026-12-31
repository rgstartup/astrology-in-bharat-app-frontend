"use client";

import { Stepper, Text } from "@mantine/core";
import { Check } from "@repo/design/lucide";

export const ONBOARDING_STEPS = [
  {
    title: "Personal info",
    description: "Photo, name, contact, and bio",
  },
  {
    title: "Expertise",
    description: "Professions and specializations",
  },
  {
    title: "Payout account",
    description: "Bank details to receive earnings",
  },
  {
    title: "Media & certificates",
    description: "Intro video, photos, and certificates",
  },
] as const;

interface StepProgressProps {
  current: number;
  skippedSteps?: number[];
  onSelectStep?: (stepIndex: number) => void;
  disabled?: boolean;
}

export function StepProgress({
  current,
  skippedSteps = [],
  onSelectStep,
  disabled,
}: StepProgressProps) {
  return (
    <Stepper
      active={current}
      orientation="vertical"
      color="orange"
      size="sm"
      allowNextStepsSelect={false}
      onStepClick={(stepIndex) => {
        if (!disabled && stepIndex < current) {
          onSelectStep?.(stepIndex);
        }
      }}
      completedIcon={<Check size={14} strokeWidth={2.5} />}
      aria-label="Onboarding steps"
    >
      {ONBOARDING_STEPS.map((step, i) => {
        const isSkipped = i < current && skippedSteps.includes(i);
        const isDone = i < current && !isSkipped;
        const statusLabel = isDone
          ? "Completed"
          : isSkipped
            ? "Skipped"
            : i === current
              ? "In progress"
              : "Pending";
        const statusColor = isDone
          ? "var(--app-success)"
          : i === current
            ? "var(--app-primary)"
            : "var(--app-text-muted)";

        return (
          <Stepper.Step
            key={step.title}
            label={step.title}
            color={isSkipped ? "stone" : undefined}
            completedIcon={isSkipped ? i + 1 : undefined}
            description={
              <>
                <Text size="xs" c="dimmed">
                  {step.description}
                </Text>
                <Text size="xs" fw={500} c={statusColor} mt={2}>
                  {statusLabel}
                </Text>
              </>
            }
          />
        );
      })}
    </Stepper>
  );
}
