"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Group,
  Paper,
  Progress,
  Rating,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { Star } from "@repo/design/lucide";
import { RatingSkeleton } from "@/components/dashboard/DashboardSkeletons";
import { useConsultationRatingsStore } from "@/features/dashboard/store/consultation-ratings.store";
import { ReviewsList } from "@/components/dashboard/ReviewsList";
import { ReviewsModal } from "@/components/dashboard/ReviewsModal";
import ConsultationRatingsEmpty from "@/app/[locale]/dashboard/(root)/@consultation-ratings/ConsultationRatingsEmpty";

interface RatingDistribution {
  stars: number;
  count: number;
}

interface ConsultationRatingsClientProps {
  initialStats: any;
  initialReviews: any[];
}

/**
 * Mantine-based consultation ratings summary and recent reviews card.
 */
export function ConsultationRatingsClient({
  initialStats,
  initialReviews,
}: ConsultationRatingsClientProps) {
  const { stats, reviews, page, loading, fetchReviews } =
    useConsultationRatingsStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (initialStats) {
      useConsultationRatingsStore.setState({ stats: initialStats });
    }
    if (initialReviews && initialReviews.length > 0) {
      useConsultationRatingsStore.setState({ reviews: initialReviews });
    } else {
      fetchReviews(page);
    }
  }, [initialStats, initialReviews, page, fetchReviews]);

  if (loading && !stats) return <RatingSkeleton />;

  const distribution: RatingDistribution[] = [
    { stars: 5, count: stats?.counts?.["5"] || 0 },
    { stars: 4, count: stats?.counts?.["4"] || 0 },
    { stars: 3, count: stats?.counts?.["3"] || 0 },
    { stars: 2, count: stats?.counts?.["2"] || 0 },
    { stars: 1, count: stats?.counts?.["1"] || 0 },
  ];

  const totalRatings = stats?.totalReviews || 0;
  const averageRating = stats?.rating || 0;

  return (
    <Stack gap="md">
      <Paper withBorder p="lg" radius="md" bg="white">
        <Stack gap="md">
          <Group justify="space-between" align="center">
            <Group gap="xs">
              <ThemeIcon variant="filled" color="orange" size="lg" radius="xl">
                <Star size={18} />
              </ThemeIcon>
              <Title order={3} size="h5">
                Consultation Ratings
              </Title>
            </Group>
            <Button
              variant="subtle"
              size="xs"
              color="orange"
              onClick={() => setIsModalOpen(true)}
            >
              View All
            </Button>
          </Group>

          <Text size="sm" c="dimmed">
            Your consultation ratings reflect client satisfaction and build
            trust on the platform.
          </Text>

          <Group align="center" gap="xl" wrap="wrap">
            <Stack align="center" gap={4}>
              <Text fz={48} fw={700} lh={1}>
                {averageRating.toFixed(1)}
              </Text>
              <Rating
                value={averageRating}
                fractions={2}
                readOnly
                color="orange"
              />
              <Text size="xs" c="dimmed">
                Based on <strong>{totalRatings.toLocaleString()}</strong>{" "}
                consultations
              </Text>
            </Stack>

            <Stack gap={6} flex={1} miw={180}>
              {distribution.map(({ stars, count }) => {
                const pct = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
                return (
                  <Group key={stars} gap="xs" wrap="nowrap">
                    <Text size="xs" fw={600} w={16}>
                      {stars}
                    </Text>
                    <Progress
                      value={pct}
                      color="orange"
                      size="sm"
                      radius="xl"
                      flex={1}
                    />
                    <Text size="xs" c="dimmed" w={28} ta="right">
                      {count}
                    </Text>
                  </Group>
                );
              })}
            </Stack>
          </Group>
        </Stack>
      </Paper>

      {reviews.length > 0 ? (
        <Paper withBorder p="lg" radius="md" bg="white">
          <ReviewsList initialReviews={reviews as any} />
        </Paper>
      ) : (
        <ConsultationRatingsEmpty />
      )}

      <ReviewsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </Stack>
  );
}
