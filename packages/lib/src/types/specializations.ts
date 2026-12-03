import { PaginationMeta } from "./paginated.response";

export interface Specialization {
  id: number;
  title: string;
  description: string | null;
  icon: string | null;
  slug: string;
  is_active: boolean;
  sort_order: number;
  created_at: string | Date;
  updated_at: string | Date;
}

/** Envelope instance paginated response format: { data: T[], meta: PaginationMeta } */
export interface PaginatedEnvelopeResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export type IPaginatedSpecializationResponse = PaginatedEnvelopeResponse<Specialization>;
