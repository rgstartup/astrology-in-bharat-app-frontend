"use client";

import React, { useEffect } from "react";
import {
  Badge,
  Group,
  Paper,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import { CalendarCheck, CheckCircle, Coins, Wallet } from "@repo/design/lucide";
import { useStatsStore } from "@/features/dashboard/store/stats.store";
import { StatsSkeleton } from "@/components/dashboard/DashboardSkeletons";
import StatsEmpty from "@/app/[locale]/dashboard/(root)/@stats/StatsEmpty";

interface StatsClientProps {
  initialData: any;
  initialPeriod: string;
}

const PERIOD_OPTIONS = [
  { label: "7D", value: "7d" },
  { label: "30D", value: "30d" },
  { label: "All", value: "all" },
];

/**
 * Mantine-based dashboard KPI stats grid with period switcher.
 *
 * @param props - Server-hydrated initial stats data and active period
 * @returns Mantine stats grid or skeleton/empty state
 */
export function StatsClient({ initialData, initialPeriod }: StatsClientProps) {
  const { data, period, loading, fetch, setPeriod } = useStatsStore();

  useEffect(() => {
    if (initialData) {
      useStatsStore.setState({ data: initialData, period: initialPeriod });
    }
  }, [initialData, initialPeriod]);

  const handlePeriodChange = (nextPeriod: string) => {
    setPeriod(nextPeriod);
    fetch(nextPeriod);
  };

  if (loading && !data) return <StatsSkeleton />;
  if (!data) return <StatsEmpty />;

  const cards = [
    {
      title: "Total Sessions",
      value: (data.total_chat_sessions || 0).toString(),
      badge: data.trends?.sessions || "+0%",
      icon: CalendarCheck,
      color: "orange",
    },
    {
      title: "Reviews",
      value: (data.total_reviews || 0).toString(),
      badge: "Feedback",
      icon: CheckCircle,
      color: "emerald",
    },
    {
      title: "Wallet Balance",
      value: `₹${(data.wallet_balance || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      badge: "Withdrawable",
      icon: Wallet,
      color: "emerald",
    },
    {
      title: "Total Earnings",
      value: `₹${(data.total_earnings || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      badge: data.trends?.earnings || "Lifetime",
      icon: Coins,
      color: "gold",
    },
  ];

  return (
    <Stack gap="sm">
      <Group justify="flex-end">
        <SegmentedControl
          size="xs"
          value={period || "all"}
          onChange={handlePeriodChange}
          data={PERIOD_OPTIONS}
        />
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Paper key={card.title} withBorder p="lg" radius="md" bg="white">
              <Group justify="space-between" align="flex-start" wrap="nowrap">
                <Stack gap={6}>
                  <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                    {card.title}
                  </Text>
                  <Text fz={24} fw={700}>
                    {card.value}
                  </Text>
                  <Badge
                    variant="light"
                    color={card.color}
                    size="sm"
                    w="fit-content"
                  >
                    {card.badge}
                  </Badge>
                </Stack>
                <ThemeIcon
                  variant="light"
                  color={card.color}
                  size={42}
                  radius="md"
                >
                  <Icon size={20} />
                </ThemeIcon>
              </Group>
            </Paper>
          );
        })}
      </SimpleGrid>
    </Stack>
  );
}
