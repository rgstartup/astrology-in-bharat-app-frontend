import { clientAPI } from "@/actions";

/**
 * Fetches the signed-in client's profile for checkout address prefilling.
 * @returns The envelope result containing profile data.
 * @throws When the request fails before an envelope result is returned.
 */
export const getShopCheckoutProfile = () =>
  clientAPI.get<any>("/client/profile");
