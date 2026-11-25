"use client";

import React from "react";
import Link from "next/link";
import { Container, Title, Text, Group } from "@mantine/core";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";
import { CategoryHeader } from "./CategoryHeader";

export function ToolRowSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
  return (
    <section className={styles.section}>
      <Container size={1320} className="relative z-10">
        <CategoryHeader category={category} showEyebrow={showEyebrow} />

        {/* Horizontal row of mini-cards */}
        <Group align="stretch" gap="md">
          {category.tools.map((tool) => (
            <Link key={tool.id} href={tool.route} className={styles.rowCard}>
              <div className={styles.rowIconWrapper}>
                <ToolIcon icon={tool.icon} className="text-surface text-sm" />
              </div>
              <Title order={3} className={styles.toolTitle}>
                {tool.title}
              </Title>
              <Text className={styles.toolDescription} lineClamp={2} size="sm">
                {tool.description}
              </Text>
            </Link>
          ))}
        </Group>
      </Container>
    </section>
  );
}
