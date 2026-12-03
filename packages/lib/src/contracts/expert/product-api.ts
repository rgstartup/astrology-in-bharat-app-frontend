/**
 * Expert Product API Response Contracts
 *
 * Mirrors backend product DTOs used by ProductService
 * (GET/POST/PATCH/DELETE /expert/products).
 */

export interface ExpertProductItem {
  id: string;
  name: string;
  short_description?: string | null;
  description: string;
  price: number;
  original_price: number;
  stock?: number | null;
  image_url: string;
  is_active: boolean;
}

export interface ExpertProductItemResponse {
  success: boolean;
  data: ExpertProductItem;
  message?: string;
}

export interface ExpertProductItemsResponse {
  success: boolean;
  data: ExpertProductItem[];
  message?: string;
}
