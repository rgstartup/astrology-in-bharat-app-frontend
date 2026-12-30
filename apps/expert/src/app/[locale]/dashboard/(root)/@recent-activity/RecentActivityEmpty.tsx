"use client";

import { Center, Text } from "@mantine/core";

export default function RecentActivityEmpty() {
  return (
    <Center py="xl">
      <Text size="sm" c="dimmed">
        No recent activity found.
      </Text>
    </Center>
  );
}
