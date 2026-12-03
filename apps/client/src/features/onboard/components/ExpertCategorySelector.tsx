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
import { getSpecializationsAction } from "@/actions/specialization";
import type { PaginationMeta, Specialization } from "@repo/lib";

interface ExpertCategorySelectorProps {
  selected?: (string | number)[];
  onChange: (specializations: (string | number)[]) => void;
}

const PAGE_SIZE = 12;

/**
 * Searchable multi-select astrology specializations using Mantine Chip.Group.
 */
export const ExpertCategorySelector: React.FC<ExpertCategorySelectorProps> = ({
  selected = [],
  onChange,
}) => {
  const t = useTranslations("Auth.onboard.selectors");
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState<number>(1);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSpecializations = useCallback(
    async (targetPage: number, isInitial = false) => {
      try {
        if (isInitial) {
          setIsLoading(true);
          setError(null);
        } else {
          setIsLoadingMore(true);
        }

        const res = await getSpecializationsAction({
          page: targetPage,
          limit: PAGE_SIZE,
        });

        if (res.success && res.data) {
          setSpecializations((prev) => {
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
    fetchSpecializations(1, true);
  }, [fetchSpecializations]);

  const hasNextPage =
    pagination?.hasNextPage ??
    (pagination ? page < pagination.totalPages : false);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = normalizedQuery
    ? specializations.filter((item) =>
        item.title.toLowerCase().includes(normalizedQuery),
      )
    : specializations;

  if (isLoading) {
    return (
      <Stack gap="xs">
        <Text fw={600} size="sm" c="aibInk.8">
          {t("specializationsLabel")}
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
      <Alert color="red" variant="light" title={t("specializationsLabel")}>
        <Group justify="space-between" align="center">
          <Text size="xs">{error}</Text>
          <Button
            size="xs"
            variant="subtle"
            color="red"
            onClick={() => fetchSpecializations(1, true)}
          >
            Retry
          </Button>
        </Group>
      </Alert>
    );
  }

  const idMap = new Map(
    specializations.map((item) => [String(item.id), item.id]),
  );

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="baseline" wrap="wrap">
        <div>
          <Text fw={600} size="sm" c="aibInk.8">
            {t("specializationsLabel")}
          </Text>
          <Text size="xs" c="aibInk.5">
            {t("specializationsHint")}
          </Text>
        </div>
        <Text size="xs" fw={500} c="aibOrange.7">
          {t("selectedCount", { count: selected.length })}
        </Text>
      </Group>

      {specializations.length > 8 && (
        <TextInput
          size="xs"
          leftSection={<Search size={14} aria-hidden />}
          placeholder={t("filterPlaceholder")}
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
      )}

      {visibleItems.length === 0 ? (
        <Text size="xs" c="aibInk.5">
          {t("noMatches")}
        </Text>
      ) : (
        <Chip.Group
          multiple
          value={selected.map(String)}
          onChange={(vals) =>
            onChange(vals.map((val) => idMap.get(val) ?? val))
          }
        >
          <Group gap="xs" wrap="wrap">
            {visibleItems.map((spec) => (
              <Chip
                key={spec.id}
                value={String(spec.id)}
                color="aibOrange"
                variant="outline"
                radius="xl"
              >
                {spec.title}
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
          onClick={() => fetchSpecializations(page + 1, false)}
          style={{ alignSelf: "flex-start" }}
        >
          {t("viewMore")}
        </Button>
      )}
    </Stack>
  );
};
