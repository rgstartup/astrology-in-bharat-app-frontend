"use client";

import React from "react";
import { useExploreExpertsContext } from "@/features/consultants/explore/context/ExploreExpertsContext";
import { ExploreExpertGrid } from "@/features/consultants/explore/components/ExploreExpertGrid";

export default function CardsSlot() {
  const {
    experts,
    loading,
    hasMore,
    handleLoadMore,
    resetFilters,
  } = useExploreExpertsContext();

  return (
    <ExploreExpertGrid
      experts={experts}
      loading={loading}
      hasMore={hasMore}
      onLoadMore={handleLoadMore}
      onResetFilters={resetFilters}
    />
  );
}
