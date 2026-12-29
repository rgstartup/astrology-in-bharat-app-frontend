"use client";

import { Avatar, Box, Group, Skeleton, Stack, Text } from "@mantine/core";
import { Star } from "@repo/design/lucide";
import type { Review } from "@repo/lib/contracts/expert/reviews-api";
import { renderStars } from "../render-stars.component";
import classes from "../ExpertProfile.module.css";

interface ExpertReviewsTabProps {
  reviews: Review[];
  loadingReviews: boolean;
}

function formatReviewDate(value?: string | Date | null): string {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Reviews tab displaying verified client feedback, loading skeletons, and empty state.
 */
export function ExpertReviewsTab({
  reviews,
  loadingReviews,
}: ExpertReviewsTabProps) {
  if (loadingReviews) {
    return (
      <Stack gap="md">
        {[1, 2, 3].map((idx) => (
          <Box key={idx} className={classes.reviewCard}>
            <Group gap="sm" mb="xs">
              <Skeleton height={38} width={38} radius="xl" />
              <Stack gap={4} style={{ flex: 1 }}>
                <Skeleton height={13} width={120} radius="sm" />
                <Skeleton height={10} width={80} radius="sm" />
              </Stack>
            </Group>
            <Skeleton height={12} width="100%" radius="sm" mb={6} />
            <Skeleton height={12} width="75%" radius="sm" />
          </Box>
        ))}
      </Stack>
    );
  }

  if (reviews.length === 0) {
    return (
      <Stack align="center" gap="xs" className={classes.emptyState}>
        <Star size={28} color="var(--app-text-muted)" />
        <Text size="sm" fw={600}>
          No reviews yet
        </Text>
        <Text size="xs" c="dimmed">
          Client reviews will appear here after completed consultations.
        </Text>
      </Stack>
    );
  }

  return (
    <Stack gap={0}>
      {reviews.map((review) => {
        const legacyClient = (
          review as unknown as { client?: { name?: string; avatar?: string } }
        ).client;
        const reviewerName = review.user?.name || legacyClient?.name || "Seeker";
        const reviewerAvatar = review.user?.avatar || legacyClient?.avatar;

        return (
          <Box key={review.id} className={classes.reviewCard}>
            <Group justify="space-between" align="flex-start" mb="xs">
              <Group gap="sm">
                <Avatar src={reviewerAvatar ?? undefined} alt={reviewerName} size={38} radius="xl">
                  {reviewerName.slice(0, 2).toUpperCase()}
                </Avatar>
                <Stack gap={0}>
                  <Text size="sm" fw={600}>
                    {reviewerName}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {formatReviewDate(review.createdAt)}
                  </Text>
                </Stack>
              </Group>

              <Group gap={2}>{renderStars(review.rating)}</Group>
            </Group>

            <Text size="sm" c="dimmed" lh={1.6}>
              {review.comment}
            </Text>
          </Box>
        );
      })}
    </Stack>
  );
}
