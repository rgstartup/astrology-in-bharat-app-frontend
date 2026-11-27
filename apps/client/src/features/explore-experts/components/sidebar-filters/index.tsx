"use client";

import React from "react";
import { Stack } from "@mantine/core";
import { FilterHeader } from "./FilterHeader";
import { AvailabilityFilter } from "./AvailabilityFilter";
import { SpecializationsFilter } from "./SpecializationsFilter";
import { PriceRangeFilter } from "./PriceRangeFilter";
import { RatingFilter } from "./RatingFilter";
import { ExperienceFilter } from "./ExperienceFilter";
import { LanguagesFilter } from "./LanguagesFilter";
import { ConsultationModeFilter } from "./ConsultationModeFilter";

export * from "./FilterHeader";
export * from "./AvailabilityFilter";
export * from "./SpecializationsFilter";
export * from "./PriceRangeFilter";
export * from "./RatingFilter";
export * from "./ExperienceFilter";
export * from "./LanguagesFilter";
export * from "./ConsultationModeFilter";

export interface ExploreSidebarFiltersProps {
  className?: string;
  [key: string]: any;
}

export function ExploreSidebarFilters({ className }: ExploreSidebarFiltersProps) {
  return (
    <Stack className={`space-y-4 p-6 rounded-md border-2 border-gray-200 shadow-xl shadow-black/5 bg-white ${className || ""}`}>
      <FilterHeader />

      <Stack className="space-y-4">
        <AvailabilityFilter />
        <SpecializationsFilter />
        <PriceRangeFilter />
        <RatingFilter />
        <ExperienceFilter />
        <LanguagesFilter />
        <ConsultationModeFilter />
      </Stack>
    </Stack>
  );
}

export default ExploreSidebarFilters;
