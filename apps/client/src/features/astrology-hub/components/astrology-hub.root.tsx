"use client";

import { useState } from "react";
import { Box, Container, Stack } from "@mantine/core";
import {
  astrologyTools,
  toolCategories,
  type AstrologyTool,
} from "@/components/astrology-tools/constants/astrology-tools";
import { PATHS } from "@/lib/paths";
import { AstrologyCategoryList } from "./astrology-category-list.component";
import { AstrologyConsultCta } from "./astrology-consult-cta.component";
import { AstrologyFeatured } from "./astrology-featured.component";
import {
  AstrologyToolbar,
  type CategoryFilter,
} from "./astrology-toolbar.component";
import styles from "./astrology-hub.module.css";

const SHUBH_MUHURAT_TOOL: AstrologyTool = {
  id: "shubh-muhurat",
  title: "Shubh Muhurat",
  description: "Daily auspicious timings, Abhijit Muhurat, and Rahu Kaal",
  route: PATHS.ASTROLOGY.MUHURAT,
  icon: "fa-solid fa-clock",
  category: "daily-guidance",
};

const FEATURED_TOOL_IDS = new Set(["horoscope", "kundali-matching"]);

/**
 * Interactive orchestrator for the `/astrology` directory workspace.
 */
export function AstrologyHubRoot() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = activeCategory === "all" && normalizedQuery.length === 0;

  const featuredTools: AstrologyTool[] = [
    ...astrologyTools.filter((tool) => FEATURED_TOOL_IDS.has(tool.id)),
    SHUBH_MUHURAT_TOOL,
  ];

  const visibleCategories = toolCategories
    .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      tools: cat.tools.filter((tool) => {
        if (!normalizedQuery) return true;
        return (
          tool.title.toLowerCase().includes(normalizedQuery) ||
          tool.description.toLowerCase().includes(normalizedQuery)
        );
      }),
    }))
    .filter((cat) => cat.tools.length > 0);

  return (
    <Box component="main" className={styles.workspaceBand}>
      <Container size={1360} px={{ base: "md", md: "xl" }}>
        <Stack gap="xl">
          <AstrologyToolbar
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onSelectCategory={setActiveCategory}
            onSearchChange={setSearchQuery}
          />

          {isDefaultView && <AstrologyFeatured tools={featuredTools} />}

          <AstrologyCategoryList
            categories={visibleCategories}
            searchQuery={searchQuery}
            onReset={() => {
              setSearchQuery("");
              setActiveCategory("all");
            }}
          />

          <AstrologyConsultCta />
        </Stack>
      </Container>
    </Box>
  );
}
