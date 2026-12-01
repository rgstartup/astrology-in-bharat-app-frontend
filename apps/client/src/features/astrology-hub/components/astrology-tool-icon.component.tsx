import type { ReactNode } from "react";
import { Box } from "@mantine/core";
import {
  Calculator,
  CalendarDays,
  Clock,
  Compass,
  Flame,
  Gem,
  Globe,
  Heart,
  HeartHandshake,
  HelpCircle,
  Home,
  Moon,
  Shield,
  Sparkles,
  Star,
  Sun,
  Users,
} from "@repo/design/lucide";
import styles from "./astrology-hub.module.css";

function getToolIcon(toolId: string): ReactNode {
  switch (toolId) {
    case "horoscope":
    case "sun-sign":
      return <Sun size={18} aria-hidden="true" />;
    case "moon-sign":
      return <Moon size={18} aria-hidden="true" />;
    case "panchang":
      return <CalendarDays size={18} aria-hidden="true" />;
    case "kundali-matching":
    case "love-calculator":
    case "love-compatibility":
    case "breakup-patchup":
      return <Heart size={18} aria-hidden="true" />;
    case "nakshatra-milan":
    case "nakshatra":
    case "nakshatra-finder":
      return <Star size={18} aria-hidden="true" />;
    case "mangal-dosha":
    case "flames":
      return <Flame size={18} aria-hidden="true" />;
    case "planet-positions":
      return <Globe size={18} aria-hidden="true" />;
    case "name-numerology":
    case "life-path":
    case "lucky-number-color":
    case "dahej-calculator":
      return <Calculator size={18} aria-hidden="true" />;
    case "relationship-timeline":
    case "marriage-age":
    case "shubh-muhurat":
      return <Clock size={18} aria-hidden="true" />;
    case "zodiac-compatibility":
      return <Users size={18} aria-hidden="true" />;
    case "gemstone-consultation":
      return <Gem size={18} aria-hidden="true" />;
    case "mangal-dosh-niwaran":
      return <Shield size={18} aria-hidden="true" />;
    case "vastu-consultation":
      return <Home size={18} aria-hidden="true" />;
    case "prashna-kundli":
      return <HelpCircle size={18} aria-hidden="true" />;
    case "online-puja":
    case "nadi-astrology":
      return <Sparkles size={18} aria-hidden="true" />;
    case "soulmate-initials":
      return <HeartHandshake size={18} aria-hidden="true" />;
    default:
      return <Compass size={18} aria-hidden="true" />;
  }
}

export function AstrologyToolIcon({ toolId }: { toolId: string }) {
  return <Box className={styles.iconTile}>{getToolIcon(toolId)}</Box>;
}
