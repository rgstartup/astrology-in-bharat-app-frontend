"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Button,
  Chip,
  Group,
  Skeleton,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { ChevronDown, Search } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import { getConsultationTopicsAction } from "@/actions/consultation";
import type { IConsultationTopic, PaginationMeta } from "@repo/lib";

interface ConsultationCategorySelectorProps {
  selected?: number[];
  onChange: (topics: number[]) => void;
}

const PAGE_SIZE = 12;

/**
 * Searchable multi-select consultation topics using Mantine Chip.Group.
 */
export const ConsultationCategorySelector: React.FC<
  ConsultationCategorySelectorProps
> = ({ selected = [], onChange }) => {
  const t = useTranslations("Auth.onboard.selectors");
  const [topics, setTopics] = useState<IConsultationTopic[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState<number>(1);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTopics = useCallback(
    async (targetPage: number, isInitial = false) => {
      try {
        if (isInitial) {
          setIsLoading(true);
          setError(null);
        } else {
          setIsLoadingMore(true);
        }

        const res = await getConsultationTopicsAction({
          page: targetPage,
          limit: PAGE_SIZE,
        });

        if (res.success && res.data) {
          setTopics((prev) => {
            if (targetPage === 1) return res.data ?? [];
            const existingIds = new Set(prev.map((item) => item.id));
            const newItems = (res.data ?? []).filter(
              (item) => !existingIds.has(item.id),
            );
            return [...prev, ...newItems];
          });
          if (res.meta) {
            setPagination(res.meta);
          }
          setPage(targetPage);
        } else if (res.error && targetPage === 1) {
          setError(res.error);
        }
      } catch (err) {
        if (targetPage === 1) {
          setError((err as Error)?.message || t("loadingOptions"));
        }
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [t],
  );

  useEffect(() => {
    fetchTopics(1, true);
  }, [fetchTopics]);

  const hasNextPage =
    pagination?.hasNextPage ??
    (pagination ? page < pagination.totalPages : false);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleTopics = normalizedQuery
    ? topics.filter((item) =>
        item.title.toLowerCase().includes(normalizedQuery),
      )
    : topics;

  if (isLoading) {
    return (
      <Stack gap="xs">
        <Text fw={600} size="sm" c="aibInk.8">
          {t("topicsLabel")}
        </Text>
        <Group gap="xs">
          {Array.from({ length: 8 }).map((_, idx) => (
            <Skeleton key={idx} height={32} width={110} radius="xl" />
          ))}
        </Group>
      </Stack>
    );
  }

  if (error) {
    return (
      <Alert color="red" variant="light" title={t("topicsLabel")}>
        <Group justify="space-between" align="center">
          <Text size="xs">{error}</Text>
          <Button
            size="xs"
            variant="subtle"
            color="red"
            onClick={() => fetchTopics(1, true)}
          >
            Retry
          </Button>
        </Group>
      </Alert>
    );
  }

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="baseline" wrap="wrap">
        <div>
          <Text fw={600} size="sm" c="aibInk.8">
            {t("topicsLabel")}
          </Text>
          <Text size="xs" c="aibInk.5">
            {t("topicsHint")}
          </Text>
        </div>
        <Text size="xs" fw={500} c="aibOrange.7">
          {t("selectedCount", { count: selected.length })}
        </Text>
      </Group>

      {topics.length > 8 && (
        <TextInput
          size="xs"
          leftSection={<Search size={14} aria-hidden />}
          placeholder={t("filterPlaceholder")}
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
      )}

      {visibleTopics.length === 0 ? (
        <Text size="xs" c="aibInk.5">
          {t("noMatches")}
        </Text>
      ) : (
        <Chip.Group
          multiple
          value={selected.map(String)}
          onChange={(vals) => onChange(vals.map(Number))}
        >
          <Group gap="xs" wrap="wrap">
            {visibleTopics.map((topic) => (
              <Chip
                key={topic.id}
                value={String(topic.id)}
                color="aibOrange"
                variant="outline"
                radius="xl"
              >
                {topic.title}
              </Chip>
            ))}
          </Group>
        </Chip.Group>
      )}

      {hasNextPage && (
        <Button
          type="button"
          size="xs"
          variant="subtle"
          color="aibOrange"
          loading={isLoadingMore}
          rightSection={<ChevronDown size={14} aria-hidden />}
          onClick={() => fetchTopics(page + 1, false)}
          style={{ alignSelf: "flex-start" }}
        >
          {t("viewMore")}
        </Button>
      )}
    </Stack>
  );
};
