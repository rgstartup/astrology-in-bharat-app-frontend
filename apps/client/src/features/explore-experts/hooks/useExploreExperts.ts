"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { clientAPI, API_ROUTES } from "@/actions";
import { usePresenceStore } from "@/store/presenceStore";
import { ExpertClientStatus, toExpertStatus } from "@/realtime/types/presence";
import type { Specialization } from "@repo/lib";
import { fetchSpecializations } from "../api/fetch-specializations";
import { ExploreFilterState, SortOption, ConsultationMode } from "../types";
import type { ExpertListingItem } from "@repo/lib/contracts/index";

export const defaultFilters: ExploreFilterState = {
  searchQuery: "",
  selectedSpecializations: [],
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,
  minExperience: 0,
  languages: [],
  onlyOnline: false,
  serviceType: "all",
  sortBy: "recommended",
};

export function useExploreExperts(initialExperts?: ExpertListingItem[]) {
  const [filters, setFilters] = useState<ExploreFilterState>(defaultFilters);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [experts, setExperts] = useState<ExpertListingItem[]>(
    initialExperts && initialExperts.length > 0 ? initialExperts : [],
  );
  const [loading, setLoading] = useState<boolean>(
    !initialExperts || initialExperts.length === 0,
  );
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState<number>(
    initialExperts ? initialExperts.length : 0,
  );
  const [specializationsList, setSpecializationsList] = useState<
    Specialization[]
  >([]);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // SSR/initial seed path skips fetchExperts (and its subscribe), so join
  // presence rooms here — otherwise cards go stale until reload/filter change.
  useEffect(() => {
    if (!initialExperts || initialExperts.length === 0) return;
    const store = usePresenceStore.getState();

    store.batchSetExpertStatus(
      initialExperts.map((item) => ({
        expertId: Number(item.id),
        status: toExpertStatus(
          item.status ?? item.isAvailableForConsultation ?? item.is_available,
        ),
        lastSeenAt: item.lastSeenAt ?? item.last_seen_at ?? null,
      })),
    );
    store.subscribeManyToExperts(initialExperts.map((item) => Number(item.id)));
  }, []);

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(filters.searchQuery.trim());
    }, 350);
    return () => clearTimeout(handler);
  }, [filters.searchQuery]);

  // Fetch available specializations on mount
  useEffect(() => {
    fetchSpecializations().then((result) => {
      if (!result.ok) return;
      const list = result.data;
      if (list && list.length > 0) {
        setSpecializationsList(list);
      }
    });
  }, []);

  // Subscribe to centralized presence store
  const presenceMap = usePresenceStore((state) => state.presenceMap);
  const isPresenceLive = usePresenceStore((state) => state.isLive);

  useEffect(() => {
    setExperts((prev) =>
      prev.map((exp) => {
        if (!isPresenceLive) {
          return {
            ...exp,
            isAvailableForConsultation: false,
            is_available: false,
            status: ExpertClientStatus.OFFLINE,
            is_busy: false,
          };
        }

        const presence = presenceMap[Number(exp.id)];
        if (!presence) return exp;

        return {
          ...exp,
          isAvailableForConsultation: presence.isAvailableForConsultation,
          is_available: presence.isAvailableForConsultation,
          status: presence.status,
          is_busy: presence.status === "busy",
        };
      }),
    );
  }, [presenceMap, isPresenceLive]);

  // Keep refs to avoid unnecessary recreations of fetchExperts
  const filtersRef = useRef(filters);
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  const debouncedSearchRef = useRef(debouncedSearch);
  useEffect(() => {
    debouncedSearchRef.current = debouncedSearch;
  }, [debouncedSearch]);

  // Build query string for API
  const buildQuery = useCallback((currentPage: number) => {
    const currentFilters = filtersRef.current;
    const currentSearch = debouncedSearchRef.current;
    const params = new URLSearchParams();
    params.append("limit", "10");
    params.append("page", String(currentPage));

    if (currentSearch) {
      params.append("q", currentSearch);
    }

    if (currentFilters.selectedSpecializations.length > 0) {
      params.append(
        "specializations",
        currentFilters.selectedSpecializations.join(","),
      );
    }

    if (currentFilters.onlyOnline) {
      params.append("online", "true");
    }

    if (currentFilters.minRating > 0) {
      params.append("minRating", String(currentFilters.minRating));
    }

    if (currentFilters.minExperience > 0) {
      params.append("minExperience", String(currentFilters.minExperience));
    }

    if (currentFilters.minPrice > 0) {
      params.append("minPrice", String(currentFilters.minPrice));
    }

    if (currentFilters.maxPrice < 1000) {
      params.append("maxPrice", String(currentFilters.maxPrice));
    }

    if (currentFilters.languages.length > 0) {
      params.append("languages", currentFilters.languages.join(","));
    }

    if (currentFilters.serviceType !== "all") {
      params.append("service", currentFilters.serviceType);
    }

    if (currentFilters.sortBy !== "recommended") {
      params.append("sort", currentFilters.sortBy);
    }

    return params.toString();
  }, []);

  // Fetch experts from backend
  const fetchExperts = useCallback(
    async (targetPage: number, append = false) => {
      setLoading(true);
      try {
        const query = buildQuery(targetPage);
        const result = await clientAPI.get<ExpertListingItem[]>(
          `${API_ROUTES.EXPERTS.LIST}?${query}`,
        );

        if (!result.ok || !result.data) {
          // No dummy data — surface empty state on API failure
          if (!append) {
            setExperts([]);
            setTotalCount(0);
            setHasMore(false);
          }
          return;
        }

        const newItems = result.data;
        if (newItems.length > 0) {
          const store = usePresenceStore.getState();
          store.batchSetExpertStatus(
            newItems.map((item) => ({
              expertId: item.id,
              status: toExpertStatus(
                item.status ??
                  item.isAvailableForConsultation ??
                  item.is_available,
              ),
              lastSeenAt:
                (item as any).lastSeenAt ?? (item as any).last_seen_at ?? null,
            })),
          );
          store.subscribeManyToExperts(newItems.map((item) => item.id));
        }
        setExperts((prev) => {
          const updated = append ? [...prev, ...newItems] : newItems;
          const pagination = result.meta?.pagination;
          const total =
            pagination?.totalItems !== undefined
              ? pagination.totalItems
              : updated.length;
          setTotalCount(total);
          const nextListLength = updated.length;
          setHasMore(nextListLength < total);
          return updated;
        });
      } catch (error) {
        console.error("Failed to load experts:", error);
      } finally {
        setLoading(false);
      }
    },
    [buildQuery],
  );

  // Re-fetch ONLY when debounced search or non-search filters change
  const queryFingerprint = useMemo(() => {
    const { searchQuery: _ignored, ...nonSearchFilters } = filters;
    return JSON.stringify({
      search: debouncedSearch,
      filters: nonSearchFilters,
    });
  }, [debouncedSearch, filters]);

  const prevFingerprint = useRef(
    initialExperts && initialExperts.length > 0 ? queryFingerprint : "",
  );

  useEffect(() => {
    if (prevFingerprint.current === queryFingerprint) return;
    prevFingerprint.current = queryFingerprint;
    setPage(1);
    fetchExperts(1, false);
  }, [fetchExperts, queryFingerprint]);

  // Load more
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchExperts(nextPage, true);
  };

  // Filter modifiers
  const setSearchQuery = (q: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: q }));
  };

  const toggleSpecialization = (specTitle: string) => {
    setFilters((prev) => {
      const exists = prev.selectedSpecializations.includes(specTitle);
      return {
        ...prev,
        selectedSpecializations: exists
          ? prev.selectedSpecializations.filter((s) => s !== specTitle)
          : [...prev.selectedSpecializations, specTitle],
      };
    });
  };

  const toggleLanguage = (lang: string) => {
    setFilters((prev) => {
      const exists = prev.languages.includes(lang);
      return {
        ...prev,
        languages: exists
          ? prev.languages.filter((l) => l !== lang)
          : [...prev.languages, lang],
      };
    });
  };

  const setPriceRange = (maxPrice: number) => {
    setFilters((prev) => ({ ...prev, maxPrice }));
  };

  const setMinRating = (minRating: number) => {
    setFilters((prev) => ({ ...prev, minRating }));
  };

  const setMinExperience = (minExperience: number) => {
    setFilters((prev) => ({ ...prev, minExperience }));
  };

  const setOnlyOnline = (onlyOnline: boolean) => {
    setFilters((prev) => ({ ...prev, onlyOnline }));
  };

  const setServiceType = (serviceType: ConsultationMode) => {
    setFilters((prev) => ({ ...prev, serviceType }));
  };

  const setSortBy = (sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.onlyOnline) count++;
    if (filters.selectedSpecializations.length > 0)
      count += filters.selectedSpecializations.length;
    if (filters.maxPrice < 1000) count++;
    if (filters.minRating > 0) count++;
    if (filters.minExperience > 0) count++;
    if (filters.languages.length > 0) count += filters.languages.length;
    if (filters.serviceType !== "all") count++;
    if (filters.sortBy !== "recommended") count++;
    return count;
  }, [filters]);

  return {
    filters,
    experts,
    loading,
    hasMore,
    totalCount,
    specializationsList,
    activeFiltersCount,
    isMobileFiltersOpen,
    setIsMobileFiltersOpen,
    handleLoadMore,
    setSearchQuery,
    toggleSpecialization,
    toggleLanguage,
    setPriceRange,
    setMinRating,
    setMinExperience,
    setOnlyOnline,
    setServiceType,
    setSortBy,
    resetFilters,
  };
}
