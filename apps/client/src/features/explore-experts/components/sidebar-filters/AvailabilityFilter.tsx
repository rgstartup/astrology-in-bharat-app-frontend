"use client";

import React from "react";
import { Box, Group, Paper, Stack, Text, Title, Switch } from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

export function AvailabilityFilter() {
  const { filters, setOnlyOnline } = useExploreExpertsContext();
  const dotClass = filters.onlyOnline
    ? `${classes.statusDot} ${classes.statusDotOnline}`
    : classes.statusDot;

  return (
    <Paper withBorder radius="md" p="sm" className={classes.availabilityCard}>
      <Group justify="space-between" gap="xs" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          <Box className={dotClass} />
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
          color="saffron"
          size="sm"
        />
      </Group>
    </Paper>
  );
}
