import apiV2 from "@/api/apiV2";
import type { ExpertFullAvailabilityResponse } from "@/lib/socket";
import { API_ROUTES } from "@/utils/api.routes";

export function getMyAvailability() {
  return apiV2.get<ExpertFullAvailabilityResponse>(
    API_ROUTES.ACCOUNT.AVAILABILITY_ME,
  );
}

export function updateAvailability(mode: "available" | "unavailable") {
  return apiV2.patch<{ mode: string }>(API_ROUTES.ACCOUNT.AVAILABILITY, {
    mode,
  });
}
