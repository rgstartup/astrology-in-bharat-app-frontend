"use client";

import React from "react";
import { Sparkles, RotateCcw, Loader2 } from "@repo/design/lucide";
import type { ExpertListingItem } from "@repo/lib/contracts/index";
import { ExploreExpertCard } from "./ExploreExpertCard";
import {
  Box,
  Button,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";

interface ExploreExpertGridProps {
  experts: ExpertListingItem[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onResetFilters: () => void;
}

function CardSkeleton() {
  return (
    <Stack
      className="p-5 rounded-md border-2 border-gray-200 bg-white shadow-sm h-100 animate-pulse space-y-4"
    >
      <Stack>
        <Group justify="apart">
          <Box className="w-16 h-16 rounded-md bg-gray-200" />
          <Box className="w-20 h-6 rounded-md bg-gray-200" />
        </Group>
        <Box className="h-5 w-3/4 rounded-md bg-gray-200 mb-2" />
        <Box className="h-3 w-full rounded-md bg-gray-100 mb-1" />
        <Box className="h-3 w-2/3 rounded-md bg-gray-100 mb-4" />
        <Group gap={2}>
          <Box className="h-6 w-16 rounded-md bg-gray-200" />
          <Box className="h-6 w-16 rounded-md bg-gray-200" />
        </Group>
      </Stack>
      <Box className="h-px bg-gray-100 mt-4 mb-4" />
      <Group>
        <Box className="h-12 w-12 rounded-md bg-gray-200" />
        <Box className="h-12 w-12 rounded-md bg-gray-200" />
        <Box className="h-12 w-12 rounded-md bg-gray-200" />
      </Group>
    </Stack>
  );
}

function EmptyExpertGrid({ onResetFilters }: { onResetFilters: () => void }) {
  return (
    <Stack
      className="p-12 items-center justify-center min-h-[380px] rounded-md border-2 border-dashed border-amber-300 bg-white shadow-sm text-center space-y-4"
    >
      <Box className="w-16 h-16 rounded-md bg-amber-500/10 text-orange flex items-center justify-center mb-4">
        <Sparkles className="size-8" />
      </Box>
      <Title order={5} className="text-xl font-bold text-gray-900 mb-2 font-display">
        No Astrologers Match Your Criteria
      </Title>
      <Text size="sm" className="text-gray-500 max-w-md mx-auto mb-6">
        Try expanding your price range, clearing some specializations, or
        unchecking the &quot;Online Only&quot; toggle to see more verified
        gurus.
      </Text>
      <Button
        size="sm"
        color="saffron"
        radius="md"
        onClick={onResetFilters}
        className="font-bold text-sm shadow-md shadow-saffron/30 inline-flex items-center gap-2 px-6 py-3"
        leftSection={<RotateCcw className="size-4" />}
      >
        Reset All Filters
      </Button>
    </Stack>
  );
}

export function ExploreExpertGrid({
  experts,
  loading,
  hasMore,
  onLoadMore,
  onResetFilters,
}: ExploreExpertGridProps) {
  if (!loading && experts.length === 0) {
    return <EmptyExpertGrid onResetFilters={onResetFilters} />;
  }

  return (
    <Stack>
      <SimpleGrid
        cols={{ base: 1, md: 2, xl: 3 }}
        spacing={6}
        className="grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {experts.map((expert) => (
          <ExploreExpertCard key={expert.id} expert={expert} />
        ))}

        {loading &&
          Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={`skeleton-${i}`} />
          ))}
      </SimpleGrid>

      {hasMore && !loading && (
        <Group justify="center" className="mt-12 mb-8">
          <Button
            size="sm"
            variant="outline"
            color="saffron"
            radius="md"
            onClick={onLoadMore}
            disabled={loading}
            className="group relative px-10 py-4 bg-white border-2 border-saffron/40 text-gray-900 hover:text-white hover:bg-saffron font-black text-xs uppercase tracking-widest shadow-lg shadow-saffron/10 hover:shadow-saffron/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-2.5"
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin text-saffron group-hover:text-white" />
            ) : (
              <Sparkles className="size-4 text-saffron group-hover:text-white transition-colors" />
            )}
            <span>Load More Experts</span>
          </Button>
        </Group>
      )}
    </Stack>
  );
}
