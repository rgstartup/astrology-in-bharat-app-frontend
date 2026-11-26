export interface ExpertListingPricing {
  chat_price: number | null;
  call_price: number | null;
  video_call_price: number | null;
}

export interface ExpertListingReservationRequirement {
  price_per_minute: number | null;
  min_minutes_required: number;
  min_balance_required: number | null;
}

export interface ExpertListingReservationRequirements {
  chat: ExpertListingReservationRequirement;
  voice: ExpertListingReservationRequirement;
}

export interface ExpertListingSpecialization {
  id: number;
  title: string;
  slug: string;
}

export interface ExpertListingItem {
  id: number;
  name: string | null;
  avatar: string | null;
  about: string | null;
  languages: string | null;
  experience_in_years: number;
  rating: number | null;
  status: string;
  is_available: boolean;
  isAvailableForConsultation: boolean;
  last_seen_at: string | null;
  lastSeenAt: string | null;
  specializations: ExpertListingSpecialization[];
  pricing: ExpertListingPricing | null;
  reservation_requirements: ExpertListingReservationRequirements;
}

export interface ExpertListingParams {
  q?: string;
  specializations?: string[];
  location?: string;
  state?: string;
  minRating?: number;
  minExperience?: number;
  languages?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: "experience" | "rating" | "newest" | "name" | "price_asc" | "price_desc" | "none";
  onlineOnly?: boolean;
  service?: string;
  rating?: number;
  page?: number;
  limit?: number;
}