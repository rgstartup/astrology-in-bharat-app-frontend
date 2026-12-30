"use client";

import { Center, Paper, Stack, Text, ThemeIcon, UnstyledButton } from "@mantine/core";
import { Plus } from "@repo/design/lucide";

interface ManageServicesEmptyProps {
  onAdd?: () => void;
}

export default function ManageServicesEmpty({ onAdd }: ManageServicesEmptyProps) {
  return (
    <UnstyledButton onClick={onAdd} h="100%">
      <Paper
        withBorder
        p="md"
        radius="md"
        h="100%"
        mih={110}
        style={{ borderStyle: "dashed" }}
      >
        <Center h="100%">
          <Stack align="center" gap="xs">
            <ThemeIcon variant="light" color="gray" size="md" radius="xl">
              <Plus size={16} />
            </ThemeIcon>
            <Text size="xs" fw={500} c="dimmed" ta="center">
              Add a custom service
            </Text>
          </Stack>
        </Center>
      </Paper>
    </UnstyledButton>
  );
}
