"use client";

import React from "react";
import { Button, Group, Stack, Text, Title } from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";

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

export function LanguagesFilter() {
  const { filters, toggleLanguage } = useExploreExpertsContext();

  return (
    <Stack className="space-y-2">
      <Group justify="apart">
        <Title order={6} className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Languages
        </Title>
        {filters.languages.length > 0 && (
          <Text size="xs" className="font-bold text-saffron">
            {filters.languages.length} chosen
          </Text>
        )}
      </Group>

      <Group wrap="wrap" gap="xs">
        {POPULAR_LANGUAGES.map((lang) => {
          const isSelected = filters.languages.includes(lang);
          return (
            <Button
              key={lang}
              size="xs"
              variant={isSelected ? "filled" : "outline"}
              color={isSelected ? "saffron" : "gray"}
              radius="md"
              onClick={() => toggleLanguage(lang)}
              className={
                isSelected
                  ? "bg-saffron text-white border-saffron shadow-xs font-bold text-xs px-2.5 py-1"
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 text-xs px-2.5 py-1 font-semibold"
              }
            >
              {lang}
            </Button>
          );
        })}
      </Group>
    </Stack>
  );
}
