"use client";

import { clientAPI, API_ROUTES } from "@/actions";

export interface PlanetaryPositionsParams {
  datetime: string;
  lat: string;
  lon: string;
  lang: string;
}

export interface PlanetaryPositionItem {
  name: string;
  sign: string;
}

export interface PlanetaryPositionsResponse {
  data?: Array<{
    name?: string;
    zodiac?: { name?: string };
    position?: string;
  }>;
}

export async function fetchPlanetaryPositions({
  datetime,
  lat,
  lon,
  lang,
}: PlanetaryPositionsParams) {
  return clientAPI.get<PlanetaryPositionsResponse>(
    API_ROUTES.ASTROLOGY.PLANETARY_POSITIONS,
    {
      params: {
        datetime,
        lat,
        lon,
        lang,
      },
    },
  );
}

export default fetchPlanetaryPositions;