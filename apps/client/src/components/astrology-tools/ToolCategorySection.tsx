"use client";

import React from "react";
import Link from "next/link";
import { Container, SimpleGrid, Title, Text, Box } from "@mantine/core";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";
import { CategoryHeader } from "./CategoryHeader";

interface ToolCategorySectionProps {
  category: ToolCategoryConfig;
  showEyebrow?: boolean;
}

export function ToolCategorySection({ category, showEyebrow = false }: ToolCategorySectionProps) {
  return (
    <section className={styles.section}>
      <Container size={1320} className="relative z-10">
        <CategoryHeader category={category} showEyebrow={showEyebrow} />

        {/* Tool Grid */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing={{ base: "md", md: "lg" }}>
          {category.tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className={styles.toolCard}
            >
              <div className={styles.iconWrapper}>
                <ToolIcon icon={tool.icon} className="text-surface text-lg" />
              </div>
              <Box className="flex flex-col gap-1 flex-1">
                <Title order={3} className={styles.toolTitle}>
                  {tool.title}
                </Title>
                <Text className={styles.toolDescription} lineClamp={2}>
                  {tool.description}
                </Text>
              </Box>
              <ToolIcon
                icon="fa-solid fa-chevron-right"
                className={styles.chevronIcon}
              />
            </Link>
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}
