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

const TOPIC_ICON_MAP: Record<string, LucideIcon> = {
  "love-relationships": Heart,
  "career-profession": Briefcase,
  "money-wealth": IndianRupee,
  "health-vitality": Activity,
  "marriage-kundli": HeartHandshake,
  "business-trade": TrendingUp,
  "education-exams": BookOpen,
  "spiritual-remedies": Flower2,
};

/**
 * Resolves a consistent Lucide icon component for a consultation topic slug.
 * Falls back to Compass for newly added backend topics.
 */
export function getTopicIcon(slug: string): LucideIcon {
  return TOPIC_ICON_MAP[slug] ?? Compass;
}
