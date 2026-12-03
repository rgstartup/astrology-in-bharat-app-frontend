export interface PaginationMeta {
  total: number;
  totalItems?: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  hasPreviousPage?: boolean;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  meta: PaginationMeta;
  message?: string;
}

