export type ToolCategory = 
  | "daily-guidance"
  | "birth-chart-compatibility"
  | "calculators"
  | "remedies-consultations";

export interface AstrologyTool {
  id: string;
  title: string;
  description: string;
  route: string;
  icon: string;
  category: ToolCategory;
}

export interface ToolCategoryConfig {
  id: ToolCategory;
  label: string;
  headline: string;
  tools: AstrologyTool[];
}

export const astrologyTools: AstrologyTool[] = [
  // Daily Guidance (light section)
  {
    id: "horoscope",
    title: "Daily Horoscope",
    description: "Personalized daily predictions for your zodiac sign",
    route: "/astrology/horoscope",
    icon: "fa-solid fa-sun",
    category: "daily-guidance",
  },
  {
    id: "sun-sign",
    title: "Sun Sign",
    description: "Discover your core personality traits and life path",
    route: "/astrology/sun-sign",
    icon: "fa-solid fa-circle",
    category: "daily-guidance",
  },
  {
    id: "moon-sign",
    title: "Moon Sign (Rashi)",
    description: "Understand your emotional nature and inner self",
    route: "/astrology/moon-sign",
    icon: "fa-solid fa-moon",
    category: "daily-guidance",
  },
  {
    id: "panchang",
    title: "Panchang",
    description: "Daily planetary timings, tithi, nakshatra & festivals",
    route: "/astrology/panchang",
    icon: "fa-solid fa-calendar-days",
    category: "daily-guidance",
  },

  // Birth Chart & Compatibility (dark section)
  {
    id: "kundali-matching",
    title: "Kundali Matching",
    description: "Marriage compatibility by birth charts (Ashtakoota)",
    route: "/astrology/kundali-matching-by-name",
    icon: "fa-solid fa-heart",
    category: "birth-chart-compatibility",
  },
  {
    id: "nakshatra-milan",
    title: "Nakshatra Milan",
    description: "Star-based compatibility analysis for marriage",
    route: "/astrology/nakshatra-milan",
    icon: "fa-solid fa-star",
    category: "birth-chart-compatibility",
  },
  {
    id: "mangal-dosha",
    title: "Mangal Dosha",
    description: "Check Kuja dosha and get remedial solutions",
    route: "/astrology/mangal-dosha",
    icon: "fa-solid fa-fire",
    category: "birth-chart-compatibility",
  },
  {
    id: "nakshatra",
    title: "Nakshatra Finder",
    description: "Find your birth star and its characteristics",
    route: "/astrology/nakshatra",
    icon: "fa-solid fa-location-crosshairs",
    category: "birth-chart-compatibility",
  },

  // Calculators (light section)
  {
    id: "love-calculator",
    title: "Love Calculator",
    description: "Fun compatibility score by names",
    route: "/astrology/love-calculator",
    icon: "fa-solid fa-heart",
    category: "calculators",
  },
  {
    id: "flames",
    title: "FLAMES",
    description: "Relationship prediction: Friend, Love, Affection, Marriage, Enemy, Sibling",
    route: "/astrology/calculator/flames",
    icon: "fa-solid fa-fire",
    category: "calculators",
  },
  {
    id: "life-path",
    title: "Life Path Number",
    description: "Numerology: Your life purpose from birth date",
    route: "/astrology/calculator/life-path",
    icon: "fa-solid fa-route",
    category: "calculators",
  },
  {
    id: "marriage-age",
    title: "Marriage Age",
    description: "Predict ideal marriage timing from name & DOB",
    route: "/astrology/calculator/marriage-age",
    icon: "fa-solid fa-ring",
    category: "calculators",
  },
  {
    id: "planet-positions",
    title: "Planet Positions",
    description: "Current planetary positions in your birth chart",
    route: "/astrology/calculator/planet-calculator",
    icon: "fa-solid fa-globe",
    category: "calculators",
  },
  {
    id: "name-numerology",
    title: "Name Numerology",
    description: "Destiny, soul urge & personality numbers from name",
    route: "/astrology/calculator/name-numerology",
    icon: "fa-solid fa-calculator",
    category: "calculators",
  },
  {
    id: "soulmate-initials",
    title: "Soulmate Initials",
    description: "First letter of your future partner's name",
    route: "/astrology/calculator/soulmate-name-initials",
    icon: "fa-solid fa-key",
    category: "calculators",
  },
  {
    id: "lucky-number-color",
    title: "Lucky Number & Color",
    description: "Personal lucky numbers and colors for success",
    route: "/astrology/calculator/lucky-number-color",
    icon: "fa-solid fa-dice",
    category: "calculators",
  },
  {
    id: "relationship-timeline",
    title: "Relationship Timeline",
    description: "Future relationship milestones prediction",
    route: "/astrology/calculator/relationship-future-timeline",
    icon: "fa-solid fa-timeline",
    category: "calculators",
  },
  {
    id: "breakup-patchup",
    title: "Breakup / Patchup",
    description: "Chances of reconciliation or separation",
    route: "/astrology/calculator/breakup-patchup",
    icon: "fa-solid fa-heart-crack",
    category: "calculators",
  },
  {
    id: "dahej-calculator",
    title: "Dahej Calculator",
    description: "Traditional dowry estimation (for awareness)",
    route: "/astrology/calculator/dahej",
    icon: "fa-solid fa-indian-rupee-sign",
    category: "calculators",
  },
  {
    id: "zodiac-compatibility",
    title: "Zodiac Compatibility",
    description: "Sign-to-sign compatibility matrix",
    route: "/astrology/calculator/zodiac-sign-compatibility",
    icon: "fa-solid fa-people-group",
    category: "calculators",
  },
  {
    id: "love-compatibility",
    title: "Love Compatibility",
    description: "Deep romantic compatibility analysis",
    route: "/astrology/calculator/love-compatibility",
    icon: "fa-solid fa-heart-pulse",
    category: "calculators",
  },
  {
    id: "nakshatra-finder",
    title: "Nakshatra Finder",
    description: "Find nakshatra from birth details",
    route: "/astrology/calculator/nakshatra-finder",
    icon: "fa-solid fa-search-location",
    category: "calculators",
  },

  // Remedies & Consultations (dark section)
  {
    id: "online-puja",
    title: "Online Puja Booking",
    description: "Book Vedic rituals & ceremonies online",
    route: "/astrology/online-puja",
    icon: "fa-solid fa-om",
    category: "remedies-consultations",
  },
  {
    id: "kaal-sarp-dosh",
    title: "Kaal Sarp Dosh",
    description: "Analysis & remedies for Kaal Sarpa Yoga",
    route: "/astrology/kaal-sarp-dosh",
    icon: "fa-solid fa-dragon",
    category: "remedies-consultations",
  },
  {
    id: "gemstone-consultation",
    title: "Gemstone Consultation",
    description: "Lucky gemstone recommendation by birth chart",
    route: "/astrology/gemstone-consultation",
    icon: "fa-solid fa-gem",
    category: "remedies-consultations",
  },
  {
    id: "nadi-astrology",
    title: "Nadi Astrology",
    description: "Ancient palm leaf readings for past life karma",
    route: "/astrology/nadi-astrology",
    icon: "fa-solid fa-hand",
    category: "remedies-consultations",
  },
  {
    id: "prashna-kundli",
    title: "Prashna Kundli",
    description: "Instant answers to specific questions",
    route: "/astrology/prashna-kundli",
    icon: "fa-solid fa-question",
    category: "remedies-consultations",
  },
  {
    id: "mangal-dosh-niwaran",
    title: "Mangal Dosh Niwaran",
    description: "Remedies to reduce Manglik dosha effects",
    route: "/astrology/mangal-dosh-niwaran",
    icon: "fa-solid fa-shield-halved",
    category: "remedies-consultations",
  },
  {
    id: "vastu-consultation",
    title: "Vastu Consultation",
    description: "Home & office energy alignment guidance",
    route: "/astrology/vastu-consultation",
    icon: "fa-solid fa-home",
    category: "remedies-consultations",
  },
  {
    id: "palmistry",
    title: "Palmistry",
    description: "Hand reading for life insights & predictions",
    route: "/astrology/palmistry",
    icon: "fa-solid fa-hand-palm",
    category: "remedies-consultations",
  },
];

export const toolCategories: ToolCategoryConfig[] = [
  {
    id: "daily-guidance",
    label: "Daily Guidance",
    headline: "Daily Cosmic Guidance",
    tools: astrologyTools.filter((t) => t.category === "daily-guidance"),
  },
  {
    id: "birth-chart-compatibility",
    label: "Birth Chart & Compatibility",
    headline: "Birth Chart & Compatibility",
    tools: astrologyTools.filter((t) => t.category === "birth-chart-compatibility"),
  },
  {
    id: "calculators",
    label: "Astrology Calculators",
    headline: "Astrology Calculators",
    tools: astrologyTools.filter((t) => t.category === "calculators"),
  },
  {
    id: "remedies-consultations",
    label: "Remedies & Consultations",
    headline: "Remedies & Consultations",
    tools: astrologyTools.filter((t) => t.category === "remedies-consultations"),
  },
];

export function getToolById(id: string): AstrologyTool | undefined {
  return astrologyTools.find((t) => t.id === id);
}

export function getToolsByCategory(category: ToolCategory): AstrologyTool[] {
  return astrologyTools.filter((t) => t.category === category);
}