import { PATHS } from "@repo/routes";

export type AstrologyServiceKey =
  | "kundli"
  | "panchang"
  | "numerology"
  | "vedicAstrology"
  | "matchmaking"
  | "relationshipGuidance"
  | "muhurat"
  | "nakshatra"
  | "careerAstrology"
  | "financeAstrology"
  | "familyAstrology"
  | "healthAstrology"
  | "zodiacSigns"
  | "tarotReading"
  | "onlinePooja"
  | "palmistry";

export interface AstrologyServiceItem {
  key: AstrologyServiceKey;
  image: string;
  href: string;
}

export const INITIAL_VISIBLE_SERVICES = 8;

export const ASTROLOGY_SERVICES: readonly AstrologyServiceItem[] = [
  { key: "kundli", image: "/images/services/kundli-birth-chart.jpg", href: PATHS.ASTROLOGY.KUNDLI },
  {
    key: "panchang",
    image: "/images/services/panchang.jpg",
    href: PATHS.ASTROLOGY.PANCHANG,
  },
  {
    key: "numerology",
    image: "/images/services/numerology.jpg",
    href: PATHS.ASTROLOGY.CALCULATOR.NAME_NUMEROLOGY_CALCULATOR,
  },
  {
    key: "vedicAstrology",
    image: "/images/services/vedic-astrology.jpg",
    href: PATHS.CONSULTANTS.ASTROLOGERS,
  },
  {
    key: "matchmaking",
    image: "/images/services/matchmaking.jpg",
    href: PATHS.ASTROLOGY.KUNDALI_MATCHING,
  },
  {
    key: "relationshipGuidance",
    image: "/images/services/relationship-guidance.jpg",
    href: PATHS.ASTROLOGY.CALCULATOR.LOVE_COMPATIBILITY_CALCULATOR,
  },
  {
    key: "muhurat",
    image: "/images/services/muhurat.jpg",
    href: PATHS.ASTROLOGY.MUHURAT,
  },
  {
    key: "nakshatra",
    image: "/images/services/nakshatra.jpg",
    href: PATHS.ASTROLOGY.NAKSHATRA,
  },
  {
    key: "careerAstrology",
    image: "/images/services/career-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "financeAstrology",
    image: "/images/services/finance-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "familyAstrology",
    image: "/images/services/family-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "healthAstrology",
    image: "/images/services/health-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "zodiacSigns",
    image: "/images/services/zodiac-signs.jpg",
    href: PATHS.ASTROLOGY.HOROSCOPE,
  },
  {
    key: "tarotReading",
    image: "/images/services/tarot-reading.jpg",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "onlinePooja",
    image: "/images/services/online-pooja.jpg",
    href: PATHS.ASTROLOGY.ONLINE_PUJA,
  },
  {
    key: "palmistry",
    image: "/images/services/palmistry.jpg",
    href: PATHS.CONSULTANTS.ROOT,
  },
] as const;
