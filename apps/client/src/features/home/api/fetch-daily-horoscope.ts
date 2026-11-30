import { clientAPI, API_ROUTES } from "@/actions";

export interface DailyHoroscopeParams {
  sign: string;
  lang?: string;
}

export async function fetchDailyHoroscope({ sign, lang }: DailyHoroscopeParams) {
  return clientAPI.get(API_ROUTES.ASTROLOGY.HOROSCOPE_DAILY, {
    params: {
      sign: sign.toLowerCase(),
      ...(lang && { lang }),
    },
  });
}

export default fetchDailyHoroscope;
