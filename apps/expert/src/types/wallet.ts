export interface WalletStatsData {
  availableBalance: number;
  totalWithdrawn: number;
  pendingApproval: number;
  processing: number;
  totalEarnings: number;
  balanceTrend?: number;
}

export interface WalletTransaction {
  id: string;
  info: string;
  type: string;
  amount: number;
  status: string;
  createdAt: string;
  remark?: string | null;
  transactionNo: string;
  bankAccount?: string;
}

export interface BankAccount {
  id: string;
  account_holder_name: string;
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  is_primary: boolean;
}
