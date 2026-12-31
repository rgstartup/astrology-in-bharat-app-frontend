import { PATHS } from "@repo/routes";

export interface NavLinkItem {
  label: string;
  href: string;
  icon: string;
}

export const TOPBAR_MESSAGES = [
  "Discover Guidance. Connect Your Way.",
  "Explore Experienced Astrologers.",
  "Choose Private Call or Chat Consultation.",
] as const;

export const SUPPORTED_LOCALES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
] as const;

export const PRIMARY_LINKS = [
  { label: "Home", href: PATHS.HOME },
  { label: "Talk to Astrologer", href: `${PATHS.CONSULTANTS.ROOT}?mode=call` },
  { label: "Chat with Astrologer", href: `${PATHS.CONSULTANTS.ROOT}?mode=chat` },
] as const;

export const FREE_TOOLS_LINKS: NavLinkItem[] = [
  {
    label: "Free Kundli",
    href: PATHS.ASTROLOGY.KUNDLI,
    icon: "fa-solid fa-scroll",
  },
  {
    label: "Kundli Matching",
    href: PATHS.ASTROLOGY.KUNDALI_MATCHING,
    icon: "fa-regular fa-heart",
  },
  {
    label: "Daily Horoscope",
    href: PATHS.ASTROLOGY.HOROSCOPE,
    icon: "fa-regular fa-sun",
  },
  {
    label: "Panchang",
    href: PATHS.ASTROLOGY.PANCHANG,
    icon: "fa-regular fa-calendar",
  },
  {
    label: "Numerology",
    href: PATHS.ASTROLOGY.CALCULATOR.NAME_NUMEROLOGY_CALCULATOR,
    icon: "fa-solid fa-hashtag",
  },
];

export const MORE_LINKS: NavLinkItem[] = [
  {
    label: "Astrology Services",
    href: PATHS.FREE_SERVICES,
    icon: "fa-solid fa-layer-group",
  },
  {
    label: "About Us",
    href: "/about",
    icon: "fa-regular fa-building",
  },
  {
    label: "Astrology Blog",
    href: PATHS.BLOG,
    icon: "fa-regular fa-newspaper",
  },
  {
    label: "Become an Astrologer",
    href: "https://astrology-in-bharat-app-expert-dash.vercel.app/register",
    icon: "fa-regular fa-star",
  },
  {
    label: "Contact Us",
    href: "/contact-us",
    icon: "fa-regular fa-envelope",
  },
];

export const MOBILE_LINKS: NavLinkItem[] = [
  { label: "Home", href: PATHS.HOME, icon: "fa-solid fa-house" },
  {
    label: "Talk to Astrologer",
    href: `${PATHS.CONSULTANTS.ROOT}?mode=call`,
    icon: "fa-solid fa-phone-volume",
  },
  {
    label: "Chat with Astrologer",
    href: `${PATHS.CONSULTANTS.ROOT}?mode=chat`,
    icon: "fa-regular fa-comment-dots",
  },
  {
    label: "Horoscope",
    href: PATHS.ASTROLOGY.HOROSCOPE,
    icon: "fa-regular fa-sun",
  },
  {
    label: "Free Kundli",
    href: PATHS.ASTROLOGY.KUNDLI,
    icon: "fa-solid fa-scroll",
  },
  {
    label: "Astrology Services",
    href: PATHS.FREE_SERVICES,
    icon: "fa-solid fa-layer-group",
  },
  { label: "Blog", href: PATHS.BLOG, icon: "fa-regular fa-newspaper" },
  {
    label: "Become an Astrologer",
    href: "https://astrology-in-bharat-app-expert-dash.vercel.app/register",
    icon: "fa-regular fa-star",
  },
];
