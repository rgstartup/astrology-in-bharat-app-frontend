"use client";

import type { ExpertListingItem as Expert } from "@repo/lib/contracts/index";
import { ExploreExpertGrid } from "./components/ExploreExpertGrid";
import { ExploreHeader } from "./components/header/ExploreHeader";
import { ExploreMobileFiltersDrawer } from "./components/header/ExploreMobileFiltersDrawer";
import classes from "./components/ExplorePage.module.css";
import {
  ExploreExpertsProvider,
  useExploreExpertsContext,
} from "./context/ExploreExpertsContext";

export interface ExploreExpertsPageProps {
  initialExperts?: Expert[];
  initialTotal?: number;
  initialHasNextPage?: boolean;
}

function ExploreExpertsContent() {
  const {
    filters,
    experts,
    loading,
    hasMore,
    totalCount,
    activeFiltersCount,
    isMobileFiltersOpen,
    setIsMobileFiltersOpen,
    handleLoadMore,
    setSearchQuery,
    toggleSpecialization,
    setSortBy,
    resetFilters,
  } = useExploreExpertsContext();

  return (
    <div className={classes.pageRoot}>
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

      <div className={classes.gridContainer}>
        <main className={classes.mainGrid}>
          <ExploreExpertGrid
            experts={experts}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
            onResetFilters={resetFilters}
          />
        </main>
      </div>

      <ExploreMobileFiltersDrawer
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
      />
    </div>
  );
}

/**
 * Full-width `/consultants` directory page entry.
 */
export function ExploreExpertsPage({
  initialExperts,
  initialTotal,
  initialHasNextPage,
}: ExploreExpertsPageProps) {
  return (
    <ExploreExpertsProvider
      initialExperts={initialExperts}
      initialTotal={initialTotal}
      initialHasNextPage={initialHasNextPage}
    >
      <ExploreExpertsContent />
    </ExploreExpertsProvider>
  );
}

export default ExploreExpertsPage;
