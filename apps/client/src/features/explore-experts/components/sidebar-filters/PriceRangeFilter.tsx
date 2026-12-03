"use client";

import {
  Badge,
  Button,
  Group,
  SimpleGrid,
  Slider,
  Stack,
  Title,
} from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

const PRICE_PRESETS = [
  { label: "Under ₹30", max: 30 },
  { label: "₹30 - ₹60", max: 60 },
  { label: "₹60 - ₹100", max: 100 },
  { label: "Any", max: 1000 },
];

/**
 * Max price slider and preset buttons using `aibTheme` `aibMaroon` tokens.
 */
export function PriceRangeFilter() {
  const { filters, setPriceRange } = useExploreExpertsContext();

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center">
        <Title order={6} className={classes.sectionTitle}>
          Max Price
        </Title>
        <Badge variant="light" color="aibMaroon" size="sm" radius="xl">
          ₹{filters.maxPrice}/min
        </Badge>
      </Group>

      <Slider
        min={10}
        max={1000}
        step={10}
        value={filters.maxPrice}
        onChange={setPriceRange}
        size="xs"
        color="aibMaroon"
        my="xs"
      />

      <Stack gap="xs">
        <div className={classes.priceRangeLabels}>
          <span>₹10/min</span>
          <span>₹500/min</span>
          <span>₹1000/min</span>
        </div>

        <SimpleGrid cols={2} spacing="xs">
          {PRICE_PRESETS.map((preset) => {
            const active = filters.maxPrice === preset.max;
            const variant = active ? "filled" : "default";
            const color = active ? "aibMaroon" : "gray";

            return (
              <Button
                key={preset.label}
                size="xs"
                variant={variant}
                color={color}
                radius="md"
                onClick={() => setPriceRange(preset.max)}
                className={classes.pricePresetBtn}
              >
                {preset.label}
              </Button>
            );
          })}
        </SimpleGrid>
      </Stack>
    </Stack>
  );
}
