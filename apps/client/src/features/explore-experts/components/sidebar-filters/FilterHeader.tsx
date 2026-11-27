"use client";

import React from "react";
import { SlidersHorizontal, RotateCcw } from "@repo/design/lucide";
import { Badge, Box, Button, Divider, Group, Stack, Text, Title } from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";

export function FilterHeader() {
  const { activeFiltersCount, resetFilters } = useExploreExpertsContext();

  return (
    <Stack gap="xs">
      <Group justify="apart" align="center">
        <Group gap="xs">
          <Box className="w-8 h-8 rounded-md bg-orange/10 flex items-center justify-center text-orange-600">
            <SlidersHorizontal className="size-4" />
          </Box>
          <Stack gap={0}>
            <Title order={5} className="text-base font-black text-gray-900 font-display">
              Filters
            </Title>
            <Text size="xs" className="text-gray-400 font-medium">
              Refine by skills & rate
            </Text>
          </Stack>
        </Group>

        {activeFiltersCount > 0 && (
          <Button
            size="xs"
            variant="outline"
            color="saffron"
            onClick={resetFilters}
            className="font-bold text-xs uppercase tracking-wider"
            leftSection={<RotateCcw className="size-3" />}
          >
            Reset ({activeFiltersCount})
          </Button>
        )}
      </Group>

      <Divider />
    </Stack>
  );
}
