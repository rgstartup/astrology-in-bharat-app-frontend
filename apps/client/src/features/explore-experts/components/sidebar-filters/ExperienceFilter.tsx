"use client";

import React from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";

const EXPERIENCE_OPTIONS = [
  { val: 0, label: "All Years" },
  { val: 5, label: "5+ Years" },
  { val: 10, label: "10+ Years" },
  { val: 15, label: "15+ Years" },
];

export function ExperienceFilter() {
  const { filters, setMinExperience } = useExploreExpertsContext();

  return (
    <Stack className="space-y-2">
      <Text size="xs" className="font-bold uppercase tracking-wider text-gray-500">
        Experience
      </Text>

      <Group wrap="wrap" gap="xs">
        {EXPERIENCE_OPTIONS.map(({ val, label }) => {
          const active = filters.minExperience === val;
          return (
            <Button
              key={val}
              size="xs"
              variant={active ? "filled" : "outline"}
              color={active ? "saffron" : "gray"}
              radius="md"
              onClick={() => setMinExperience(val)}
              className={
                active
                  ? "bg-saffron text-white border-saffron shadow-sm font-extrabold text-xs py-1.5 px-2"
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:border-saffron/30 hover:bg-saffron/5 text-xs py-1.5 px-2 font-bold"
              }
            >
              {label}
            </Button>
          );
        })}
      </Group>
    </Stack>
  );
}
