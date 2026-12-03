import { Group, Paper, SimpleGrid, Skeleton, Stack } from "@mantine/core";

export const StatsSkeleton = () => (
  <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
    {[1, 2, 3, 4].map((i) => (
      <Paper key={i} withBorder p="lg" radius="md" bg="white">
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          <Stack gap="xs" flex={1}>
            <Skeleton height={14} width={96} />
            <Skeleton height={28} width={120} />
            <Skeleton height={14} width={80} />
          </Stack>
          <Skeleton height={44} width={44} radius="md" />
        </Group>
      </Paper>
    ))}
  </SimpleGrid>
);

export const ActivitySkeleton = () => (
  <Paper withBorder p="lg" radius="md" bg="white" h="100%">
    <Stack gap="md">
      <Group gap="xs">
        <Skeleton height={20} width={20} circle />
        <Skeleton height={22} width={140} />
      </Group>
      {[1, 2, 3, 4, 5].map((i) => (
        <Group key={i} gap="sm" wrap="nowrap">
          <Skeleton height={38} width={38} circle />
          <Stack gap={6} flex={1}>
            <Skeleton height={14} width="90%" />
            <Skeleton height={12} width="35%" />
          </Stack>
        </Group>
      ))}
    </Stack>
  </Paper>
);

export const TableSkeleton = () => (
  <Paper withBorder p="lg" radius="md" bg="white">
    <Stack gap="md">
      <Group justify="space-between">
        <Skeleton height={22} width={170} />
        <Skeleton height={34} width={180} radius="md" />
      </Group>
      {[1, 2, 3, 4, 5].map((i) => (
        <SimpleGrid key={i} cols={4} spacing="md">
          <Skeleton height={18} />
          <Skeleton height={18} />
          <Skeleton height={18} />
          <Skeleton height={22} radius="xl" />
        </SimpleGrid>
      ))}
    </Stack>
  </Paper>
);

export const ChartSkeleton = () => (
  <Paper withBorder p="lg" radius="md" bg="white" h={380}>
    <Stack h="100%" justify="space-between">
      <Group justify="space-between">
        <Skeleton height={22} width={180} />
        <Group gap="xs">
          <Skeleton height={30} width={76} radius="md" />
          <Skeleton height={30} width={76} radius="md" />
        </Group>
      </Group>
      <Group align="flex-end" gap="sm" flex={1}>
        {[35, 60, 45, 80, 55, 70, 40, 85].map((h, idx) => (
          <Skeleton key={idx} flex={1} height={`${h}%`} radius="sm" />
        ))}
      </Group>
    </Stack>
  </Paper>
);

export const HistorySkeleton = () => <TableSkeleton />;

export const RatingSkeleton = () => (
  <Paper withBorder p="lg" radius="md" bg="white">
    <Stack gap="md">
      <Group justify="space-between">
        <Skeleton height={22} width={160} />
        <Skeleton height={24} width={80} radius="xl" />
      </Group>
      <Skeleton height={64} radius="md" />
      <Skeleton height={64} radius="md" />
      <Skeleton height={64} radius="md" />
    </Stack>
  </Paper>
);

export const PricingSkeleton = () => (
  <Paper withBorder p="lg" radius="md" bg="white">
    <Stack gap="md">
      <Skeleton height={24} width={180} />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        <Skeleton height={96} radius="md" />
        <Skeleton height={96} radius="md" />
      </SimpleGrid>
    </Stack>
  </Paper>
);

export const InsightsSkeleton = () => (
  <Paper withBorder p="lg" radius="md" bg="white">
    <Stack gap="md">
      <Skeleton height={24} width={180} />
      <Skeleton height={120} radius="md" />
    </Stack>
  </Paper>
);

export const WalletSkeleton = () => (
  <Stack gap="md">
    <StatsSkeleton />
    <TableSkeleton />
  </Stack>
);

export const NotificationSkeleton = () => (
  <Stack gap="sm">
    {[1, 2, 3, 4].map((i) => (
      <Paper key={i} withBorder p="md" radius="md" bg="white">
        <Group gap="md" wrap="nowrap">
          <Skeleton height={36} width={36} circle />
          <Stack gap={6} flex={1}>
            <Skeleton height={16} width="60%" />
            <Skeleton height={12} width="35%" />
          </Stack>
        </Group>
      </Paper>
    ))}
  </Stack>
);

export const ProfileSkeleton = () => (
  <Paper withBorder p="xl" radius="md" bg="white">
    <Stack gap="md">
      <Group gap="md">
        <Skeleton height={72} width={72} circle />
        <Stack gap={6}>
          <Skeleton height={22} width={180} />
          <Skeleton height={14} width={130} />
        </Stack>
      </Group>
      <Skeleton height={44} radius="md" />
      <Skeleton height={44} radius="md" />
    </Stack>
  </Paper>
);
