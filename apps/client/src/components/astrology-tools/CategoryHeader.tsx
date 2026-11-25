"use client";

import React from "react";
import { Box, Badge } from "@mantine/core";
import type { ToolCategoryConfig } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";

export function CategoryHeader({
  category,
  showEyebrow,
}: {
  category: ToolCategoryConfig;
  showEyebrow: boolean;
}) {
  if (showEyebrow) {
    return (
      <Box className={styles.header}>
        <Badge
          variant="light"
          color="orange"
          radius="xl"
          size="md"
          className={styles.eyebrow}
        >
          {category.label}
        </Badge>
        <h2 className="section-heading-premium">
          <span className="font-display text-ink">{category.headline}</span>
        </h2>
      </Box>
    );
  }

  return (
    <Box className={styles.header}>
      <h2 className="section-heading-premium">
        <span className="font-display text-ink">{category.headline}</span>
      </h2>
    </Box>
  );
}
