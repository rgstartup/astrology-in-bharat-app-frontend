"use client";

import { Divider, Stack } from "@mantine/core";
import { AvailabilityFilter } from "./AvailabilityFilter";
import { ConsultationModeFilter } from "./ConsultationModeFilter";
import { ExperienceFilter } from "./ExperienceFilter";
import { LanguagesFilter } from "./LanguagesFilter";
import { PriceRangeFilter } from "./PriceRangeFilter";
import { RatingFilter } from "./RatingFilter";
import { SpecializationsFilter } from "./SpecializationsFilter";

export interface ExploreSidebarFiltersProps {
  className?: string;
}

/**
 * Clean vertical list of multi-facet filter groups inside the `/consultants` drawer.
 */
export function ExploreSidebarFilters({
  className,
}: ExploreSidebarFiltersProps) {
  return (
    <Stack gap="lg" className={className}>
      <AvailabilityFilter />
      <Divider color="var(--app-border)" />
      <SpecializationsFilter />
      <Divider color="var(--app-border)" />
      <PriceRangeFilter />
      <Divider color="var(--app-border)" />
      <RatingFilter />
      <Divider color="var(--app-border)" />
      <ExperienceFilter />
      <Divider color="var(--app-border)" />
      <LanguagesFilter />
      <Divider color="var(--app-border)" />
      <ConsultationModeFilter />
    </Stack>
  );
}

export default ExploreSidebarFilters;
