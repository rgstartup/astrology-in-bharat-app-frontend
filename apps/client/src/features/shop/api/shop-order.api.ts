import { clientAPI } from "@/actions";
import type { ShopShippingAddress } from "../types/shop.types";

export interface CreateShopOrderPayload {
  shipping_address: ShopShippingAddress;
  product_id?: string;
  quantity?: number;
  coupon_code?: string;
}

/** API methods for shop orders, coupons, and payment verification. */
export const ShopOrderApi = {
  /**
   * Fetches the current client's orders.
   * @returns The envelope result containing the order collection.
   * @throws When the request fails before an envelope result is returned.
   */
  getMyOrders: async () => clientAPI.get<any>("/orders/my-orders"),

  /**
   * Creates a shop order before payment begins.
   * @param payload - Shipping, product, quantity, and optional coupon details.
   * @returns The envelope result containing the created order.
   * @throws When the request fails before an envelope result is returned.
   */
  createOrder: async (payload: CreateShopOrderPayload) =>
    clientAPI.post<any>("/order", payload),

  /**
   * Creates a Razorpay payment order for a shop purchase.
   * @param payload - Amount and associated shop order metadata.
   * @returns The envelope result containing Razorpay order details.
   * @throws When the request fails before an envelope result is returned.
   */
  createPaymentOrder: async (payload: {
    amount: number;
    type: "product";
    coupon_code?: string;
    notes?: Record<string, any>;
  }) => clientAPI.post<any>("/payment/orders/create", payload),

  /**
   * Verifies a completed Razorpay payment.
   * @param payload - Razorpay proof and optional shipping address.
   * @returns The envelope result containing payment verification details.
   * @throws When the request fails before an envelope result is returned.
   */
  verifyPaymentOrder: async (payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    shipping_address?: ShopShippingAddress;
  }) => clientAPI.post<any>("/payment/orders/verify", payload),

  /**
   * Applies a coupon to a product purchase.
   * @param couponCode - Coupon code entered by the client.
   * @param total - Pre-discount order amount.
   * @returns The envelope result containing coupon eligibility and discount.
   * @throws When the request fails before an envelope result is returned.
   */
  applyCoupon: async (couponCode: string, total: number) =>
    clientAPI.post<any>("/coupons/apply", {
      code: couponCode,
      couponCode,
      amount: total,
      orderValue: total,
      serviceType: "product",
    }),
};
