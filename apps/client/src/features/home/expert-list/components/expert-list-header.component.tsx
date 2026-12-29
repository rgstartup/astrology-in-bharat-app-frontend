"use client";

import { useEffect, useMemo, useState } from "react";
import { ActionIcon, Badge, Group, TextInput } from "@mantine/core";
import { Search, X } from "@repo/design/lucide";
import type { Specialization } from "@repo/lib";
import { useTranslations } from "next-intl";
import { useExpertListStore } from "@/store/expertListStore";
import { fetchSpecializations } from "../api/fetch-specializations";
import styles from "../expert-list.module.css";
import { ExpertFilterMenu } from "./expert-filter-menu";
import { ExpertSpecializationPills } from "./expert-specialization-pills";

export interface ExpertListHeaderProps {
  title?: string;
}

/**
 * Mantine-first header for the home Featured Experts section with search,
 * filter menu, active filter chips, and specialization pills.
 */
export const ExpertListHeader = ({ title }: ExpertListHeaderProps) => {
  const t = useTranslations("Home");
  const {
    searchQuery,
    setSearchQuery,
    selectedSpecializations,
    toggleSpecialization,
    clearSpecializations,
    filterState,
    setFilterState,
    setLoading,
  } = useExpertListStore();

  const [specializations, setSpecializations] = useState<Specialization[]>([]);

  useEffect(() => {
    setLoading(true);
    fetchSpecializations()
      .then((result) => {
        if (!result.ok || !result.data) return;
        const data = (result.data as { data?: Specialization[] }).data ?? result.data;
        setSpecializations(Array.isArray(data) ? data : []);
      })
      .finally(() => setLoading(false));
  }, [setLoading]);

  const activeFilters = useMemo(() => {
    const list: { key: string; label: string; onRemove: () => void }[] = [];

    if (filterState.onlyOnline) {
      list.push({
        key: "online",
        label: "Online Now",
        onRemove: () => setFilterState({ ...filterState, onlyOnline: false }),
      });
    }
    if (filterState.sortBy && filterState.sortBy !== "newest") {
      list.push({
        key: "sort",
        label: `Sort: ${filterState.sortBy}`,
        onRemove: () => setFilterState({ ...filterState, sortBy: "newest" }),
      });
    }
    if (filterState.minRating > 0) {
      list.push({
        key: "rating",
        label: `${filterState.minRating}+ Stars`,
        onRemove: () => setFilterState({ ...filterState, minRating: 0 }),
      });
    }
    if (filterState.language) {
      list.push({
        key: "lang",
        label: filterState.language,
        onRemove: () => setFilterState({ ...filterState, language: "" }),
      });
    }

    return list;
  }, [filterState, setFilterState]);

  const clearButton =
    searchQuery.length > 0 ? (
      <ActionIcon
        size="sm"
        variant="subtle"
        color="gray"
        radius="xl"
        onClick={() => setSearchQuery("")}
        aria-label="Clear search"
      >
        <X className="w-3.5 h-3.5" />
      </ActionIcon>
    ) : null;

  return (
    <div className={styles.headerRoot}>
      <div className={styles.topBar}>
        <div>
          <h2 className={`section-heading-premium mb-0 ${styles.headerTitle}`}>
            <span>{title || t("expertSection.title")}</span>
          </h2>
        </div>

        <div className={styles.controlsBar}>
          <TextInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.currentTarget.value)}
            placeholder={t("expertSection.searchPlaceholder") || "Search astrologers..."}
            radius="xl"
            size="sm"
            leftSection={<Search className="w-4 h-4" color="var(--app-text-secondary)" />}
            rightSection={clearButton}
            className={styles.searchInputWrap}
          />
          <ExpertFilterMenu activeCount={activeFilters.length} />
        </div>
      </div>

      <ExpertSpecializationPills
        specializations={specializations}
        selectedSlugs={selectedSpecializations}
        onToggle={toggleSpecialization}
        onClear={clearSpecializations}
        allLabel={t("expertSection.all") || "All"}
      />

      {activeFilters.length > 0 ? (
        <Group gap="xs" mt="sm">
          {activeFilters.map((item) => (
            <Badge
              key={item.key}
              variant="filled"
              color="aibOrange"
              c="aibInk.9"
              radius="xl"
              size="sm"
              rightSection={
                <ActionIcon
                  size="xs"
                  variant="transparent"
                  c="aibInk.9"
                  onClick={item.onRemove}
                  aria-label={`Remove ${item.label}`}
                >
                  <X className="w-3 h-3" />
                </ActionIcon>
              }
            >
              {item.label}
            </Badge>
          ))}
        </Group>
      ) : null}
    </div>
  );
};

export default ExpertListHeader;
