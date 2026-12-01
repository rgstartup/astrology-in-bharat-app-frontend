"use client";

import { ActionIcon, Box, Button, Paper, TextInput } from "@mantine/core";
import { Search, X } from "@repo/design/lucide";
import {
  astrologyTools,
  toolCategories,
  type ToolCategory,
} from "@/components/astrology-tools/constants/astrology-tools";
import styles from "./astrology-hub.module.css";

export type CategoryFilter = "all" | ToolCategory;

interface AstrologyToolbarProps {
  activeCategory: CategoryFilter;
  searchQuery: string;
  onSelectCategory: (category: CategoryFilter) => void;
  onSearchChange: (value: string) => void;
}

export function AstrologyToolbar({
  activeCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
}: AstrologyToolbarProps) {
  const clearButton = searchQuery ? (
    <ActionIcon
      variant="subtle"
      color="gray"
      radius="xl"
      size="sm"
      onClick={() => onSearchChange("")}
      aria-label="Clear search"
    >
      <X size={14} />
    </ActionIcon>
  ) : null;

  return (
    <Paper withBorder radius="lg" p="md" className={styles.toolbarCard}>
      <Box className={styles.filterRow}>
        <Box
          className={styles.filterTabs}
          role="tablist"
          aria-label="Astrology categories"
        >
          <Button
            type="button"
            size="sm"
            mih={40}
            radius="xl"
            variant={activeCategory === "all" ? "filled" : "default"}
            color={activeCategory === "all" ? "var(--app-primary)" : undefined}
            onClick={() => onSelectCategory("all")}
          >
            All ({astrologyTools.length})
          </Button>
          {toolCategories.map((cat) => (
            <Button
              key={cat.id}
              type="button"
              size="sm"
              mih={40}
              radius="xl"
              variant={activeCategory === cat.id ? "filled" : "default"}
              color={
                activeCategory === cat.id ? "var(--app-primary)" : undefined
              }
              onClick={() => onSelectCategory(cat.id)}
            >
              {cat.label}
            </Button>
          ))}
        </Box>

        <TextInput
          value={searchQuery}
          onChange={(e) => onSearchChange(e.currentTarget.value)}
          placeholder="Search horoscopes, calculators, remedies..."
          radius="xl"
          styles={{ input: { minHeight: 44 } }}
          w={{ base: "100%", md: 320 }}
          leftSection={<Search size={16} aria-hidden="true" />}
          rightSection={clearButton}
          aria-label="Search astrology tools"
        />
      </Box>
    </Paper>
  );
}
