"use client";

import apiV2 from "@/api/apiV2";
import type { EnvelopeResult } from "@repo/safe-fetch";
import type { ExpertReview, ExpertReviewsStats, ReviewReply } from "@repo/lib";
import { API_ROUTES } from "@/utils/api.routes";

export interface Review {
  id: number;
  rating: number;
  comment: string | null;
  user: { name: string; avatar?: string };
  client?: {
    full_name: string | null;
    email?: string | null;
    avatar?: string;
    profile_picture?: string;
    user?: { avatar: string | null };
  };
  created_at: string;
  reply?: string;
}

/**
 * Fetch paginated reviews for the current expert.
 *
 * Uses the apiV2 envelope instance (@/api/apiV2) which auto-unwraps the
 * backend { success, data, error, meta } envelope, exposing result.data and
 * result.meta.pagination (page, limit, totalItems, totalPages, hasNextPage).
 * Returns {@link EnvelopeResult}.
 */
export async function getReviews(
  page: number = 1,
  limit: number = 10,
  startDate?: string,
  endDate?: string,
): Promise<EnvelopeResult<ExpertReview[]>> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (startDate) params.set("startDate", startDate);
  if (endDate) params.set("endDate", endDate);
  return apiV2.get<ExpertReview[]>(
    `${API_ROUTES.REVIEWS.LIST}?${params.toString()}`,
  );
}

/**
 * Fetch review statistics (rating distribution) for the current expert.
 */
export async function getReviewStats(): Promise<EnvelopeResult<ExpertReviewsStats>> {
  return apiV2.get<ExpertReviewsStats>(API_ROUTES.REVIEWS.STATS);
}

/**
 * Post a reply to a review.
 * @deprecated Import from {@link features/dashboard/api} instead of {@link @/lib/reviews}.
 */
export async function replyToReview(
  id: string,
  reply: string,
): Promise<EnvelopeResult<ReviewReply>> {
  return apiV2.post(API_ROUTES.REVIEWS.REPLY(id), { reply });
}
