import apiV2 from "@/api/apiV2";
import type { ApiError, EnvelopeResult } from "@repo/safe-fetch";

export const getEarningsStats = async (
    period: string = 'last_6_months',
    startDate?: string,
    endDate?: string
): Promise<[any | null, ApiError | null]> => {
    let url = `/expert/earnings/stats?period=${period}`;
    if (startDate) url += `&startDate=${startDate}`;
    if (endDate) url += `&endDate=${endDate}`;

    const result: EnvelopeResult<any> = await apiV2.get(url);
    if (!result.ok) return [null, result.error];
    const data = result.data ?? null;
    return [data, null];
};

export const getEarningsHistory = async (page: number = 1, limit: number = 10): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get(`/expert/earnings?page=${page}&limit=${limit}`);
    if (!result.ok) return [null, result.error];
    const data = result.data ?? null;
    return [data, null];
};
