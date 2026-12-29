"use client";

import React from "react";
import { useExploreExpertsContext } from "@/features/consultants/explore/context/ExploreExpertsContext";
import { ExploreHeader } from "@/features/consultants/explore/components/header/ExploreHeader";
import { ExploreMobileFiltersDrawer } from "@/features/consultants/explore/components/header/ExploreMobileFiltersDrawer";

export default function HeaderSlot() {
  const {
    filters,
    totalCount,
    activeFiltersCount,
    setSearchQuery,
    toggleSpecialization,
    resetFilters,
    setSortBy,
    isMobileFiltersOpen,
    setIsMobileFiltersOpen,
  } = useExploreExpertsContext();

  return (
    <>
      {/* Top Header with Search Bar, Sort Dropdown & Control Bar */}
      <ExploreHeader
        filters={filters}
        totalCount={totalCount}
        activeFiltersCount={activeFiltersCount}
        onSearchChange={setSearchQuery}
        onToggleSpecialization={toggleSpecialization}
        onResetFilters={resetFilters}
        onSortChange={setSortBy}
        onOpenMobileFilters={() => setIsMobileFiltersOpen(true)}
      />

      {/* Mobile Filters Drawer */}
      <ExploreMobileFiltersDrawer
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
      />
    </>
  );
}
