"use client";

import React from "react";
import {
  Badge,
  Checkbox,
  Group,
  Rating,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

const RATING_OPTIONS = [
  { val: 4.5, label: "4.5 & above" },
  { val: 4.0, label: "4.0 & above" },
  { val: 3.0, label: "3.0 & above" },
  { val: 0, label: "All Ratings" },
];

function RatingPreview({ val }: { val: number }) {
  if (val <= 0) {
    return (
      <Text span size="xs" fw={600} c="dimmed">
        ★
      </Text>
    );
  }
  return <Rating value={val} fractions={2} readOnly size="xs" />;
}

function ActiveRatingBadge({ minRating }: { minRating: number }) {
  if (minRating <= 0) return null;
  return (
    <Badge size="xs" variant="light" color="gray">
      {minRating}★ & above
    </Badge>
  );
}

export function RatingFilter() {
  const { filters, setMinRating } = useExploreExpertsContext();

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center">
        <Title order={6} className={classes.sectionTitle}>
          Customer Rating
        </Title>
        <ActiveRatingBadge minRating={filters.minRating} />
      </Group>

      <Stack gap="xs">
        {RATING_OPTIONS.map(({ val, label }) => {
          const active = filters.minRating === val;
          return (
            <Checkbox
              key={val}
              checked={active}
              onChange={() => setMinRating(val)}
              size="xs"
              color="dark"
              radius="xl"
              label={
                <Group gap={6} wrap="nowrap">
                  <RatingPreview val={val} />
                  <Text size="xs" fw={active ? 600 : 500}>
                    {label}
                  </Text>
                </Group>
              }
              className={active ? classes.ratingRowActive : classes.ratingRow}
            />
          );
        })}
      </Stack>
    </Stack>
  );
}
