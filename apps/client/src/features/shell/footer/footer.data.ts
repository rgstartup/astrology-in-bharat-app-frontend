import { PATHS } from "@repo/routes";

export interface FooterTrustItem {
  icon: string;
  title: string;
  description: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export const FOOTER_TRUST_ITEMS: FooterTrustItem[] = [
  {
    icon: "fa-solid fa-shield-halved",
    title: "Your Privacy Matters",
    description: "Respect for your personal details",
  },
  {
    icon: "fa-solid fa-user-check",
    title: "Trusted Guidance",
    description: "Explore astrologer profiles",
  },
  {
    icon: "fa-solid fa-lock",
    title: "Payment Protection",
    description: "Protected online transactions",
  },
  {
    icon: "fa-solid fa-headset",
    title: "Dedicated Assistance",
    description: "Support when you need help",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Astrologers", href: PATHS.CONSULTANTS.ROOT },
      { label: "Free Astrology Tools", href: PATHS.FREE_SERVICES },
      { label: "Latest Articles", href: PATHS.BLOG },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Popular Consultations",
    links: [
      {
        label: "Love & Relationship",
        href: PATHS.ASTROLOGY.CALCULATOR.LOVE_COMPATIBILITY_CALCULATOR,
      },
      { label: "Career & Business", href: PATHS.CONSULTANTS.ASTROLOGERS },
      { label: "Marriage Guidance", href: PATHS.ASTROLOGY.KUNDALI_MATCHING },
      { label: "Kundali Analysis", href: PATHS.ASTROLOGY.KUNDLI },
      { label: "Vedic Astrology", href: PATHS.CONSULTANTS.ROOT },
      { label: "Daily Horoscope", href: PATHS.ASTROLOGY.HOROSCOPE },
    ],
  },
  {
    title: "Need Assistance?",
    links: [
      { label: "Customer Support", href: "/contact-us" },
      { label: "Frequently Asked Questions", href: PATHS.HELP },
      { label: "Privacy Policy", href: PATHS.PRIVACY_POLICY },
      { label: "Terms & Conditions", href: PATHS.TERMS_AND_CONDITIONS },
      { label: "Refund Policy", href: PATHS.REFUND_POLICY },
    ],
  },
];

export const FOOTER_SOCIAL_LINKS = [
  { label: "Facebook", icon: "fa-brands fa-facebook-f", href: "#" },
  { label: "Instagram", icon: "fa-brands fa-instagram", href: "#" },
  { label: "YouTube", icon: "fa-brands fa-youtube", href: "#" },
  { label: "X Twitter", icon: "fa-brands fa-x-twitter", href: "#" },
  { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", href: "#" },
] as const;
