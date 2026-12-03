import { clientAPI, API_ROUTES } from "@/actions";
import { AuthService } from "@/services/auth.service";
import { updateClientProfile as updateClientProfileBase } from "@/libs/api-profile";
import { PaginatedExpertResponse } from "@repo/lib";

/**
 * Client Dashboard SafeFetch API Client
 * All requests return envelope results ({ ok, data, error, meta }).
 */

export async function fetchClientProfile() {
  return AuthService.fetchProfile();
}

export async function updateClientProfile(payload: any) {
  return updateClientProfileBase(payload);
}

export async function fetchBirthAstrologyDetails(params: {
  datetime: string;
  lat: string | number;
  lon: string | number;
}) {
  const query = new URLSearchParams({
    datetime: params.datetime,
    lat: String(params.lat),
    lon: String(params.lon),
  });
  return clientAPI.get<any>(`/astrology/birth-details?${query.toString()}`);
}

/**
 * @deprecated Legacy `/chat` REST. Migrate to a canonical
 * `GET /client/chat/active` once the backend exposes it; do not add new callers.
 */
export async function fetchActiveClientConsultation() {
  return clientAPI.get<any>("/chat/sessions/active-client");
}

export async function fetchDailyHoroscope(sign: string, lang: string = "en") {
  const effectiveSign = (sign || "gemini").toLowerCase();
  return clientAPI.get<any>(`/astrology/horoscope-daily?sign=${effectiveSign}&lang=${lang}`);
}

export async function fetchRecommendedExperts(limit: number = 4, sort: string = "rating") {
  return clientAPI.get<PaginatedExpertResponse>(`${API_ROUTES.EXPERTS.LIST}?limit=${limit}&sort=${sort}`);
}

export async function fetchRecentKundliReports() {
  return clientAPI.get<any>("/astrology/my-kundli-reports");
}

export type ClientConsultationMode = "chat" | "voice" | "video";

export type ClientConsultationStatus =
  | "requested"
  | "accepted"
  | "active"
  | "completed"
  | "cancelled"
  | "rejected"
  | "missed"
  | "expired"
  | "reopened"
  | "closed";

export interface ClientConsultationHistoryItem {
  id: number;
  display_id: string;
  mode: ClientConsultationMode;
  status: ClientConsultationStatus;
  started_at: string | null;
  ended_at: string | null;
  duration_seconds: number;
  created_at: string;
  rate_per_minute: number;
  total_cost: number;
  payable_amount: number;
  wallet_deduction: number;
  promotional_discount: number;
  consumed_promotional_seconds: number;
  expert: {
    id: number;
    name: string;
    avatar: string | null;
    specialization: string | null;
  };
  review: {
    rating: number;
    comment: string | null;
  } | null;
}

export interface ClientConsultationHistoryResponse {
  success: boolean;
  type: "paginated";
  data: ClientConsultationHistoryItem[];
  meta: {
    timestamp: string;
    requestId: string;
    pagination: {
      page: number;
      limit: number;
      totalItems: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
}

export interface FetchConsultationHistoryParams {
  page?: number;
  limit?: number;
  search?: string;
  mode?: ClientConsultationMode;
  status?: ClientConsultationStatus;
}

export async function fetchConsultationHistory(
  params?: FetchConsultationHistoryParams | number,
) {
  const normalized: FetchConsultationHistoryParams =
    typeof params === "number" ? { limit: params } : (params ?? {});

  const query = new URLSearchParams();
  if (normalized.page) query.set("page", String(normalized.page));
  if (normalized.limit) query.set("limit", String(normalized.limit));
  if (normalized.search?.trim()) query.set("search", normalized.search.trim());
  if (normalized.mode) query.set("mode", normalized.mode);
  if (normalized.status) query.set("status", normalized.status);

  const qs = query.toString();
  const url = qs
    ? `${API_ROUTES.CONSULTATION.HISTORY}?${qs}`
    : API_ROUTES.CONSULTATION.HISTORY;

  return clientAPI.get<ClientConsultationHistoryResponse>(url);
}

export async function fetchMyOrders(limit?: number) {
  const url = limit ? `/orders/my-orders?limit=${limit}` : "/orders/my-orders";
  return clientAPI.get<any>(url);
}

export async function fetchWalletBalance() {
  return AuthService.fetchBalance();
}
