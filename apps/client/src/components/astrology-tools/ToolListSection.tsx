"use client";

import React from "react";
import Link from "next/link";
import { Container, Stack, Title, Text, Box } from "@mantine/core";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";
import { CategoryHeader } from "./CategoryHeader";

export function ToolListSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
  return (
    <section className={styles.section}>
      <Container size={1320} className="relative z-10">
        <CategoryHeader category={category} showEyebrow={showEyebrow} />

        {/* Full-width vertical list */}
        <Stack gap="xs">
          {category.tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className={styles.listItem}
            >
              <Box className="flex items-center gap-4 flex-1">
                <div className={styles.iconWrapper} style={{ marginBottom: 0 }}>
                  <ToolIcon icon={tool.icon} className="text-surface text-lg" />
                </div>
                <Box>
                  <Title order={3} className={styles.toolTitle} style={{ marginBottom: "0.25rem" }}>
                    {tool.title}
                  </Title>
                  <Text className={styles.toolDescription}>
                    {tool.description}
                  </Text>
                </Box>
              </Box>
              <span className={styles.listArrow}>
                →
              </span>
            </Link>
          ))}
        </Stack>
      </Container>
    </section>
  );
}
