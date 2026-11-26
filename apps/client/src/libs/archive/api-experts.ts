import { clientAPI, API_ROUTES } from "@/actions";
import { getErrorMessage } from "@repo/lib";
import type {
  ExpertListingItem,
  ExpertListingParams,
  ExpertListingResponse,
} from "@repo/lib/contracts/expert/listing-api";

export const getExperts = async (
  params: ExpertListingParams,
): Promise<ExpertListingResponse> => {
  try {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.set(key, Array.isArray(value) ? value.join(",") : String(value));
      }
    });

    const queryString = queryParams.toString();
    const url = queryString
      ? `${API_ROUTES.EXPERTS.LIST}?${queryString}`
      : API_ROUTES.EXPERTS.LIST;

    const result = await clientAPI.get<ExpertListingResponse>(url, {
      cache: "no-store",
    });

    if (!result.ok) {
      throw new Error(`API Error: ${getErrorMessage(result.error)}`);
    }

    return result.data;
  } catch (error: any) {
    const errMsg = getErrorMessage(error);
    const isNetworkError =
      errMsg.includes("fetch failed") ||
      errMsg.includes("Network Error") ||
      errMsg.includes("ECONNREFUSED");

    if (!isNetworkError) {
      console.error(`❌ [API Experts] Fetch error:`, errMsg);
    } else {
      console.warn(
        `⚠️ [API Experts] Backend unreachable, falling back to empty state.`,
      );
    }

    return {
      success: false,
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNextPage: false,
        hasPrevPage: false,
      },
    } as ExpertListingResponse;
  }
};

export interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    avatar?: string;
  };
}

export interface FetchReviewsResponse {
  data: Review[];
  total: number;
  page: number;
  limit: number;
}

export const getExpertReviews = async (
  expertId: string,
  page: number = 1,
  limit: number = 10,
): Promise<FetchReviewsResponse> => {
  try {
    const url = `/reviews/expert/${expertId}?page=${page}&limit=${limit}`;
    const result = await clientAPI.get<any>(url, { cache: "no-store" } as any);

    if (!result.ok) throw new Error("Failed to fetch reviews");

    return result.data;
  } catch {
    return { data: [], total: 0, page, limit };
  }
};
