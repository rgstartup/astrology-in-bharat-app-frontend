import apiV2 from "@/api/apiV2";
import { getErrorMessage } from "@repo/lib";
import type { ExpertProductItem, ExpertProductItemsResponse } from "@repo/lib";

export interface Product {
    id?: string;
    _id?: string;
    name: string;
    shortDescription?: string;
    description: string;
    price: number;
    originalPrice: number;
    stock?: number;
    imageUrl: string;
    isActive?: boolean;
}

const fromApiProduct = (raw: any): Product => ({
    id: String(raw?.id ?? ""),
    name: raw?.name || "",
    shortDescription: raw?.short_description || "",
    description: raw?.description || "",
    price: Number(raw?.price ?? 0),
    originalPrice: Number(raw?.original_price ?? 0),
    stock: Number(raw?.stock ?? 0),
    imageUrl: raw?.image_url || "",
    isActive: raw?.is_active ?? true,
});

const normalizeFormData = (input: FormData) => {
    const out = new FormData();
    for (const [key, value] of input.entries()) {
        if (key === "originalPrice") { out.append("original_price", value); continue; }
        if (key === "shortDescription") { out.append("short_description", value); continue; }
        if (key === "imageUrl") { out.append("image_url", value); continue; }
        if (key === "isActive") { out.append("is_active", value); continue; }
        out.append(key, value);
    }
    return out;
};

// baseURL already contains /api/v1
const BASE = "/expert/products";

export const ProductService = {
    /** Fetch only this expert's own products */
    getProducts: async (): Promise<Product[]> => {
        const result = await apiV2.get<ExpertProductItem[]>(BASE);
        if (!result.ok) throw new Error("Failed to fetch products");
        return result.data.map(fromApiProduct);
    },

    /** Create a new product under this expert */
    createProduct: async (fd: FormData): Promise<ExpertProductItem> => {
        const result = await apiV2.post<ExpertProductItem>(BASE, normalizeFormData(fd));
        if (!result.ok) {
            throw new Error(getErrorMessage(result.error) || "Failed to create product");
        }
        return result.data;
    },

    /** Update an existing product */
    updateProduct: async (id: string, fd: FormData): Promise<ExpertProductItem> => {
        const result = await apiV2.patch<ExpertProductItem>(`${BASE}/${id}`, normalizeFormData(fd));
        if (!result.ok) {
            throw new Error(getErrorMessage(result.error) || "Failed to update product");
        }
        return result.data;
    },

    /** Delete a product */
    deleteProduct: async (id: string): Promise<ExpertProductItem> => {
        const result = await apiV2.delete<ExpertProductItem>(`${BASE}/${id}`);
        if (!result.ok) {
            throw new Error(getErrorMessage(result.error) || "Failed to delete product");
        }
        return result.data;
    },
};
