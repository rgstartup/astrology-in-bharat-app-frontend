"use client";

import { Center, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { AlertCircle } from "@repo/design/lucide";

export default function ConsultationRatingsEmpty() {
  return (
    <Paper withBorder p="xl" radius="md" bg="white">
      <Center py="md">
        <Stack align="center" gap="xs" ta="center">
          <ThemeIcon variant="light" color="gray" size={48} radius="xl">
            <AlertCircle size={22} />
          </ThemeIcon>
          <Text fw={600} size="md">
            No reviews yet
          </Text>
          <Text size="sm" c="dimmed">
            Client reviews will appear here after consultations.
          </Text>
        </Stack>
      </Center>
    </Paper>
  );
}
