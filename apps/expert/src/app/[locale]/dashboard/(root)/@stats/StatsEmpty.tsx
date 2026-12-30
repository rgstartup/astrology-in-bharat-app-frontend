"use client";

import { Center, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { CalendarCheck } from "@repo/design/lucide";

export default function StatsEmpty() {
  return (
    <Paper withBorder p="xl" radius="md" bg="white">
      <Center py="md">
        <Stack align="center" gap="xs" ta="center">
          <ThemeIcon variant="light" color="gray" size={48} radius="xl">
            <CalendarCheck size={22} />
          </ThemeIcon>
          <Text fw={600} size="md">
            No stats available
          </Text>
          <Text size="sm" c="dimmed">
            Stats will appear here once you start taking consultations.
          </Text>
        </Stack>
      </Center>
    </Paper>
  );
}
