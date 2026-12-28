import type { ComponentType } from "react";
import {
  TbZodiacAquarius,
  TbZodiacAries,
  TbZodiacCancer,
  TbZodiacCapricorn,
  TbZodiacGemini,
  TbZodiacLeo,
  TbZodiacLibra,
  TbZodiacPisces,
  TbZodiacSagittarius,
  TbZodiacScorpio,
  TbZodiacTaurus,
  TbZodiacVirgo,
} from "@repo/design/react-icons";

interface IconComponentProps {
  className?: string;
  strokeWidth?: number;
}

const ZODIAC_ICON_MAP: Record<string, ComponentType<IconComponentProps>> = {
  aries: TbZodiacAries,
  taurus: TbZodiacTaurus,
  gemini: TbZodiacGemini,
  cancer: TbZodiacCancer,
  leo: TbZodiacLeo,
  virgo: TbZodiacVirgo,
  libra: TbZodiacLibra,
  scorpio: TbZodiacScorpio,
  sagittarius: TbZodiacSagittarius,
  capricorn: TbZodiacCapricorn,
  aquarius: TbZodiacAquarius,
  pisces: TbZodiacPisces,
};

interface ZodiacIconProps {
  slug: string;
  className?: string;
  strokeWidth?: number;
}

/**
 * Renders the Tabler zodiac glyph for a given sign slug.
 */
export function ZodiacIcon({
  slug,
  className,
  strokeWidth = 1.6,
}: ZodiacIconProps) {
  const Icon = ZODIAC_ICON_MAP[slug.toLowerCase()] ?? TbZodiacAries;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
