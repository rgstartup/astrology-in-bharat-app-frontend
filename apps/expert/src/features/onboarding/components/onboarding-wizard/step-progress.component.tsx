"use client";

import { Stepper, Text } from "@mantine/core";
import { Check } from "@repo/design/lucide";

export const ONBOARDING_STEPS = [
  {
    title: "Personal info",
    description: "Photo, name, contact, and bio",
  },
  {
    title: "Profession",
    description: "Your primary roles on the platform",
  },
  {
    title: "Specializations",
    description: "Areas where you advise clients",
  },
] as const;

interface StepProgressProps {
  current: number;
  onSelectStep?: (stepIndex: number) => void;
  disabled?: boolean;
}

export function StepProgress({
  current,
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
        const statusLabel =
          i < current ? "Completed" : i === current ? "In progress" : "Pending";
        const statusColor =
          i < current
            ? "var(--app-success)"
            : i === current
              ? "var(--app-primary)"
              : "var(--app-text-muted)";

        return (
          <Stepper.Step
            key={step.title}
            label={step.title}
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
