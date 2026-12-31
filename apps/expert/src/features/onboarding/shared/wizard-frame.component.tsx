import type { ReactNode } from "react";
import { Box, Button, Paper, Progress, Text, Title } from "@mantine/core";
import { ONBOARDING_STEPS, StepProgress } from "./step-progress.component";
import type { OnboardingStatus } from "../types";
import classes from "./onboarding-wizard.module.css";

export interface WizardFrameProps {
  title: string;
  subtitle: string;
  step: number;
  skippedSteps?: number[];
  status: OnboardingStatus;
  busy: boolean;
  onSkip: () => void;
  onSelectStep?: (stepIndex: number) => void;
  children: ReactNode;
}

export function WizardFrame({
  title,
  subtitle,
  step,
  skippedSteps,
  status,
  busy,
  onSkip,
  onSelectStep,
  children,
}: WizardFrameProps) {
  const totalSteps = ONBOARDING_STEPS.length;
  const progressValue = ((step + 1) / totalSteps) * 100;

  return (
    <Box className={classes.shell}>
      <aside className={classes.sidebar}>
        <Box className={classes.sidebarBrand}>
          <img
            src="/images/web-logo.png"
            alt="Astrology in Bharat"
            style={{ display: "block", maxHeight: 34, width: "auto" }}
          />
        </Box>

        <Box>
          <Text className={classes.sidebarHeading}>Expert setup</Text>
          <Text className={classes.sidebarHint}>
            Complete these steps so clients can discover and book you.
          </Text>
        </Box>

        <StepProgress
          current={step}
          skippedSteps={skippedSteps}
          onSelectStep={onSelectStep}
          disabled={busy}
        />

        {status && !status.onboarding_completed && (
          <Text className={classes.sidebarFooter}>
            You can update these details anytime from Settings.
          </Text>
        )}
      </aside>

      <main className={classes.stage}>
        <Box className={classes.stageInner}>
          <Box className={classes.mobileBrand}>
            <img
              src="/images/web-logo.png"
              alt="Astrology in Bharat"
              style={{ display: "block", maxHeight: 30, width: "auto" }}
            />
          </Box>

          <Box className={classes.stageTopBar}>
            <Text className={classes.stepCount}>
              Step {step + 1}{" "}
              <span className={classes.stepCountTotal}>of {totalSteps}</span>
            </Text>
            <Button
              variant="subtle"
              color="stone"
              size="xs"
              disabled={busy}
              onClick={onSkip}
            >
              Skip all
            </Button>
          </Box>

          <Progress
            value={progressValue}
            color="orange"
            size="xs"
            radius="xl"
            aria-label={`Step ${step + 1} of ${totalSteps}`}
          />

          <Paper className={classes.card}>
            <Title order={1} className={classes.heading}>
              {title}
            </Title>
            <Text className={classes.subtitle}>{subtitle}</Text>

            <Box className={classes.body}>{children}</Box>
          </Paper>
        </Box>
      </main>
    </Box>
  );
}
