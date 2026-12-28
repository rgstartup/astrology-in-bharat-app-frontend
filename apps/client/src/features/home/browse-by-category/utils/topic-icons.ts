import {
  Activity,
  BookOpen,
  Briefcase,
  Compass,
  Flower2,
  Heart,
  HeartHandshake,
  IndianRupee,
  TrendingUp,
  type LucideIcon,
} from "@repo/design/lucide";

export interface TopicVisual {
  Icon: LucideIcon;
  accent: string;
  tint: string;
}

const DEFAULT_TOPIC_VISUAL: TopicVisual = {
  Icon: Compass,
  accent: "#7D1B28",
  tint: "#FDF1F2",
};

const TOPIC_VISUAL_MAP: Record<string, TopicVisual> = {
  "love-relationships": {
    Icon: Heart,
    accent: "#BE123C",
    tint: "#FFF0F3",
  },
  "career-profession": {
    Icon: Briefcase,
    accent: "#0F766E",
    tint: "#EFFBF9",
  },
  "money-wealth": {
    Icon: IndianRupee,
    accent: "#047857",
    tint: "#EEFBF4",
  },
  "health-vitality": {
    Icon: Activity,
    accent: "#15803D",
    tint: "#F0FAF3",
  },
  "marriage-kundli": {
    Icon: HeartHandshake,
    accent: "#BE185D",
    tint: "#FDF2F8",
  },
  "business-trade": {
    Icon: TrendingUp,
    accent: "#B45309",
    tint: "#FEF6E6",
  },
  "education-exams": {
    Icon: BookOpen,
    accent: "#3730A3",
    tint: "#F0F2FF",
  },
  "spiritual-remedies": {
    Icon: Flower2,
    accent: "#D95A10",
    tint: "#FFF2EA",
  },
};

/**
 * Resolves icon and dedicated mineral/heritage accent colors for a
 * consultation topic slug. Falls back to Compass + deep maroon.
 */
export function getTopicVisual(slug: string): TopicVisual {
  return TOPIC_VISUAL_MAP[slug] ?? DEFAULT_TOPIC_VISUAL;
}

/**
 * Resolves a consistent Lucide icon component for a consultation topic slug.
 * Falls back to Compass for newly added backend topics.
 */
export function getTopicIcon(slug: string): LucideIcon {
  return getTopicVisual(slug).Icon;
}
