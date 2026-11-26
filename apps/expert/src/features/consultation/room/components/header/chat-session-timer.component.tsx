import { Divider, Group, Stack, Text } from "@mantine/core";

interface ChatSessionTimerProps {
  elapsedTime: number;
  timeLeft: number;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

function ElapsedBlock({ elapsedTime }: { elapsedTime: number }) {
  return (
    <Stack gap={0} align="flex-end" visibleFrom="md">
      <Text size="xs" fw={500} c="#7A5A40">
        Elapsed
      </Text>
      <Text size="xs" fw={600} ff="monospace" c="#2B1608">
        {formatTime(elapsedTime)}
      </Text>
    </Stack>
  );
}

function RemainingBlock({ timeLeft }: { timeLeft: number }) {
  return (
    <Stack gap={0} align="flex-end">
      <Text size="xs" fw={500} c="#7A5A40">
        Left
      </Text>
      <Text size="xs" fw={600} ff="monospace" c="#2B1608">
        {formatTime(timeLeft)}
      </Text>
    </Stack>
  );
}

/**
 * Elapsed / remaining session timer using Mantine typography and brown palette.
 */
export function ChatSessionTimer({ elapsedTime, timeLeft }: ChatSessionTimerProps) {
  return (
    <>
      <Group gap="sm" visibleFrom="sm" wrap="nowrap">
        <ElapsedBlock elapsedTime={elapsedTime} />
        <Divider orientation="vertical" color="#E3CDB5" visibleFrom="md" />
        <RemainingBlock timeLeft={timeLeft} />
      </Group>

      <Text size="xs" fw={600} ff="monospace" c="#2B1608" hiddenFrom="sm">
        Left {formatTime(timeLeft)}
      </Text>
    </>
  );
}
