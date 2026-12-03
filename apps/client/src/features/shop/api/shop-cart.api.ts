import { api } from "@/actions";
import type { Cart, BooleanMessage } from "@repo/lib";

/** API methods for the server-backed shop cart. */
export const ShopCartApi = {
  /**
   * Fetches the current cart without using a cached response.
   * @returns The API result containing the client's cart.
   * @throws When the request fails before an API result is returned.
   */
  getCart: async () =>
    api
      .extend({ headers: { "Cache-Control": "no-cache" } })
      .get<Cart>("/client/cart"),

  /**
   * Adds a product to the current cart.
   * @param productId - Product to add.
   * @param quantity - Number of units to add.
   * @returns The API result for the cart mutation.
   * @throws When the request fails before an API result is returned.
   */
  addToCart: async (productId: string, quantity = 1) =>
    api.post<BooleanMessage>("/client/cart", { productId, quantity }),

  /**
   * Changes the quantity of a cart product.
   * @param productId - Product whose quantity changes.
   * @param quantity - New quantity.
   * @returns The API result for the cart mutation.
   * @throws When the request fails before an API result is returned.
   */
  updateQuantity: async (productId: string, quantity: number) =>
    api.put<BooleanMessage>("/client/cart", { productId, quantity }),

  /**
   * Removes a product from the current cart.
   * @param productId - Product to remove.
   * @returns The API result for the cart mutation.
   * @throws When the request fails before an API result is returned.
   */
  removeFromCart: async (productId: string) =>
    api.delete<BooleanMessage>(`client/cart/${productId}`),
};
