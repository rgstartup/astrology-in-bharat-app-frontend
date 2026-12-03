import apiV2 from "@/api/apiV2";
import type { ApiError, EnvelopeResult } from "@repo/safe-fetch";

export interface Review {
    id: string;
    rating: number;
    comment: string;
    user: {
        name: string;
        avatar?: string;
    };
    created_at: string;
    reply?: string;
}

/**
 * @deprecated Use {@link getReviews} from {@link @/features/dashboard/api} instead.
 * This module will be removed in a future release.
 */
export const getReviews = async (expertId: string, page: number = 1, limit: number = 10): Promise<[{ reviews: Review[], total: number } | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get(`/reviews/expert/${expertId}?page=${page}&limit=${limit}`);
    if (!result.ok) return [null, result.error];
    const rawData = result.data?.data?.data || result.data?.data || result.data;
    
    // Smart parsing for different API response shapes
    let reviews: Review[] = [];
    let total = 0;

    if (Array.isArray(rawData)) {
        reviews = rawData;
        total = rawData.length;
    } else if (rawData && typeof rawData === 'object') {
        reviews = rawData.items || rawData.reviews || rawData.data || [];
        total = rawData.total || (reviews.length) || 0;
    }

    return [{ reviews, total }, null];
};

/**
 * @deprecated Use {@link getExpertReviews} from {@link @/features/dashboard/api} instead.
 */
export const getExpertReviews = async (expertId: string, page: number = 1, limit: number = 10) => {
    const [res, error] = await getReviews(expertId, page, limit);
    if (error) {
        console.error("Error fetching reviews:", error);
        return { data: [], total: 0 };
    }
    return {
        data: res?.reviews || [],
        total: res?.total || 0
    };
};

/**
 * @deprecated Use {@link getReviewStats} from {@link @/features/dashboard/api} instead.
 */
export const getReviewStats = async (expertId: string): Promise<[any | null, ApiError | null]> => {

    const result: EnvelopeResult<any> = await apiV2.get(`/reviews/expert/${expertId}/stats`);
    if (!result.ok) return [null, result.error];
    const data = result.data?.data?.data || result.data?.data || result.data;
    return [data, null];
};

/**
 * @deprecated Use {@link replyToReview} from {@link @/features/dashboard/api} instead.
 */
export const replyToReview = async (id: string, reply: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.post(`/expert/reviews/${id}/reply`, { reply });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};
