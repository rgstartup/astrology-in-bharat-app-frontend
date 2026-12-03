import { api } from "@/actions";
import { ApiError } from "@repo/safe-fetch";

/** API methods for the current client's shop wishlist. */
export const ShopWishlistApi = {
  /**
   * Fetches the current wishlist.
   * @returns The legacy tuple containing wishlist data or an API error.
   * @throws When the request fails before a result is returned.
   */
  getWishlist: async (): Promise<[any | null, ApiError | null]> =>
    (await api.get("/product-like")) as any,

  /**
   * Adds a product to the wishlist.
   * @param productId - Product to add.
   * @returns The legacy tuple containing the mutation result or an API error.
   * @throws When the request fails before a result is returned.
   */
  addToWishlist: async (
    productId: string,
  ): Promise<[any | null, ApiError | null]> =>
    (await api.post("/product-like/add", { productId })) as any,

  /**
   * Removes a product from the wishlist.
   * @param productId - Product to remove.
   * @returns The legacy tuple containing the mutation result or an API error.
   * @throws When the request fails before a result is returned.
   */
  removeFromWishlist: async (
    productId: string,
  ): Promise<[any | null, ApiError | null]> =>
    (await api.delete(`/product-like/remove/${productId}`)) as any,
};
