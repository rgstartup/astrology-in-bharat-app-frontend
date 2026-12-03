"use client";

import {
  Box,
  Button,
  Divider,
  Group,
  Indicator,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { RotateCcw, SlidersHorizontal } from "@repo/design/lucide";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

/**
 * Header row for the `/consultants` sidebar filter panel with unconditional
 * active filter Indicator and reset action.
 */
export function FilterHeader() {
  const { activeFiltersCount, resetFilters } = useExploreExpertsContext();

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          <Indicator
            inline
            label={activeFiltersCount}
            showZero={false}
            maxValue={9}
            color="aibMaroon"
            size={18}
            offset={2}
          >
            <Box className={classes.filterIconBadge}>
              <SlidersHorizontal className="w-4 h-4" />
            </Box>
          </Indicator>
          <Stack gap={0}>
            <Title order={5} fz="sm" fw={700} c="aibInk.7">
              Filters
            </Title>
            <Text fz="xs" c="aibInk.4" fw={500}>
              Refine by skills &amp; rate
            </Text>
          </Stack>
        </Group>

        <Button
          size="xs"
          variant="light"
          color="aibMaroon"
          radius="xl"
          disabled={activeFiltersCount === 0}
          onClick={resetFilters}
          leftSection={<RotateCcw className="w-3 h-3" />}
        >
          Reset
        </Button>
      </Group>

      <Divider color="var(--app-border)" />
    </Stack>
  );
}
