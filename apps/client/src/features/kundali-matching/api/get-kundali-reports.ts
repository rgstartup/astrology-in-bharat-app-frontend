"use client";

import { clientAPI } from "@/actions";
import type { AdvancedMatchResults } from "@/lib/types";

export interface KundliReportEnvelope {
  data?: AdvancedMatchResults;
}

export interface KundaliMatchingPayload {
  boy_dob: string;
  boy_lat: string;
  boy_lon: string;
  boy_tz: string;
  boy_name: string;
  boy_place: string;
  girl_dob: string;
  girl_lat: string;
  girl_lon: string;
  girl_tz: string;
  girl_name: string;
  girl_place: string;
}

export async function getKundaliReports(
  payload: KundaliMatchingPayload,
) {
  return clientAPI.post<KundliReportEnvelope | AdvancedMatchResults>(
    "/astrology/kundli-reports",
    payload,
  );
}

export default getKundaliReports;