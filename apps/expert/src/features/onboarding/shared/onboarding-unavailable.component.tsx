"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Button, Text, Title } from "@mantine/core";
import {
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
} from "@repo/design/lucide";
import classes from "./onboarding-unavailable.module.css";

export interface OnboardingUnavailableProps {
  onRetry?: () => void;
}

/**
 * Full-page recovery state shown when onboarding status cannot be loaded.
 */
export function OnboardingUnavailable({ onRetry }: OnboardingUnavailableProps) {
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    if (onRetry) {
      onRetry();
      return;
    }
    window.location.reload();
  };

  return (
    <Box className={classes.screen}>
      <header className={classes.topBar}>
        <Link href="/dashboard" className={classes.brandLink}>
          <img
            src="/images/web-logo.png"
            alt="Astrology in Bharat"
            style={{ display: "block", maxHeight: 32, width: "auto" }}
          />
        </Link>
        <Button
          component={Link}
          href="/dashboard"
          variant="subtle"
          color="stone"
          size="xs"
        >
          Back to dashboard
        </Button>
      </header>

      <main className={classes.body}>
        <Box className={classes.content}>
          <Box className={classes.iconWell} aria-hidden>
            <AlertTriangle size={24} strokeWidth={1.9} />
          </Box>

          <Title order={1} className={classes.heading}>
            We couldn&apos;t load your setup right now
          </Title>

          <Text className={classes.description}>
            We ran into a problem fetching your onboarding details. Try loading
            this page again, or continue to your dashboard and finish setup
            later.
          </Text>

          <Box className={classes.actions}>
            <Button
              type="button"
              color="orange"
              radius="md"
              size="md"
              loading={retrying}
              leftSection={<RefreshCw size={16} />}
              onClick={handleRetry}
            >
              Try again
            </Button>
            <Button
              component={Link}
              href="/dashboard"
              variant="default"
              radius="md"
              size="md"
              disabled={retrying}
            >
              Go to dashboard
            </Button>
          </Box>

          <Box className={classes.reassurance}>
            <Box className={classes.reassuranceItem}>
              <CheckCircle2
                size={16}
                strokeWidth={2}
                className={classes.reassuranceIcon}
                aria-hidden
              />
              <span>Your account and any saved details are safe.</span>
            </Box>
            <Box className={classes.reassuranceItem}>
              <CheckCircle2
                size={16}
                strokeWidth={2}
                className={classes.reassuranceIcon}
                aria-hidden
              />
              <span>You can resume setup anytime from Settings.</span>
            </Box>
          </Box>
        </Box>
      </main>
    </Box>
  );
}
