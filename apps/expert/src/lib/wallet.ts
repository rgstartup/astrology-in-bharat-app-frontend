import apiV2 from "@/api/apiV2";
import type { ApiError, EnvelopeResult } from "@repo/safe-fetch";
import { WalletStatsData, WalletTransaction } from "@/types/wallet";

export const getWalletBalance = async (): Promise<[WalletStatsData | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get('/expert/wallet/balance');
    if (!result.ok) return [null, result.error];
    const data = result.data?.data?.data || result.data?.data || result.data;

    // Normalize snake_case to camelCase
    return [{
        availableBalance: data.available_balance ?? data.availableBalance ?? 0,
        totalWithdrawn: data.total_withdrawn ?? data.totalWithdrawn ?? 0,
        pendingApproval: data.pending_amount ?? data.pendingApproval ?? 0,
        processing: data.processing_amount ?? data.processing ?? 0,
        totalEarnings: data.total_earnings ?? data.totalEarnings ?? 0,
        balanceTrend: data.balanceTrend ?? 0
    }, null];
};

export const getWalletTransactions = async (page: number = 1, limit: number = 10): Promise<[{ transactions: WalletTransaction[], total: number } | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get(`/expert/wallet/transactions?page=${page}&limit=${limit}`);
    if (!result.ok) return [null, result.error];
    const data = result.data?.data?.data || result.data?.data || result.data;

    const transactions = (data.items || data.transactions || (Array.isArray(data) ? data : [])).map((tx: any) => ({
        id: String(tx.id),
        createdAt: tx.created_at || tx.createdAt || tx.date,
        info: tx.description || tx.purpose || "Transaction",
        type: tx.type,
        amount: Number(tx.amount || 0),
        status: tx.status || 'completed',
        bankAccount: tx.bank_account || tx.bankAccount,
        remark: tx.remark || null,
        transactionNo: String(tx.transaction_no || tx.id),
    }));

    return [{
        transactions,
        total: data.total ?? transactions.length
    }, null];
};

export const requestWithdrawal = async (amount: number, bankAccountId: string): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.post('/expert/wallet/withdraw', {
        amount: Number(amount),
        bank_account_id: String(bankAccountId), // Backend expects number and snake_case
    });
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

export const getWithdrawalRequests = async (params?: any): Promise<[any | null, ApiError | null]> => {
    const queryString = params ? '?' + new URLSearchParams(params).toString() : '';
    const result: EnvelopeResult<any> = await apiV2.get(`/expert/wallet/withdrawals${queryString}`);
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};

export const getPayoutDetails = async (): Promise<[any | null, ApiError | null]> => {
    const result: EnvelopeResult<any> = await apiV2.get('/expert/wallet/payout-details');
    if (!result.ok) return [null, result.error];
    return [result.data, null];
};
