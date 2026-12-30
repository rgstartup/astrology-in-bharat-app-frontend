"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Anchor, Group, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { Coins, FileText, Wallet } from "@repo/design/lucide";
import { getOnboardingStatus } from "@/features/onboarding/api";
import type {
  OnboardingStatus,
  OnboardingTaskKey,
} from "@/features/onboarding/types";

interface DashboardBannersProps {
  className?: string;
}

const TASK_BANNER_CONFIG: Record<
  OnboardingTaskKey,
  {
    title: string;
    description: string;
    ctaLabel: string;
    href: string;
    icon: typeof Coins;
    color: string;
  }
> = {
  consultation_pricing: {
    title: "Set your consultation pricing.",
    description: "Add rates for chat, voice, or video consultations to go live.",
    ctaLabel: "Set pricing",
    href: "/dashboard/service-pricing",
    icon: Coins,
    color: "orange",
  },
  payout_account: {
    title: "Link your bank account",
    description: "to receive payouts from consultations.",
    ctaLabel: "Set up",
    href: "/dashboard/payout-accounts",
    icon: Wallet,
    color: "stone",
  },
  expert_documents: {
    title: "Upload verification documents.",
    description: "Add your KYC documents to speed up approval.",
    ctaLabel: "Upload",
    href: "/dashboard/settings?tab=kyc-documents",
    icon: FileText,
    color: "amber",
  },
};

const REQUIRED_TASK_ORDER: OnboardingTaskKey[] = [
  "consultation_pricing",
  "payout_account",
];

/**
 * Mantine-based onboarding task reminder banner driven by `expert_onboarding.tasks`.
 */
export const DashboardBanners: React.FC<DashboardBannersProps> = ({
  className,
}) => {
  const [status, setStatus] = useState<OnboardingStatus | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getOnboardingStatus().then((result) => {
      if (!cancelled && result.ok && result.data) setStatus(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!status || status.status === "completed") return null;

  const nextTaskKey = REQUIRED_TASK_ORDER.find(
    (key) => status.tasks?.[key]?.status !== "completed",
  );
  if (!nextTaskKey) return null;

  const config = TASK_BANNER_CONFIG[nextTaskKey];
  const Icon = config.icon;

  return (
    <Stack gap="sm" mb="md" className={className}>
      <Paper
        p="md"
        radius="md"
        bg="var(--app-surface)"
        style={{ border: "1px solid var(--app-border)" }}
      >
        <Group justify="space-between" wrap="nowrap" gap="md">
          <Group gap="sm" wrap="nowrap">
            <ThemeIcon variant="light" color={config.color} size="lg" radius="md">
              <Icon size={18} />
            </ThemeIcon>
            <Text size="sm">
              <Text span fw={600}>
                {config.title}
              </Text>{" "}
              <Text span c="dimmed">
                {config.description}
              </Text>
            </Text>
          </Group>
          <Anchor
            component={Link}
            href={config.href}
            size="sm"
            fw={600}
            c="orange.7"
            style={{ whiteSpace: "nowrap" }}
          >
            {config.ctaLabel} &rarr;
          </Anchor>
        </Group>
      </Paper>
    </Stack>
  );
};

export default DashboardBanners;
