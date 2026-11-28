"use client";

import { Box, Group, Paper, Stack, Switch, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

/**
 * Online-only availability toggle card using `maroonTheme` status tokens.
 */
export function AvailabilityFilter() {
  const { filters, setOnlyOnline } = useExploreExpertsContext();

  return (
    <Paper radius="md" p="sm" className={classes.availabilityCard}>
      <Group justify="space-between" gap="xs" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          <Box
            className={cx(
              classes.statusDot,
              filters.onlyOnline && classes.statusDotOnline,
            )}
          />
          <Stack gap={0}>
            <Title order={6} className={classes.availabilityTitle}>
              Available Now
            </Title>
            <Text className={classes.availabilitySubtitle}>
              Show online gurus only
            </Text>
          </Stack>
        </Group>

        <Switch
          checked={filters.onlyOnline}
          onChange={(e) => setOnlyOnline(e.currentTarget.checked)}
          color="teal.7"
          size="sm"
          aria-label="Show online gurus only"
        />
      </Group>
    </Paper>
  );
}
