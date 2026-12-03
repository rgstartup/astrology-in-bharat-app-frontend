"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Anchor, Group, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { UserPlus, Wallet } from "@repo/design/lucide";
import { getOnboardingStatus } from "@/features/onboarding/api";
import type { OnboardingStatus } from "@/features/onboarding/types";

interface DashboardBannersProps {
  className?: string;
}

/**
 * Mantine-based onboarding and payout-linking reminder banners on the dashboard.
 *
 * @param props - Optional className
 * @returns Stack of actionable reminder banners or null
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

  if (!status) return null;

  return (
    <Stack gap="sm" mb="md" className={className}>
      {!status.onboarding_completed && (
        <Paper withBorder p="md" radius="md" bg="white">
          <Group justify="space-between" wrap="nowrap" gap="md">
            <Group gap="sm" wrap="nowrap">
              <ThemeIcon variant="light" color="orange" size="lg" radius="md">
                <UserPlus size={18} />
              </ThemeIcon>
              <Text size="sm">
                <Text span fw={600}>
                  Finish setting up your profile.
                </Text>{" "}
                <Text span c="dimmed">
                  Add your profession, specializations and photo.
                </Text>
              </Text>
            </Group>
            <Anchor
              component={Link}
              href="/onboarding"
              size="sm"
              fw={600}
              c="orange.7"
              style={{ whiteSpace: "nowrap" }}
            >
              Continue &rarr;
            </Anchor>
          </Group>
        </Paper>
      )}

      {status.onboarding_completed && !status.bank_linked && (
        <Paper withBorder p="md" radius="md" bg="white">
          <Group justify="space-between" wrap="nowrap" gap="md">
            <Group gap="sm" wrap="nowrap">
              <ThemeIcon variant="light" color="gray" size="lg" radius="md">
                <Wallet size={18} />
              </ThemeIcon>
              <Text size="sm">
                <Text span fw={600}>
                  Link your bank account
                </Text>{" "}
                <Text span c="dimmed">
                  to receive payouts from consultations.
                </Text>
              </Text>
            </Group>
            <Anchor
              component={Link}
              href="/dashboard/payout-accounts"
              size="sm"
              fw={600}
              c="orange.7"
              style={{ whiteSpace: "nowrap" }}
            >
              Set up &rarr;
            </Anchor>
          </Group>
        </Paper>
      )}
    </Stack>
  );
};

export default DashboardBanners;
