"use client";

import { useState, type ReactNode } from "react";
import { Box, Button, Collapse, Group, Progress, Stack, Text } from "@mantine/core";
import { ChevronDown, ChevronUp } from "@repo/design/lucide";
import styles from "./horoscope.module.css";

interface HoroscopeAspectCardProps {
  label: string;
  value: number;
  description: string;
  color: string;
  icon: ReactNode;
}

function splitTakeawayAndRest(text: string): {
  takeaway: string;
  remainder: string;
} {
  const normalized = text.replace(/\s+/g, " ").trim();
  const sentenceEnd = normalized.search(/[.!?।]\s+/);
  if (sentenceEnd !== -1 && sentenceEnd < normalized.length - 2) {
    return {
      takeaway: normalized.slice(0, sentenceEnd + 1),
      remainder: normalized.slice(sentenceEnd + 1).trim(),
    };
  }
  return { takeaway: normalized, remainder: "" };
}

/**
 * Scannable horoscope category block with icon, tabular percentage score,
 * restrained horizontal Progress bar, key takeaway, and expandable full text.
 */
export function HoroscopeAspectCard({
  label,
  value,
  description,
  color,
  icon,
}: HoroscopeAspectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { takeaway, remainder } = splitTakeawayAndRest(description);
  const hasMore = remainder.length > 0;

  return (
    <Box className={styles.aspectItem}>
      <Stack gap="xs">
        <Group justify="space-between" align="center" wrap="nowrap">
          <Group gap={8} wrap="nowrap">
            {icon}
            <Text fz="sm" fw={600} c="jet.7">
              {label}
            </Text>
          </Group>
          <Text
            fz="md"
            fw={600}
            c="jet.7"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {value}%
          </Text>
        </Group>

        <Progress
          value={value}
          color={color}
          bg="var(--app-border)"
          size="sm"
          radius="xl"
          aria-label={`${label} score ${value}%`}
        />

        <Text component="p" className={styles.aspectTakeaway}>
          {takeaway}
        </Text>

        {hasMore ? (
          <>
            <Collapse expanded={expanded}>
              <Text component="p" className={styles.aspectDetail}>
                {remainder}
              </Text>
            </Collapse>

            <Box>
              <Button
                variant="subtle"
                color="garnet"
                size="compact-xs"
                px={0}
                rightSection={
                  expanded ? (
                    <ChevronUp size={13} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={13} aria-hidden="true" />
                  )
                }
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? "Show less" : "Read more"}
              </Button>
            </Box>
          </>
        ) : null}
      </Stack>
    </Box>
  );
}
