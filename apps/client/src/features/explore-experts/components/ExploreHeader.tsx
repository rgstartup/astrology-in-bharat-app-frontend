"use client";

import React from "react";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Group,
  Select,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { Search, X, ArrowUpDown, SlidersHorizontal } from "@repo/design/lucide";
import { ExploreFilterState, SortOption } from "../types";
import classes from "./ExploreHeader.module.css";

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

function ActiveCountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <Badge size="sm" variant="light" color="gray" radius="sm">
      {count} active
    </Badge>
  );
}

function MobileFilterCountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <Badge size="xs" color="dark" variant="filled" ml={6}>
      {count}
    </Badge>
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
  if (activeFiltersCount <= 0) return null;

  return (
    <Box className={classes.activeFiltersBar}>
      <Text size="xs" c="dimmed" fw={500}>
        Applied:
      </Text>

      {filters.onlyOnline && (
        <Badge
          color="emerald"
          size="sm"
          variant="light"
          leftSection={<span className="size-1.5 rounded-full bg-emerald-500" />}
        >
          Online
        </Badge>
      )}

      {filters.selectedSpecializations.map((spec) => (
        <Badge
          key={spec}
          color="gray"
          size="sm"
          variant="light"
          className="cursor-pointer"
          rightSection={<X className="size-3" />}
          onClick={() => onToggleSpecialization(spec)}
        >
          {spec}
        </Badge>
      ))}

      {filters.minRating > 0 && (
        <Badge color="gray" size="sm" variant="light">
          {filters.minRating}★ & above
        </Badge>
      )}

      {filters.maxPrice < 1000 && (
        <Badge color="gray" size="sm" variant="light">
          Max ₹{filters.maxPrice}/min
        </Badge>
      )}

      {filters.languages.map((lang) => (
        <Badge key={lang} color="gray" size="sm" variant="light">
          {lang}
        </Badge>
      ))}

      <Button
        size="xs"
        variant="subtle"
        color="gray"
        onClick={onResetFilters}
      >
        Clear all
      </Button>
    </Box>
  );
}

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

  const clearAction = localQuery ? (
    <ActionIcon
      size="sm"
      variant="subtle"
      color="gray"
      onClick={handleClearSearch}
      aria-label="Clear search"
    >
      <X className="size-3.5" />
    </ActionIcon>
  ) : null;

  return (
    <Box className={classes.headerRoot}>
      <Box className={classes.toolbarRow}>
        <Group gap="xs" wrap="nowrap" className="shrink-0">
          <Title order={1} className={classes.heading}>
            Total {totalCount} {totalCount === 1 ? "Consultant" : "Consultants"}
          </Title>
          <ActiveCountBadge count={activeFiltersCount} />
        </Group>

        <Box className={classes.controlsGroup}>
          <Box className={classes.searchWrap}>
            <TextInput
              value={localQuery}
              onChange={handleInputChange}
              placeholder="Search by name, skill, specialization..."
              leftSection={<Search className="size-4 text-slate-400" />}
              rightSection={clearAction}
              radius="md"
              size="sm"
            />
          </Box>

          <Box className={classes.mobileActions}>
            <Select
              placeholder="Sort"
              data={SORT_OPTIONS}
              value={filters.sortBy}
              onChange={(value) => {
                if (value) onSortChange(value as SortOption);
              }}
              rightSection={<ArrowUpDown className="size-3.5 text-slate-400" />}
              radius="md"
              size="sm"
              className={classes.sortSelect}
            />

            <Button
              size="sm"
              variant="default"
              radius="md"
              onClick={onOpenMobileFilters}
              className="lg:hidden shrink-0"
              leftSection={<SlidersHorizontal className="size-3.5 text-slate-600" />}
            >
              Filters
              <MobileFilterCountBadge count={activeFiltersCount} />
            </Button>
          </Box>
        </Box>
      </Box>

      <ActiveFilterStrip
        filters={filters}
        activeFiltersCount={activeFiltersCount}
        onToggleSpecialization={onToggleSpecialization}
        onResetFilters={onResetFilters}
      />
    </Box>
  );
}
