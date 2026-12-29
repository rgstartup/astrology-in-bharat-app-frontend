import type { ExpertFilterState } from "@/lib/types";
import type { IExpert } from "@repo/lib";
import { create } from "zustand";

export const defaultExpertFilterState: ExpertFilterState = {
  language: "",
  minPrice: 0,
  maxPrice: 1000,
  addressState: "",
  serviceType: "all",
  minRating: 0,
  onlyOnline: false,
  sortBy: "newest",
};

type StateUpdate<T> = T | ((current: T) => T);

export type ExpertFetchParams = URLSearchParams;

export interface ExpertListStore {
  experts: IExpert[];
  loading: boolean;
  page: number;
  hasMore: boolean;
  searchQuery: string;
  debouncedSearch: string;
  selectedSpecializations: string[];
  filterState: ExpertFilterState;
  localFilter: ExpertFilterState;
  setExperts: (value: StateUpdate<IExpert[]>) => void;
  updateExpertAvailability: (
    expertId: string | number,
    isAvailable: boolean,
  ) => void;
  setLoading: (loading: boolean) => void;
  setPage: (page: number) => void;
  setHasMore: (hasMore: boolean) => void;
  setSearchQuery: (searchQuery: string) => void;
  setDebouncedSearch: (debouncedSearch: string) => void;
  setSelectedSpecializations: (selectedSpecializations: string[]) => void;
  toggleSpecialization: (slug: string) => void;
  clearSpecializations: () => void;
  setFilterState: (filterState: ExpertFilterState) => void;
  setLocalFilter: (localFilter: ExpertFilterState) => void;
  buildFetchParams: (
    currentPage: number,
    debouncedSearch?: string,
  ) => ExpertFetchParams;
  resetState: () => void;
}

const initialState = {
  experts: [] as IExpert[],
  loading: false,
  page: 1,
  hasMore: true,
  searchQuery: "",
  debouncedSearch: "",
  selectedSpecializations: [] as string[],
  filterState: { ...defaultExpertFilterState },
  localFilter: { ...defaultExpertFilterState },
};

export const expertListStore = create<ExpertListStore>((set, get) => ({
  ...initialState,
  setExperts: (value) =>
    set((state) => ({
      experts: typeof value === "function" ? value(state.experts) : value,
    })),

  updateExpertAvailability: (expertId, isAvailable) =>
    set((state) => ({
      experts: state.experts.map((expert) =>
        String(expert.id) === String(expertId)
          ? { ...expert, is_available: isAvailable }
          : expert,
      ),
    })),

  setLoading: (loading) => set({ loading }),

  setPage: (page) => set({ page }),

  setHasMore: (hasMore) => set({ hasMore }),

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setDebouncedSearch: (debouncedSearch) => set({ debouncedSearch }),

  setSelectedSpecializations: (selectedSpecializations) =>
    set({ selectedSpecializations }),

  toggleSpecialization: (slug) =>
    set((state) => ({
      selectedSpecializations: state.selectedSpecializations.includes(slug)
        ? state.selectedSpecializations.filter((item) => item !== slug)
        : [...state.selectedSpecializations, slug],
    })),

  clearSpecializations: () => set({ selectedSpecializations: [] }),

  setFilterState: (filterState) => set({ filterState }),

  setLocalFilter: (localFilter) => set({ localFilter }),

  buildFetchParams: (currentPage, debouncedSearch = "") => {
    const { selectedSpecializations, filterState } = get();
    const params = new URLSearchParams();

    params.set("limit", "10");
    params.set("page", String(currentPage));

    if (debouncedSearch) {
      params.set("q", debouncedSearch);
    }

    for (const specializationSlug of selectedSpecializations) {
      params.append("specializationSlugs", specializationSlug);
    }

    if (filterState.sortBy && filterState.sortBy !== "newest") {
      params.set("sort", filterState.sortBy);
    }
    if (filterState.language) {
      params.set("languages", filterState.language);
    }
    if (filterState.minPrice > 0) {
      params.set("minPrice", String(filterState.minPrice));
    }
    if (filterState.maxPrice < 1000) {
      params.set("maxPrice", String(filterState.maxPrice));
    }
    if (filterState.addressState) {
      params.set("state", filterState.addressState);
    }
    if (filterState.serviceType !== "all") {
      params.set("service", filterState.serviceType);
    }
    if (filterState.minRating > 0) {
      params.set("rating", String(filterState.minRating));
    }
    if (filterState.onlyOnline) {
      params.set("online", "true");
    }

    return params;
  },
  resetState: () =>
    set({
      ...initialState,
      filterState: { ...defaultExpertFilterState },
      localFilter: { ...defaultExpertFilterState },
    }),
}));

export const useExpertListStore = expertListStore;
export default expertListStore;
