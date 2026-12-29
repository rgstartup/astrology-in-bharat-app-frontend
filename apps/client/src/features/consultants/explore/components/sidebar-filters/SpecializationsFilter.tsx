"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Checkbox,
  EmptyState,
  Group,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { cx } from "@repo/design/cn";
import { Search } from "@repo/design/lucide";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import classes from "./SidebarFilters.module.css";

/**
 * Searchable specialization checkbox list populated from backend specializations.
 */
export function SpecializationsFilter() {
  const {
    filters,
    specializationsList = [],
    toggleSpecialization,
  } = useExploreExpertsContext();

  const [specSearch, setSpecSearch] = useState("");
  const [showAllSpecs, setShowAllSpecs] = useState(false);

  const allSpecializations = useMemo(() => {
    const bySlug = new Map<string, { slug: string; title: string }>();
    for (const s of specializationsList) {
      if (s.slug && s.title && !bySlug.has(s.slug)) {
        bySlug.set(s.slug, { slug: s.slug, title: s.title });
      }
    }
    return Array.from(bySlug.values());
  }, [specializationsList]);

  const filteredSpecs = allSpecializations.filter((s) =>
    s.title.toLowerCase().includes(specSearch.toLowerCase()),
  );

  const displayedSpecs = useMemo(() => {
    if (specSearch || showAllSpecs) {
      return filteredSpecs;
    }
    return filteredSpecs.slice(0, 6);
  }, [filteredSpecs, showAllSpecs, specSearch]);

  const hasMore = !specSearch && filteredSpecs.length > 6;
  const toggleLabel = showAllSpecs
    ? "Show less"
    : `+${filteredSpecs.length - 6} more`;

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="center">
        <Title order={6} className={classes.sectionTitle}>
          Specializations
        </Title>
        {filters.selectedSpecializations.length > 0 ? (
          <Badge size="xs" variant="light" color="aibMaroon" radius="xl">
            {filters.selectedSpecializations.length} selected
          </Badge>
        ) : null}
      </Group>

      <Stack gap="xs">
        <TextInput
          leftSection={<Search className="w-3.5 h-3.5 text-[#7D8983]" />}
          placeholder="Search skill (e.g. Tarot)"
          value={specSearch}
          onChange={(e) => setSpecSearch(e.currentTarget.value)}
          size="xs"
          radius="md"
        />

        {displayedSpecs.length === 0 ? (
          <EmptyState
            size="xs"
            py="xs"
            description="No specializations available."
          />
        ) : (
          <Stack gap="xs" mah={240} pr={4} style={{ overflowY: "auto" }}>
            {displayedSpecs.map((spec) => {
              const isChecked = filters.selectedSpecializations.includes(
                spec.slug,
              );
              const fontWeight = isChecked ? 600 : 500;

              return (
                <Checkbox
                  key={spec.slug}
                  checked={isChecked}
                  onChange={() => toggleSpecialization(spec.slug)}
                  size="xs"
                  color="aibMaroon"
                  radius="sm"
                  label={
                    <Text fz="xs" fw={fontWeight}>
                      {spec.title}
                    </Text>
                  }
                  className={cx(
                    classes.ratingRow,
                    isChecked && classes.ratingRowActive,
                  )}
                />
              );
            })}
          </Stack>
        )}

        {hasMore ? (
          <button
            type="button"
            onClick={() => setShowAllSpecs(!showAllSpecs)}
            className={classes.showMoreBtn}
          >
            {toggleLabel}
          </button>
        ) : null}
      </Stack>
    </Stack>
  );
}
