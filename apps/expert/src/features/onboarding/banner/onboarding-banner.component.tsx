"use client";

import { useEffect, useState } from "react";
import { Badge, Box, Button, Text } from "@mantine/core";
import {
  AlertTriangle,
  Coins,
  UserPlus,
  Wallet,
} from "@repo/design/lucide";
import { Link } from "@/i18n/navigation";
import { cx } from "@repo/design/cn";
import { getOnboardingStatus } from "../api";
import type { OnboardingStatus, OnboardingTaskKey } from "../types";
import classes from "./onboarding-banner.module.css";

interface RequiredTaskMeta {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: typeof Coins;
}

const REQUIRED_TASK_META: Record<
  Exclude<OnboardingTaskKey, "expert_documents">,
  RequiredTaskMeta
> = {
  setup_profile: {
    title: "Finish setting up your profile",
    description: "Add your photo, personal details, and expertise.",
    ctaLabel: "Complete profile",
    href: "/onboarding",
    icon: UserPlus,
  },
  consultation_pricing: {
    title: "Set your consultation pricing",
    description: "Add rates for chat, voice, or video consultations.",
    ctaLabel: "Set pricing",
    href: "/dashboard/service-pricing",
    icon: Coins,
  },
  payout_account: {
    title: "Link your payout account",
    description: "Add a bank account so you can receive consultation earnings.",
    ctaLabel: "Link account",
    href: "/dashboard/payout-accounts",
    icon: Wallet,
  },
};

const REQUIRED_TASK_ORDER: Array<
  Exclude<OnboardingTaskKey, "expert_documents">
> = ["setup_profile", "consultation_pricing", "payout_account"];

export interface OnboardingBannerProps {
  className?: string;
}

/**
 * Displays the next incomplete required onboarding task and informs the expert
 * that their online visibility stays disabled until all required tasks are done.
 */
export function OnboardingBanner({ className }: OnboardingBannerProps) {
  const [status, setStatus] = useState<OnboardingStatus | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getOnboardingStatus().then((result) => {
      if (!cancelled && result.ok && result.data) {
        setStatus(result.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!status || status.status === "completed") return null;

  const pendingRequired = REQUIRED_TASK_ORDER.filter((key) => {
    const task = status.tasks?.[key];
    return task?.required !== false && task?.status !== "completed";
  });

  if (pendingRequired.length === 0) return null;

  const nextKey = pendingRequired[0]!;
  const meta = REQUIRED_TASK_META[nextKey];
  const Icon = meta.icon;
  const remainingCount = pendingRequired.length;

  return (
    <Box
      role="status"
      className={cx(classes.banner, className)}
    >
      <Box className={classes.row}>
        <Box className={classes.left}>
          <Box className={classes.iconTile} aria-hidden>
            <Icon size={18} strokeWidth={1.9} />
          </Box>
          <Box className={classes.copy}>
            <Text className={classes.title}>{meta.title}</Text>
            <Text className={classes.description}>{meta.description}</Text>
            <Box className={classes.notice}>
              <AlertTriangle size={14} strokeWidth={2} aria-hidden />
              <span>
                You will not appear online until all required tasks are
                completed.
              </span>
            </Box>
          </Box>
        </Box>

        <Box className={classes.actions}>
          <Badge variant="light" color="stone" size="sm" radius="xl">
            {remainingCount} required remaining
          </Badge>
          <Button
            component={Link}
            href={meta.href}
            color="orange"
            size="xs"
            radius="md"
          >
            {meta.ctaLabel}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
