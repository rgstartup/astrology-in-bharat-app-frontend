"use client";

import React from "react";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Indicator,
  Select,
  Switch,
  Text,
} from "@mantine/core";
import { cx } from "@repo/design/cn";
import { ArrowUpDown, SlidersHorizontal, X } from "@repo/design/lucide";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import type { ExploreFilterState, SortOption } from "../../types";
import classes from "./ExploreHeader.module.css";
import { ExploreHeroHeader } from "./ExploreHeroHeader";

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating_desc", label: "Highest Rated" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "experience_desc", label: "Experience" },
  { value: "newest", label: "Newest" },
];

interface ExploreHeaderProps {
  filters: ExploreFilterState;
  totalCount: number;
  activeFiltersCount: number;
  onSearchChange: (q: string) => void;
  onToggleSpecialization: (spec: string) => void;
  onResetFilters: () => void;
  onSortChange: (sort: SortOption) => void;
  onOpenMobileFilters: () => void;
}

function DismissIcon({
  onRemove,
  label,
}: {
  onRemove: () => void;
  label: string;
}) {
  return (
    <ActionIcon
      size="xs"
      variant="transparent"
      color="aibMaroon"
      onClick={onRemove}
      aria-label={`Remove ${label} filter`}
    >
      <X className="w-3 h-3" />
    </ActionIcon>
  );
}

function ActiveFilterStrip({
  filters,
  activeFiltersCount,
  onToggleSpecialization,
  onResetFilters,
}: {
  filters: ExploreFilterState;
  activeFiltersCount: number;
  onToggleSpecialization: (spec: string) => void;
  onResetFilters: () => void;
}) {
  const {
    specializationsList = [],
    setOnlyOnline,
    setMinRating,
    setPriceRange,
    toggleLanguage,
  } = useExploreExpertsContext();

  const specTitleBySlug = new Map<string, string>();
  for (const s of specializationsList) {
    if (s.slug && s.title) {
      specTitleBySlug.set(s.slug, s.title);
    }
  }

  if (activeFiltersCount <= 0) return null;

  return (
    <Box className={classes.activeFiltersBar}>
      <Text fz="xs" c="aibInk.4" fw={600}>
        Active filters:
      </Text>

      {filters.onlyOnline ? (
        <Badge
          color="teal.7"
          size="sm"
          variant="light"
          radius="xl"
          rightSection={
            <DismissIcon onRemove={() => setOnlyOnline(false)} label="Online" />
          }
        >
          Online Now
        </Badge>
      ) : null}

      {filters.selectedSpecializations.map((slug) => {
        const label = specTitleBySlug.get(slug) ?? slug;
        return (
          <Badge
            key={slug}
            color="aibMaroon"
            size="sm"
            variant="light"
            radius="xl"
            rightSection={
              <DismissIcon
                onRemove={() => onToggleSpecialization(slug)}
                label={label}
              />
            }
          >
            {label}
          </Badge>
        );
      })}

      {filters.minRating > 0 ? (
        <Badge
          color="aibMaroon"
          size="sm"
          variant="light"
          radius="xl"
          rightSection={
            <DismissIcon
              onRemove={() => setMinRating(0)}
              label={`${filters.minRating}+ rating`}
            />
          }
        >
          {filters.minRating}★ &amp; above
        </Badge>
      ) : null}

      {filters.maxPrice < 1000 ? (
        <Badge
          color="aibMaroon"
          size="sm"
          variant="light"
          radius="xl"
          rightSection={
            <DismissIcon
              onRemove={() => setPriceRange(1000)}
              label="Max price"
            />
          }
        >
          Max ₹{filters.maxPrice}/min
        </Badge>
      ) : null}

      {filters.languages.map((lang) => (
        <Badge
          key={lang}
          color="aibMaroon"
          size="sm"
          variant="light"
          radius="xl"
          rightSection={
            <DismissIcon onRemove={() => toggleLanguage(lang)} label={lang} />
          }
        >
          {lang}
        </Badge>
      ))}

      <Button
        size="xs"
        variant="subtle"
        color="aibMaroon"
        radius="xl"
        onClick={onResetFilters}
      >
        Clear all
      </Button>
    </Box>
  );
}

/**
 * Compact hero + clean primary/secondary filter hierarchy for `/consultants`.
 */
export function ExploreHeader({
  filters,
  totalCount,
  activeFiltersCount,
  onSearchChange,
  onToggleSpecialization,
  onResetFilters,
  onSortChange,
  onOpenMobileFilters,
}: ExploreHeaderProps) {
  const { specializationsList = [], setOnlyOnline } = useExploreExpertsContext();
  const [localQuery, setLocalQuery] = React.useState(filters.searchQuery);

  React.useEffect(() => {
    setLocalQuery(filters.searchQuery);
  }, [filters.searchQuery]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    setLocalQuery(nextVal);
    onSearchChange(nextVal);
  };

  const handleClearSearch = () => {
    setLocalQuery("");
    onSearchChange("");
  };

  const specOptionsBySlug = new Map<string, { slug: string; title: string }>();
  for (const s of specializationsList) {
    if (s.slug && s.title && !specOptionsBySlug.has(s.slug)) {
      specOptionsBySlug.set(s.slug, { slug: s.slug, title: s.title });
    }
  }
  const specOptions = Array.from(specOptionsBySlug.values());

  const countLabel = totalCount === 1 ? "consultant" : "consultants";

  return (
    <Box>
      <ExploreHeroHeader
        searchQuery={localQuery}
        onSearchChange={handleInputChange}
        onClearSearch={handleClearSearch}
      />

      <Box className={classes.toolbarWrapper}>
        <Box className={classes.toolbarInner}>
          <Box className={classes.primaryRow}>
            <Text fz="sm" fw={600} c="aibInk.7" className={classes.countText}>
              {totalCount} {countLabel}
            </Text>

            <Box className={classes.primaryControls}>
              <Box className={classes.availabilityToggle}>
                <Text fz="xs" fw={600} c="aibInk.7">
                  Available Now
                </Text>
                <Switch
                  checked={filters.onlyOnline}
                  onChange={(e) => setOnlyOnline(e.currentTarget.checked)}
                  color="teal.7"
                  size="xs"
                  aria-label="Show online gurus only"
                />
              </Box>

              <Indicator
                inline
                label={activeFiltersCount}
                showZero={false}
                maxValue={9}
                color="aibMaroon"
                size={18}
                offset={4}
              >
                <Button
                  variant="default"
                  size="xs"
                  radius="xl"
                  onClick={onOpenMobileFilters}
                  leftSection={<SlidersHorizontal className="w-3.5 h-3.5" />}
                >
                  All Filters
                </Button>
              </Indicator>

              <Select
                value={filters.sortBy}
                onChange={(val) => {
                  if (val) onSortChange(val as SortOption);
                }}
                data={SORT_OPTIONS}
                size="xs"
                radius="xl"
                allowDeselect={false}
                leftSection={<ArrowUpDown className="w-3.5 h-3.5 text-[#58665F]" />}
                className={classes.sortSelect}
                aria-label="Sort consultants"
              />
            </Box>
          </Box>

          {specOptions.length > 0 ? (
            <Box className={classes.secondaryRow}>
              <Text fz="xs" fw={600} c="aibInk.4" mr={4}>
                Specialties:
              </Text>
              {specOptions.map((spec) => {
                const active = filters.selectedSpecializations.includes(
                  spec.slug,
                );
                return (
                  <button
                    key={spec.slug}
                    type="button"
                    onClick={() => onToggleSpecialization(spec.slug)}
                    className={cx(
                      classes.pillItem,
                      active && classes.pillItemActive,
                    )}
                  >
                    {spec.title}
                  </button>
                );
              })}
            </Box>
          ) : null}

          <ActiveFilterStrip
            filters={filters}
            activeFiltersCount={activeFiltersCount}
            onToggleSpecialization={onToggleSpecialization}
            onResetFilters={onResetFilters}
          />
        </Box>
      </Box>
    </Box>
  );
}
