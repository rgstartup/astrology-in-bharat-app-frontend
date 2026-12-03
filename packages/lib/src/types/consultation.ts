import { PaginatedResponse } from "./paginated.response";

export interface IConsultationTopic {
  id: number;
  title: string;
  description: string | null;
  slug: string;
  icon: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface IConsultationTopicResponse extends PaginatedResponse<IConsultationTopic> {}
