/**
 * @deprecated Legacy tuple-returning API module. Use feature-scoped
 * `EnvelopeResult` APIs under `src/features/settings/<section>/api.ts`,
 * `src/features/onboarding/api/`, or `src/features/payout-accounts/api/`.
 */
import apiV2 from "@/api/apiV2";
import type { EnvelopeResult } from "@repo/safe-fetch";
import { ApiError } from "@repo/safe-fetch";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import { Profile, Todo, PricingProfile } from "@/types/profile";

/**
 * @deprecated Use {@link getAccount} from `@/features/onboarding/api` instead.
 * Calls the legacy `/expert` endpoint which is unreliable; use `/expert/account` via `getAccount`.
 */
export const getProfile = async (): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get('/expert/account');
    if (!result.ok) return [null, result.error];
    const data = result.data ?? null;
    return [data, null];
};

/** @deprecated Use `updatePersonalInfoApi` / feature-scoped `EnvelopeResult` API. */
export const updateProfile = async (data: Partial<Profile>): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account', data);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Legacy tuple-returning API. Use feature-scoped `EnvelopeResult` APIs. */
export const createProfile = async (data: Partial<Profile>): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.post<any>('/expert/account', data);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `uploadCertificateFileApi` / `uploadPortfolioImageApi`. */
export const uploadDocument = async (file: File): Promise<[any | null, ApiError | null]> => {
    const formData = new FormData();
    formData.append('file', file);

    const result: EnvelopeResult<any> = await apiV2.post(`/expert/account/upload`, formData);
    if (!result.ok) return [null, result.error];
    const data = result.data ?? null;
    return [data, null];
};

/** Max video file size: 50MB */
export const MAX_VIDEO_SIZE_MB = 50;
export const MAX_VIDEO_SIZE_BYTES = MAX_VIDEO_SIZE_MB * 1024 * 1024;

/**
 * Upload large files (videos) DIRECTLY to backend - bypasses Vercel 4.5MB serverless limit.
 * Steps:
 *  1. Client-side size check (50MB max) with clear error
 *  2. Fetch access token from server-side route (reads httpOnly cookie)
 *  3. Upload FormData directly to backend URL with Bearer token
 */
/** @deprecated Use `uploadPortfolioVideoApi` (`EnvelopeResult`). */
export const uploadVideo = async (file: File): Promise<[any | null, ApiError | null]> => {
    // 1. Client-side size check
    if (file.size > MAX_VIDEO_SIZE_BYTES) {
        const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
        return [null, new ApiError(413, `File too large (${sizeMB}MB). Maximum allowed size is ${MAX_VIDEO_SIZE_MB}MB.`)];
    }

    try {
        // 2. Get auth token from server-side (reads httpOnly cookie)
        const tokenRes = await fetch('/api/get-upload-token', { credentials: 'include' });
        if (!tokenRes.ok) {
            return [null, new ApiError(401, 'Session expired. Please login again.')];
        }
        const { token } = await tokenRes.json();

        // 3. Upload DIRECTLY to backend - completely bypasses Vercel
        const backendUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:6543/api/v1')
            .replace(/\/+$/, '');

        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch(`${backendUrl}/expert/account/upload`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: formData,
        });

        const json = await res.json().catch(() => ({}));

        if (!res.ok) {
            const msg = json?.message || (res.status === 413 ? `File too large. Max ${MAX_VIDEO_SIZE_MB}MB allowed.` : 'Upload failed');
            return [null, new ApiError(res.status, msg)];
        }

        const data = json?.data ?? json;
        return [data, null];
    } catch (err: any) {
        return [null, new ApiError(0, err?.message || 'Network error during upload')];
    }
};



// Segmented Updates
/** @deprecated Use `updatePersonalInfoApi` (`EnvelopeResult`). */
export const updatePersonalInfo = async (data: any): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/personal-info', data);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `updatePricingApi` (`EnvelopeResult`). */
export const updatePricing = async (data: any): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/pricing', data);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `updateAvailability` in `features/header/api` (`EnvelopeResult`). */
export const updateExpertStatus = async (isAvailable: boolean): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/availability', { mode: isAvailable ? 'available' : 'unavailable' });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `features/payout-accounts/api` (`EnvelopeResult`). */
export const updateBankDetails = async (bankDetails: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/bank-details', { bank_details: bankDetails });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `updatePortfolioApi` (`EnvelopeResult`). */
export const updatePortfolio = async (data: any): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/portfolio', data);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `updateCertificatesApi` (`EnvelopeResult`). */
export const updateCertificates = async (certificates: string[]): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/certificates', { certificates });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `updateDocumentsApi` (`EnvelopeResult`). */
export const updateDocuments = async (documents: any[]): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/documents', { documents });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Legacy tuple-returning API. Use feature-scoped `EnvelopeResult` APIs. */
export const updateExperience = async (experience: any[]): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>('/expert/account/experience', { detailed_experience: experience });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

// Bank Account APIs
/** @deprecated Use `listPayoutAccountLinks` in `features/payout-accounts/api`. */
export const getBankAccounts = async (): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get('/expert/bank-accounts');
    if (!result.ok) return [null, result.error];
    const data = result.data ?? null;
    return [data, null];
};

/** @deprecated Use `features/payout-accounts/api`. */
export const addBankAccount = async (data: any): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.post<any>('/expert/bank-accounts', data);
    if (!result.ok) return [null, result.error];
    const respData = result.data ?? null;
    return [respData, null];
};

/** @deprecated Use `features/payout-accounts/api`. */
export const updateBankAccount = async (id: string, data: any): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>(`/expert/bank-accounts/${id}`, data);
    if (!result.ok) return [null, result.error];
    const respData = result.data ?? null;
    return [respData, null];
};

/** @deprecated Use `removePayoutAccount` in `features/payout-accounts/api`. */
export const deleteBankAccount = async (id: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.delete<any>(`/expert/bank-accounts/${id}`);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/** @deprecated Use `setPrimaryPayoutAccount` in `features/payout-accounts/api`. */
export const setPrimaryBankAccount = async (id: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>(`/expert/bank-accounts/${id}/set-primary`);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

// Todo APIs
/** @deprecated Legacy tuple-returning API. */
export const getTodos = async (): Promise<[Todo[] | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get('/expert/todos');
    if (!result.ok) return [null, result.error];
    const data = (result.data ?? null) as Todo[];
    return [data, null];
};

/** @deprecated Legacy tuple-returning API. */
export const createTodo = async (text: string): Promise<[Todo | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.post<any>('/expert/todos', { text });
    if (!result.ok) return [null, result.error];
    const data = (result.data ?? null) as Todo;
    return [data, null];
};

/** @deprecated Legacy tuple-returning API. */
export const updateTodo = async (id: string, updates: Partial<Todo>): Promise<[Todo | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.patch<any>(`/expert/todos/${id}`, updates);
    if (!result.ok) return [null, result.error];
    const data = (result.data ?? null) as Todo;
    return [data, null];
};

/** @deprecated Legacy tuple-returning API. */
export const deleteTodoApi = async (id: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.delete<any>(`/expert/todos/${id}`);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

// Puja APIs
/** @deprecated Legacy tuple-returning API. */
export const upsertPujaApi = async (data: any, id?: string): Promise<[any | null, ApiError | null]> => {
    const url = id ? `/expert/account/puja?id=${id}` : '/expert/account/puja';
    const result: EnvelopeResult<any> = await apiV2.post(url, data);
    if (!result.ok) return [null, result.error];
    const respData = result.data ?? null;
    return [respData, null];
};

/** @deprecated Legacy tuple-returning API. */
export const deletePujaApi = async (id: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.delete<any>(`/expert/account/puja/${id}`);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

/**
 * Maps an ExpertAccount (GET /expert/account) into the PricingProfile view model
 * used by the service/pricing page. Fields not returned by the account endpoint
 * (e.g. pujas) default to an empty array.
 */
export const toPricingProfile = (account: ExpertAccount | null): PricingProfile | null => {
    if (!account) return null;
    return {
        chat_price: account.pricing?.chat_price ?? 0,
        call_price: account.pricing?.call_price ?? 0,
        video_call_price: account.pricing?.video_call_price ?? 0,
        custom_services: (account.custom_services || []).map((cs) => ({
            id: String(cs.id),
            name: cs.name,
            price: typeof cs.price === "string" ? Number(cs.price) : cs.price,
            unit: cs.unit,
            description: cs.description,
        })),
        pujas: [],
    };
};
