"use client";

import React from "react";
import { Chip, Group, Stack, Text } from "@mantine/core";
import { useTranslations } from "next-intl";

export const AVAILABLE_LANGUAGES = [
  { id: "English", label: "English", native: "English" },
  { id: "Hindi", label: "Hindi", native: "हिन्दी" },
  { id: "Bengali", label: "Bengali", native: "বাংলা" },
  { id: "Marathi", label: "Marathi", native: "मराठी" },
  { id: "Telugu", label: "Telugu", native: "తెలుగు" },
  { id: "Tamil", label: "Tamil", native: "தமிழ்" },
  { id: "Gujarati", label: "Gujarati", native: "ગુજરાતી" },
  { id: "Kannada", label: "Kannada", native: "ಕನ್ನಡ" },
  { id: "Punjabi", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { id: "Malayalam", label: "Malayalam", native: "മലയാളം" },
];

interface LanguageSelectorProps {
  selected: string[];
  onChange: (languages: string[]) => void;
}

/**
 * Multi-select language chips using Mantine Chip.Group.
 */
export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selected = [],
  onChange,
}) => {
  const t = useTranslations("Auth.onboard.selectors");

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="baseline" wrap="wrap">
        <div>
          <Text fw={600} size="sm" c="aibInk.8">
            {t("languagesLabel")}
          </Text>
          <Text size="xs" c="aibInk.5">
            {t("languagesHint")}
          </Text>
        </div>
        <Text size="xs" fw={500} c="aibOrange.7">
          {t("selectedCount", { count: selected.length })}
        </Text>
      </Group>

      <Chip.Group multiple value={selected} onChange={onChange}>
        <Group gap="xs" wrap="wrap">
          {AVAILABLE_LANGUAGES.map((lang) => {
            const label =
              lang.id === lang.native
                ? lang.native
                : `${lang.native} (${lang.label})`;
            return (
              <Chip
                key={lang.id}
                value={lang.id}
                color="aibOrange"
                variant="outline"
                radius="xl"
              >
                {label}
              </Chip>
            );
          })}
        </Group>
      </Chip.Group>
    </Stack>
  );
};
