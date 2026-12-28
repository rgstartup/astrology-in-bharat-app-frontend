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
  accent: string;
  tint: string;
}

export const INITIAL_VISIBLE_SERVICES = 8;

export const ASTROLOGY_SERVICES: readonly AstrologyServiceItem[] = [
  {
    key: "kundli",
    image: "/images/services/kundli-birth-chart.jpg",
    href: PATHS.ASTROLOGY.KUNDLI,
    accent: "#D95A10",
    tint: "#FFF2EA",
  },
  {
    key: "panchang",
    image: "/images/services/panchang.jpg",
    href: PATHS.ASTROLOGY.PANCHANG,
    accent: "#B45309",
    tint: "#FEF6E6",
  },
  {
    key: "numerology",
    image: "/images/services/numerology.jpg",
    href: PATHS.ASTROLOGY.CALCULATOR.NAME_NUMEROLOGY_CALCULATOR,
    accent: "#3730A3",
    tint: "#F0F2FF",
  },
  {
    key: "vedicAstrology",
    image: "/images/services/vedic-astrology.jpg",
    href: PATHS.CONSULTANTS.ASTROLOGERS,
    accent: "#7D1B28",
    tint: "#FDF1F2",
  },
  {
    key: "matchmaking",
    image: "/images/services/matchmaking.jpg",
    href: PATHS.ASTROLOGY.KUNDALI_MATCHING,
    accent: "#BE123C",
    tint: "#FFF0F3",
  },
  {
    key: "relationshipGuidance",
    image: "/images/services/relationship-guidance.jpg",
    href: PATHS.ASTROLOGY.CALCULATOR.LOVE_COMPATIBILITY_CALCULATOR,
    accent: "#BE185D",
    tint: "#FDF2F8",
  },
  {
    key: "muhurat",
    image: "/images/services/muhurat.jpg",
    href: PATHS.ASTROLOGY.MUHURAT,
    accent: "#9A3412",
    tint: "#FFF4EC",
  },
  {
    key: "nakshatra",
    image: "/images/services/nakshatra.jpg",
    href: PATHS.ASTROLOGY.NAKSHATRA,
    accent: "#1E40AF",
    tint: "#EFF5FF",
  },
  {
    key: "careerAstrology",
    image: "/images/services/career-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
    accent: "#0F766E",
    tint: "#EFFBF9",
  },
  {
    key: "financeAstrology",
    image: "/images/services/finance-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
    accent: "#047857",
    tint: "#EEFBF4",
  },
  {
    key: "familyAstrology",
    image: "/images/services/family-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
    accent: "#7E22CE",
    tint: "#F8F2FF",
  },
  {
    key: "healthAstrology",
    image: "/images/services/health-astrology.jpg",
    href: PATHS.CONSULTANTS.ROOT,
    accent: "#15803D",
    tint: "#F0FAF3",
  },
  {
    key: "zodiacSigns",
    image: "/images/services/zodiac-signs.jpg",
    href: PATHS.ASTROLOGY.HOROSCOPE,
    accent: "#6D28D9",
    tint: "#F5F2FF",
  },
  {
    key: "tarotReading",
    image: "/images/services/tarot-reading.jpg",
    href: PATHS.CONSULTANTS.ROOT,
    accent: "#86198F",
    tint: "#FCF2FD",
  },
  {
    key: "onlinePooja",
    image: "/images/services/online-pooja.jpg",
    href: PATHS.ASTROLOGY.ONLINE_PUJA,
    accent: "#C2410C",
    tint: "#FFF3EC",
  },
  {
    key: "palmistry",
    image: "/images/services/palmistry.jpg",
    href: PATHS.CONSULTANTS.ROOT,
    accent: "#92400E",
    tint: "#FEF8EA",
  },
] as const;
