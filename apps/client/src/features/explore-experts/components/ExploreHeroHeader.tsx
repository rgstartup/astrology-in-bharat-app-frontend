"use client";

import type { ChangeEvent } from "react";
import { ActionIcon, Box, Stack, Text, TextInput, Title } from "@mantine/core";
import { Search, X } from "@repo/design/lucide";
import classes from "./ExploreHeroHeader.module.css";

interface ExploreHeroHeaderProps {
  searchQuery: string;
  onSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
}

function CelestialAstrolabe() {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={classes.celestialSvg}
    >
      <circle
        cx="160"
        cy="120"
        r="104"
        stroke="rgba(249, 160, 63, 0.16)"
        strokeWidth="1"
      />
      <circle
        cx="160"
        cy="120"
        r="74"
        stroke="rgba(249, 160, 63, 0.12)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="160"
        cy="120"
        r="40"
        stroke="rgba(255, 255, 255, 0.12)"
        strokeWidth="1"
      />
      <path
        d="M160 10V230M50 120H270M82 42L238 198M238 42L82 198"
        stroke="rgba(249, 160, 63, 0.08)"
        strokeWidth="1"
      />
      <circle cx="160" cy="46" r="2.5" fill="rgba(249, 160, 63, 0.45)" />
      <circle cx="212" cy="172" r="2" fill="rgba(249, 160, 63, 0.35)" />
      <circle cx="98" cy="148" r="2" fill="rgba(255, 255, 255, 0.35)" />
    </svg>
  );
}

/**
 * Compact deep-garnet editorial hero for `/consultants` with subtle SVG
 * celestial geometry and search as the primary interaction.
 */
export function ExploreHeroHeader({
  searchQuery,
  onSearchChange,
  onClearSearch,
}: ExploreHeroHeaderProps) {
  const clearAction = searchQuery ? (
    <ActionIcon
      size="sm"
      variant="subtle"
      color="gray"
      radius="xl"
      onClick={onClearSearch}
      aria-label="Clear search"
    >
      <X className="w-3.5 h-3.5" />
    </ActionIcon>
  ) : null;

  return (
    <Box className={classes.heroBand}>
      <CelestialAstrolabe />

      <Box className={classes.heroInner}>
        <Stack gap={6}>
          <Title order={1} className={classes.headline}>
            Consult with Verified Astrologers
          </Title>
          <Text className={classes.subcopy}>
            Guidance in Vedic Astrology, Kundli, Tarot, and Vastu via private
            chat or voice call.
          </Text>
        </Stack>

        <Box className={classes.searchWrap}>
          <TextInput
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search by consultant name, specialization, or language..."
            radius="xl"
            size="md"
            leftSection={<Search className="w-4 h-4 text-[#58665F]" />}
            rightSection={clearAction}
          />
        </Box>
      </Box>
    </Box>
  );
}
