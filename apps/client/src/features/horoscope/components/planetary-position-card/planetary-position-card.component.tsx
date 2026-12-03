"use client";

import {
  Badge,
  Box,
  Group,
  Paper,
  Progress,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { cx } from "@repo/design/cn";
import { useFormatter } from "next-intl";
import { ZODIAC_LIST } from "@/features/home/components/daily-horoscope/horoscope-scores.util";
import styles from "./planetary-position-card.module.css";

export interface PlanetaryPositionItem {
  name: string;
  sign: string;
}

interface PlanetaryPositionCardProps {
  planets: PlanetaryPositionItem[];
  activeSign: string;
  title?: string;
}

type ZodiacElement = "Earth" | "Water" | "Air" | "Fire";

const PLANET_GLYPHS: Record<string, string> = {
  sun: "\u2609\uFE0E",
  moon: "\u263D\uFE0E",
  mars: "\u2642\uFE0E",
  mercury: "\u263F\uFE0E",
  jupiter: "\u2643\uFE0E",
  venus: "\u2640\uFE0E",
  saturn: "\u2644\uFE0E",
  rahu: "\u260A\uFE0E",
  ketu: "\u260B\uFE0E",
};

const SIGN_GLYPHS: Record<string, string> = {
  aries: "\u2648\uFE0E",
  taurus: "\u2649\uFE0E",
  gemini: "\u264A\uFE0E",
  cancer: "\u264B\uFE0E",
  leo: "\u264C\uFE0E",
  virgo: "\u264D\uFE0E",
  libra: "\u264E\uFE0E",
  scorpio: "\u264F\uFE0E",
  sagittarius: "\u2650\uFE0E",
  capricorn: "\u2651\uFE0E",
  aquarius: "\u2652\uFE0E",
  pisces: "\u2653\uFE0E",
};

const MANTINE_COLOR_BY_ELEMENT: Record<ZodiacElement, string> = {
  Earth: "teal",
  Water: "blue",
  Air: "aibOrange",
  Fire: "aibMaroon",
};

const ELEMENT_ORDER: ZodiacElement[] = ["Earth", "Water", "Air", "Fire"];

const VEDIC_RASHI_TO_SLUG: Record<string, string> = {
  mesha: "aries",
  mesh: "aries",
  vrishabha: "taurus",
  vrishabh: "taurus",
  mithuna: "gemini",
  mithun: "gemini",
  karka: "cancer",
  kark: "cancer",
  karkata: "cancer",
  simha: "leo",
  singha: "leo",
  kanya: "virgo",
  tula: "libra",
  vrishchika: "scorpio",
  vrischika: "scorpio",
  vrishchik: "scorpio",
  dhanu: "sagittarius",
  dhanus: "sagittarius",
  makara: "capricorn",
  makar: "capricorn",
  kumbha: "aquarius",
  kumbh: "aquarius",
  meena: "pisces",
  meen: "pisces",
  mina: "pisces",
};

function resolveSignMeta(signName: string): {
  slug?: string;
  element?: ZodiacElement;
  glyph: string;
} {
  const normalized = signName.trim().toLowerCase();
  const mappedSlug = VEDIC_RASHI_TO_SLUG[normalized];
  const match = ZODIAC_LIST.find(
    (item) =>
      item.slug === (mappedSlug ?? normalized) ||
      item.enTitle.toLowerCase() === normalized ||
      item.hiTitle === signName.trim(),
  );

  if (!match) {
    return { glyph: "" };
  }

  return {
    slug: match.slug,
    element: match.enElement as ZodiacElement,
    glyph: SIGN_GLYPHS[match.slug] ?? "",
  };
}

function SignElementBadge({
  sign,
  element,
  glyph,
  isActive,
}: {
  sign: string;
  element?: ZodiacElement;
  glyph: string;
  isActive: boolean;
}) {
  const color = element ? MANTINE_COLOR_BY_ELEMENT[element] : "gray";

  if (isActive) {
    const activeTextColor = element === "Air" ? "aibInk.7" : "white";
    const activeShade = element === "Air" ? `${color}.6` : `${color}.7`;

    return (
      <Badge
        variant="filled"
        color={element ? activeShade : "aibInk.7"}
        c={activeTextColor}
        size="md"
        radius="sm"
        fw={600}
        py={4}
        px={10}
        h="auto"
        lh={1.25}
        style={{ flexShrink: 0 }}
      >
        {glyph ? `${glyph} ` : ""}
        {sign}
      </Badge>
    );
  }

  const lightTextColor = element === "Air" ? "aibOrange.9" : undefined;

  return (
    <Badge
      variant="light"
      color={color}
      c={lightTextColor}
      size="md"
      radius="sm"
      fw={600}
      py={4}
      px={10}
      h="auto"
      lh={1.25}
      style={{ flexShrink: 0 }}
    >
      {glyph ? `${glyph} ` : ""}
      {sign}
    </Badge>
  );
}

/**
 * Mantine-first "Planetary Position" card using `maroonTheme` tokens,
 * Mantine `Progress.Root` element balance bar, text-mode glyphs (`U+FE0E`),
 * element-coded sign badges, and dynamic "Your sign" highlighting.
 */
export function PlanetaryPositionCard({
  planets,
  activeSign,
  title = "Planetary Position",
}: PlanetaryPositionCardProps) {
  const format = useFormatter();
  const dateShort = format.dateTime(new Date(), {
    month: "short",
    day: "numeric",
  });

  const orderedPlanets = planets.slice(0, 9);
  const elementCounts: Record<ZodiacElement, number> = {
    Earth: 0,
    Water: 0,
    Air: 0,
    Fire: 0,
  };

  for (const planet of orderedPlanets) {
    const { element } = resolveSignMeta(planet.sign);
    if (element) {
      elementCounts[element] += 1;
    }
  }

  const totalPlanets = Math.max(orderedPlanets.length, 1);
  const normalizedActiveSign = activeSign.trim().toLowerCase();

  return (
    <Paper
      component="section"
      withBorder
      radius="lg"
      p="lg"
      className={styles.card}
      aria-label={title}
    >
      <Stack gap="md">
        <Group justify="space-between" align="baseline" gap="sm">
          <Title order={2} fz={20} fw={700} c="aibInk.7">
            {title}
          </Title>
          <Text fz={13} fw={500} c="aibInk.5" style={{ whiteSpace: "nowrap" }}>
            {dateShort}
          </Text>
        </Group>

        <Box>
          <Progress.Root
            size={10}
            radius="xl"
            aria-label={`Element balance: Earth ${elementCounts.Earth}, Water ${elementCounts.Water}, Air ${elementCounts.Air}, Fire ${elementCounts.Fire}`}
          >
            {ELEMENT_ORDER.map((element) => {
              const count = elementCounts[element];
              if (count === 0) return null;

              return (
                <Progress.Section
                  key={element}
                  value={(count / totalPlanets) * 100}
                  color={MANTINE_COLOR_BY_ELEMENT[element]}
                />
              );
            })}
          </Progress.Root>

          <Group gap={14} mt={8} wrap="wrap">
            {ELEMENT_ORDER.map((element) => (
              <Text key={element} fz="xs" fw={500} c="aibInk.5">
                {element} {elementCounts[element]}
              </Text>
            ))}
          </Group>
        </Box>

        <Stack gap={0}>
          {orderedPlanets.map((planet) => {
            const planetGlyph =
              PLANET_GLYPHS[planet.name.trim().toLowerCase()] ??
              "\u2609\uFE0E";
            const signMeta = resolveSignMeta(planet.sign);
            const isYourSign =
              Boolean(signMeta.slug) && signMeta.slug === normalizedActiveSign;

            return (
              <Box
                key={planet.name}
                className={cx(
                  styles.planetRow,
                  isYourSign && styles.planetRowActive,
                )}
              >
                <span className={styles.glyphSymbol} aria-hidden="true">
                  {planetGlyph}
                </span>

                <Group flex={1} miw={0} gap={8} align="center" wrap="wrap">
                  <Text fz={15} fw={600} c="aibInk.7">
                    {planet.name}
                  </Text>
                  {isYourSign && (
                    <Badge
                      variant="filled"
                      color="aibMaroon"
                      size="xs"
                      radius="sm"
                    >
                      Your sign
                    </Badge>
                  )}
                </Group>

                <SignElementBadge
                  sign={planet.sign}
                  element={signMeta.element}
                  glyph={signMeta.glyph}
                  isActive={isYourSign}
                />
              </Box>
            );
          })}
        </Stack>
      </Stack>
    </Paper>
  );
}
