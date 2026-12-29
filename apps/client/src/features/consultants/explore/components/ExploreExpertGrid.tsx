"use client";

import {
  Box,
  Button,
  Card,
  EmptyState,
  Group,
  SimpleGrid,
  Skeleton,
  Stack,
} from "@mantine/core";
import { RotateCcw, Sparkles } from "@repo/design/lucide";
import type { ExpertListingItem } from "@repo/lib/contracts/index";
import { ExploreExpertCard } from "../../shared/consultant-card";

interface ExploreExpertGridProps {
  experts: ExpertListingItem[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onResetFilters: () => void;
}

function CardSkeleton() {
  return (
    <Card
      p="lg"
      radius="lg"
      style={{
        height: 300,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        border: "1px solid var(--app-border)",
        backgroundColor: "var(--app-surface)",
      }}
    >
      <div>
        <Group align="flex-start" gap="sm" wrap="nowrap">
          <Skeleton height={68} width={68} radius="md" style={{ flexShrink: 0 }} />
          <Stack gap={6} style={{ flex: 1 }}>
            <Group justify="space-between">
              <Skeleton height={18} width="70%" radius="sm" />
              <Skeleton height={22} width={22} radius="xl" />
            </Group>
            <Skeleton height={13} width="55%" radius="sm" />
            <Group gap="xs" mt={4}>
              <Skeleton height={12} width={54} radius="sm" />
              <Skeleton height={12} width={42} radius="sm" />
            </Group>
          </Stack>
        </Group>

        <Skeleton height={1} width="100%" mt="md" mb="sm" />

        <Group gap="md">
          <Skeleton height={13} width={72} radius="sm" />
          <Skeleton height={13} width={118} radius="sm" />
        </Group>
      </div>

      <Box>
        <Skeleton height={54} width="100%" radius="md" mb="sm" />
        <Group gap="xs">
          <Skeleton height={40} flex={1} radius="md" />
          <Skeleton height={40} flex={1} radius="md" />
        </Group>
      </Box>
    </Card>
  );
}

function EmptyExpertGrid({ onResetFilters }: { onResetFilters: () => void }) {
  return (
    <Box
      mih={360}
      p="xl"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--mantine-radius-lg)",
        border: "1px solid var(--app-border)",
        backgroundColor: "var(--app-surface)",
      }}
    >
      <EmptyState
        variant="light"
        color="aibMaroon"
        icon={<Sparkles className="w-6 h-6" />}
        title="No Astrologers Match Your Criteria"
        description='Try expanding your price range, clearing some specializations, or turning off "Available Now" to see more verified gurus.'
      >
        <EmptyState.Actions>
          <Button
            size="sm"
            color="aibMaroon"
            radius="xl"
            onClick={onResetFilters}
            leftSection={<RotateCcw className="w-4 h-4" />}
          >
            Reset All Filters
          </Button>
        </EmptyState.Actions>
      </EmptyState>
    </Box>
  );
}

/**
 * Responsive 4-column grid for `/consultants` using shared `ExploreExpertCard`,
 * geometry-matched Mantine skeletons, and Mantine `EmptyState`.
 */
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
    <Stack gap="xl">
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {experts.map((expert) => (
          <ExploreExpertCard key={expert.id} expert={expert} />
        ))}

        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={`skeleton-${i}`} />
            ))
          : null}
      </SimpleGrid>

      {hasMore && !loading ? (
        <Group justify="center" py="md">
          <Button
            size="md"
            variant="outline"
            color="aibMaroon"
            radius="xl"
            onClick={onLoadMore}
          >
            Load More Experts
          </Button>
        </Group>
      ) : null}
    </Stack>
  );
}
