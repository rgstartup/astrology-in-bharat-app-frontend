"use client";

import { Button, Group, Stack, Title } from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

const EXPERIENCE_OPTIONS = [
  { val: 0, label: "All Years" },
  { val: 5, label: "5+ Years" },
  { val: 10, label: "10+ Years" },
  { val: 15, label: "15+ Years" },
];

/**
 * Experience filter chips using unified `aibMaroon` active states.
 */
export function ExperienceFilter() {
  const { filters, setMinExperience } = useExploreExpertsContext();

  return (
    <Stack gap="xs">
      <Title order={6} className={classes.sectionTitle}>
        Experience
      </Title>

      <Group wrap="wrap" gap="xs">
        {EXPERIENCE_OPTIONS.map(({ val, label }) => {
          const active = filters.minExperience === val;
          const variant = active ? "filled" : "default";
          const color = active ? "aibMaroon" : "gray";

          return (
            <Button
              key={val}
              size="xs"
              variant={variant}
              color={color}
              radius="md"
              onClick={() => setMinExperience(val)}
            >
              {label}
            </Button>
          );
        })}
      </Group>
    </Stack>
  );
}
