"use client";

import { Badge, Button, Group, Stack, Title } from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

const POPULAR_LANGUAGES = [
  "Hindi",
  "English",
  "Sanskrit",
  "Gujarati",
  "Marathi",
  "Bengali",
  "Tamil",
  "Telugu",
  "Punjabi",
];

/**
 * Language filter chips using unified `aibMaroon` active states.
 */
export function LanguagesFilter() {
  const { filters, toggleLanguage } = useExploreExpertsContext();

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center">
        <Title order={6} className={classes.sectionTitle}>
          Languages
        </Title>
        {filters.languages.length > 0 ? (
          <Badge size="xs" variant="light" color="aibMaroon" radius="xl">
            {filters.languages.length} chosen
          </Badge>
        ) : null}
      </Group>

      <Group wrap="wrap" gap="xs">
        {POPULAR_LANGUAGES.map((lang) => {
          const isSelected = filters.languages.includes(lang);
          const variant = isSelected ? "filled" : "default";
          const color = isSelected ? "aibMaroon" : "gray";

          return (
            <Button
              key={lang}
              size="xs"
              variant={variant}
              color={color}
              radius="md"
              onClick={() => toggleLanguage(lang)}
            >
              {lang}
            </Button>
          );
        })}
      </Group>
    </Stack>
  );
}
