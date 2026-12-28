import type { ReactNode } from "react";
import { Center, Group, RingProgress, Stack, Text } from "@mantine/core";
import styles from "../daily-horoscope.module.css";

interface AspectScoreRingProps {
  label: string;
  value: number;
  snippet: string;
  color: string;
  icon: ReactNode;
}

/**
 * Server Component rendering one horoscope aspect (Love, Career, Health, Wealth)
 * with a Mantine RingProgress meter, tabular percentage, and 1-line forecast snippet.
 */
export function AspectScoreRing({
  label,
  value,
  snippet,
  color,
  icon,
}: AspectScoreRingProps) {
  return (
    <div className={styles.aspectRow}>
      <RingProgress
        size={72}
        thickness={6}
        roundCaps
        sections={[{ value, color }]}
        label={
          <Center>
            <Text fz="xs" fw={700} c="aibInk.7" className={styles.metricValue}>
              {value}%
            </Text>
          </Center>
        }
      />

      <Stack gap={4} flex={1} miw={0}>
        <Group gap={6} wrap="nowrap">
          {icon}
          <Text fz="sm" fw={700} c="aibInk.7">
            {label}
          </Text>
        </Group>
        <Text fz="xs" lh={1.45} c="aibInk.5" lineClamp={2}>
          {snippet}
        </Text>
      </Stack>
    </div>
  );
}
