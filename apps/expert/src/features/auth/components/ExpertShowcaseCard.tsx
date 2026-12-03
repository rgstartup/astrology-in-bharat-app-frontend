"use client";

import React from "react";
import Image from "next/image";
import { Box, Center, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import classes from "./auth-register.module.css";

export interface ExpertShowcaseCardProps {
  /** Main welcome headline */
  title?: string;
  /** Subtitle or introductory description */
  subtitle?: string;
  /** Optional additional class names */
  className?: string;
}

const ONBOARDING_STEPS = [
  {
    step: "01",
    label: "Create your account",
    detail: "Register and verify your email address.",
  },
  {
    step: "02",
    label: "Complete your astrologer profile",
    detail: "Add your expertise, languages, bio, and consultation pricing.",
  },
  {
    step: "03",
    label: "Set up payouts later",
    detail: "Add bank details after onboarding — not required during signup.",
  },
] as const;

/**
 * ExpertShowcaseCard component for Expert Authentication screens.
 * Uses `aibTheme` deep maroon (`#4A0E17`) surface and sequential onboarding milestones.
 *
 * @param props - Component configuration options
 * @returns Mantine showcase card element
 */
export const ExpertShowcaseCard: React.FC<ExpertShowcaseCardProps> = ({
  title = "Welcome to Expert Portal",
  subtitle = "A dedicated sanctuary for certified astrologers, numerologists, and spiritual guides to connect with seekers worldwide.",
  className,
}) => {
  return (
    <Paper className={cx(classes.showcaseCard, className)}>
      <Stack gap="xs">
        <Title order={2} fz={{ base: 24, sm: 28 }} fw={600} c="white">
          {title}
        </Title>
        <Text size="sm" c="#F3D9CF" lh={1.55}>
          {subtitle}
        </Text>
      </Stack>

      <Center py="xs">
        <Box className={classes.showcaseImageWrap}>
          <Image
            src="/images/Expert.png"
            alt="Vedic astrologer welcoming new experts"
            fill
            sizes="(max-width: 640px) 192px, 232px"
            className={classes.showcaseImage}
            priority
          />
        </Box>
      </Center>

      <Box className={classes.showcaseSteps}>
        <Stack gap="sm">
          <Text size="xs" fw={700} c="#FFE9D9" tt="uppercase" lts="0.06em">
            What happens next
          </Text>
          {ONBOARDING_STEPS.map((item) => (
            <Group key={item.step} align="flex-start" gap="sm" wrap="nowrap">
              <span className={classes.stepBadge}>{item.step}</span>
              <Stack gap={2}>
                <Text size="xs" fw={700} c="white">
                  {item.label}
                </Text>
                <Text size="xs" c="#F3D9CF" lh={1.45}>
                  {item.detail}
                </Text>
              </Stack>
            </Group>
          ))}
        </Stack>
      </Box>
    </Paper>
  );
};
