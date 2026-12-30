"use client";

import { Stack, Text, Title } from "@mantine/core";
import { useAuthStore } from "@/store/auth.store";

export function DashboardWelcome() {
  const user = useAuthStore((state) => state.user);
  const userName = user?.name || "Expert";

  return (
    <Stack gap={4}>
      <Title order={2} fz={{ base: "xl", sm: 24 }} fw={700}>
        Welcome back, {userName}!
      </Title>
      <Text size="sm" c="dimmed">
        Here&apos;s what&apos;s happening with your consultations today.
      </Text>
    </Stack>
  );
}
