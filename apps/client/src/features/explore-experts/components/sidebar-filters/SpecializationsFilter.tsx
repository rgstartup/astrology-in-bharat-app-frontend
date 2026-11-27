"use client";

import React, { useState, useMemo } from "react";
import { Search } from "@repo/design/lucide";
import {
  Checkbox,
  Group,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";

const DEFAULT_SPECIALIZATIONS = [
  "Vedic Astrology",
  "Tarot Reading",
  "Kundli / Horoscope",
  "Numerology",
  "Vastu Shastra",
  "Palmistry",
  "Nadi Astrology",
  "Lal Kitab",
  "Prashna Kundli",
  "KP Astrology",
  "Face Reading",
  "Gemology",
];

export function SpecializationsFilter() {
  const {
    filters,
    specializationsList = [],
    toggleSpecialization,
  } = useExploreExpertsContext();

  const [specSearch, setSpecSearch] = useState("");
  const [showAllSpecs, setShowAllSpecs] = useState(false);

  const allSpecializations = useMemo(() => {
    if (specializationsList && specializationsList.length > 0) {
      const titles = specializationsList.map((s) => s.title);
      return Array.from(new Set([...titles, ...DEFAULT_SPECIALIZATIONS]));
    }
    return DEFAULT_SPECIALIZATIONS;
  }, [specializationsList]);

  const filteredSpecs = allSpecializations.filter((s) =>
    s.toLowerCase().includes(specSearch.toLowerCase())
  );

  const displayedSpecs = specSearch
    ? filteredSpecs
    : showAllSpecs
      ? filteredSpecs
      : filteredSpecs.slice(0, 6);

  const hasMore = !specSearch && filteredSpecs.length > 6;

  return (
    <Stack className="space-y-2">
      <Group justify="apart">
        <Title order={6} className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Specializations
        </Title>
        {filters.selectedSpecializations.length > 0 && (
          <Text size="xs" className="text-saffron font-bold">
            {filters.selectedSpecializations.length} selected
          </Text>
        )}
      </Group>

      <Stack className="space-y-2">
        <TextInput
          leftSection={<Search size={14} className="text-gray-400" />}
          placeholder="Search skill (e.g. Tarot)"
          value={specSearch}
          onChange={(e) => setSpecSearch(e.target.value)}
          size="xs"
          radius="md"
          className="text-xs bg-gray-50 border border-gray-200 focus:border-saffron"
        />

        <Stack className="max-h-[240px] overflow-y-auto pr-1 space-y-2">
          {displayedSpecs.map((spec) => {
            const isChecked = filters.selectedSpecializations.includes(spec);
            return (
              <Checkbox
                key={spec}
                checked={isChecked}
                onChange={() => toggleSpecialization(spec)}
                size="sm"
                radius="md"
                label={
                  <Group justify="apart">
                    <Text size="xs" className="text-gray-700">
                      {spec}
                    </Text>
                  </Group>
                }
                className={
                  isChecked
                    ? "bg-orange/10 border-orange/40 text-orange font-bold"
                    : "bg-white border-gray-100 hover:border-gray-200 text-gray-700 hover:bg-gray-50"
                }
              />
            );
          })}
        </Stack>

        {hasMore && (
          <button
            type="button"
            onClick={() => setShowAllSpecs(!showAllSpecs)}
            className="w-full text-center py-1.5 text-xs font-bold text-saffron hover:text-[#d35400] transition-colors cursor-pointer mt-1"
          >
            {showAllSpecs ? "▲ Show less" : `▼ +${filteredSpecs.length - 6} more`}
          </button>
        )}
      </Stack>
    </Stack>
  );
}
