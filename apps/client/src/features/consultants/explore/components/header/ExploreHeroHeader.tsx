"use client";

import type { ChangeEvent } from "react";
import { ActionIcon, Box, Stack, Text, TextInput, Title } from "@mantine/core";
import { Search, X } from "@repo/design/lucide";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import classes from "./ExploreHeroHeader.module.css";

interface ExploreHeroHeaderProps {
  searchQuery: string;
  onSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
}

const CONSULTANTS_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Consultants" },
];

/**
 * Deep-aibMaroon editorial hero for `/consultants` powered by shared `AstrologyHero`.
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
    <AstrologyHero align="left" breadcrumbs={CONSULTANTS_BREADCRUMBS}>
      <Stack gap={6}>
        <Title order={1} className={classes.headline}>
          Consult with Verified Astrologers
        </Title>
        <Text className={classes.subcopy}>
          Guidance in Vedic Astrology, Kundli, Tarot, and Vastu via private chat
          or voice call.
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
    </AstrologyHero>
  );
}
