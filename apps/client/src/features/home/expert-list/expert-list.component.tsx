"use client";

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { Button, Container } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import type { IExpert, PaginationMeta } from "@repo/lib";
import { useTranslations } from "next-intl";
import { API_ROUTES } from "@/actions";
import { fetchExpertsClient } from "../api/fetch-experts-client";
import { useDebounceValue } from "@/hooks/external-hooks";
import { Link } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { toExpertStatus } from "@/realtime/types/presence";
import { useExpertListStore } from "@/store/expertListStore";
import { usePresenceStore } from "@/store/presenceStore";
import ExpertListHeader from "./components/expert-list-header.component";
import ExpertSlider from "./components/expert-slider.component";
import styles from "./expert-list.module.css";

export interface ExpertListDataProps {
  initialExperts: IExpert[];
  initialPagination?: PaginationMeta;
  initialError?: string;
  title?: string;
}

const ExpertList: React.FC<ExpertListDataProps> = ({
  initialExperts,
  initialPagination,
  initialError,
  title,
}) => {
  const t = useTranslations("Home");
  const store = useExpertListStore();
  const { filterState, setExperts, setHasMore, setLoading, buildFetchParams } =
    store;

  const [debouncedSearch] = useDebounceValue(store.searchQuery, 400);

  const querySignature = JSON.stringify({
    search: debouncedSearch,
    specialization: store.selectedSpecialization,
    filters: filterState,
  });
  const previousQuerySignature = useRef<string | null>(null);

  const isFiltered = useMemo(() => {
    return (
      store.searchQuery.trim() !== "" ||
      store.selectedSpecialization !== "" ||
      filterState.language !== "" ||
      filterState.minPrice !== 0 ||
      filterState.maxPrice !== 1000 ||
      filterState.minRating !== 0 ||
      filterState.onlyOnline !== false ||
      filterState.sortBy !== "newest"
    );
  }, [filterState, store.searchQuery, store.selectedSpecialization]);

  const defaultList = useMemo(() => initialExperts, [initialExperts]);

  const fetchFilteredExperts = useCallback(async () => {
    setLoading(true);
    try {
      const params = buildFetchParams(1, debouncedSearch);
      const query = new URLSearchParams(params).toString();

      const result = await fetchExpertsClient(query)
        .finally(() => setLoading(false));

      if (!result.ok) {
        setExperts(defaultList);
        return;
      }

      const list = result.data || [];
      setExperts(list.length > 0 ? list : defaultList);
      setHasMore(
        Boolean(
          (result.meta?.pagination as PaginationMeta | undefined)?.hasNextPage,
        ),
      );
    } catch {
      setLoading(false);
      setExperts(defaultList);
    }
  }, [
    buildFetchParams,
    debouncedSearch,
    defaultList,
    setExperts,
    setHasMore,
    setLoading,
  ]);

  useEffect(() => {
    if (previousQuerySignature.current === null) {
      previousQuerySignature.current = querySignature;
      setExperts(defaultList);
      setHasMore(initialPagination?.hasNextPage ?? false);
      return;
    }

    if (previousQuerySignature.current === querySignature) return;

    if (!isFiltered) {
      setExperts(defaultList);
      return;
    }

    void fetchFilteredExperts();
  }, [
    defaultList,
    fetchFilteredExperts,
    initialPagination?.hasNextPage,
    isFiltered,
    querySignature,
    setExperts,
    setHasMore,
  ]);

  useEffect(() => {
    if (!initialError) return;
    notify.error(initialError, {
      id: `expert-list-${initialError}`,
    });
  }, [initialError]);

  useEffect(() => {
    if (initialExperts.length === 0) return;
    const presenceStore = usePresenceStore.getState();
    presenceStore.batchSetExpertStatus(
      initialExperts.map((item) => ({
        expertId: Number(item.id),
        status: toExpertStatus(
          item.status ?? item.isAvailableForConsultation ?? item.is_available,
        ),
        lastSeenAt: item.lastSeenAt ?? item.last_seen_at ?? null,
      })),
    );
    presenceStore.subscribeManyToExperts(
      initialExperts.map((item) => Number(item.id)),
    );
  }, [initialExperts]);

  return (
    <section id="our-experts" className={styles.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <ExpertListHeader title={title} />
        <ExpertSlider />
        <div className={styles.ctaWrap}>
          <Link href="/consultants" className={styles.ctaLink}>
            <Button
              component="span"
              radius="xl"
              size="md"
              color="carrot"
              c="jet.9"
              rightSection={<ArrowRight className="w-4 h-4" />}
            >
              {t("expertSection.viewAllExperts") || "Explore All Experts"}
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default ExpertList;
