import { clientAPI } from "@/actions";
import type { Product, ProductCategory, PaginationMeta } from "@repo/lib";

/** Paginated shop product data returned by the product listing API. */
export interface PaginatedEnvelopeResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ShopProductQueryParams {
  search?: string;
  limit?: number | string;
  page?: number | string;
  // The backend rejects category and sort; those filters run locally.
  category?: string;
  sort?: string;
}

const DEFAULT_PAGINATION: PaginationMeta = {
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

/** API methods for shop products, categories, and platform fees. */
export const ShopProductApi = {
  /**
   * Fetches products and pagination metadata for the shop.
   * @param params - Optional search and pagination parameters.
   * @returns Product rows and normalized pagination metadata.
   * @throws When the request fails before an envelope result is returned.
   */
  getProducts: async (
    params?: ShopProductQueryParams,
  ): Promise<PaginatedEnvelopeResponse<Product>> => {
    const searchParams = new URLSearchParams();
    if (params) {
      const { category: _category, sort: _sort, ...apiParams } = params;
      Object.entries(apiParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          searchParams.append(key, String(value));
        }
      });
    }

    const queryStr = searchParams.toString();
    const endpoint = queryStr ? `/products?${queryStr}` : "/products";
    const result = await clientAPI.get<Product[]>(endpoint);

    if (!result.ok) return { data: [], meta: DEFAULT_PAGINATION };

    return {
      data: result.data || [],
      meta: (result.meta?.pagination as PaginationMeta) || DEFAULT_PAGINATION,
    };
  },

  /**
   * Fetches one product by its identifier.
   * @param id - Product identifier.
   * @returns The product, or null when the request fails.
   * @throws When the request fails before an envelope result is returned.
   */
  getProductById: async (id: string | number): Promise<Product | null> => {
    const result = await clientAPI.get<Product>(`/products/${id}`);
    return result.ok ? result.data : null;
  },

  /**
   * Fetches the configured platform fee, defaulting to zero on failure.
   * @returns The platform fee as a number.
   */
  getPlatformFee: async (): Promise<number> => {
    try {
      const result = await clientAPI.get<any>("/settings/platform-fee");
      return result.ok ? Number(result.data?.platform_fee) || 0 : 0;
    } catch {
      return 0;
    }
  },

  /**
   * Fetches product categories.
   * @returns The category collection, or an empty array on failure.
   * @throws When the request fails before an envelope result is returned.
   */
  getProductCategories: async (): Promise<ProductCategory[]> => {
    const result = await clientAPI.get<ProductCategory[]>("/product-categories");
    return result.ok ? result.data || [] : [];
  },
};
