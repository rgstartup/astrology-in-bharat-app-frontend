"use client";

import { Box, Group, Skeleton, Stack } from "@mantine/core";

/**
 * Loading skeleton for the header notification dropdown list.
 */
const NotificationSkeleton = ({ show }: { show: boolean }) => {
  if (!show) return null;

  return (
    <Stack gap={0}>
      {[1, 2, 3].map((i) => (
        <Box
          key={i}
          p="md"
          style={{ borderBottom: "1px solid var(--app-border)" }}
        >
          <Group justify="space-between" mb="xs">
            <Skeleton height={14} width="50%" radius="sm" />
            <Skeleton height={8} width={16} radius="xl" />
          </Group>
          <Skeleton height={11} width="100%" radius="sm" mb={6} />
          <Skeleton height={11} width="75%" radius="sm" />
          <Skeleton height={9} width="28%" radius="sm" mt="sm" />
        </Box>
      ))}
    </Stack>
  );
};

export default NotificationSkeleton;
