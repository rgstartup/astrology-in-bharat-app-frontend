"use client";

import React from "react";
import Link from "next/link";
import { Container, Box, Title, Text } from "@mantine/core";
import { ToolIcon } from "./ToolIcons";
import type { AstrologyTool, ToolCategoryConfig } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";
import { CategoryHeader } from "./CategoryHeader";

export function ToolBentoSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
  const tools = category.tools as [AstrologyTool, AstrologyTool, AstrologyTool, ...AstrologyTool[]];
  const [featured, wide1, wide2, ...regular] = tools;

  return (
    <section className={styles.section}>
      <Container size={1320} className="relative z-10">
        <CategoryHeader category={category} showEyebrow={showEyebrow} />

        {/* Bento grid — asymmetric tile sizes */}
        <div className={styles.bentoGrid}>
          {/* Featured large tile */}
          <Link
            key={featured.id}
            href={featured.route}
            className={`${styles.toolCard} ${styles.bentoFeatured}`}
          >
            <div className={styles.iconWrapper} style={{ width: "3rem", height: "3rem" }}>
              <ToolIcon icon={featured.icon} className="text-surface text-xl" />
            </div>
            <Title order={3} className={styles.toolTitle} style={{ fontSize: "1.25rem" }}>
              {featured.title}
            </Title>
            <Text className={styles.toolDescription} lineClamp={3}>
              {featured.description}
            </Text>
          </Link>

          {/* Wide tile 1 */}
          <Link
            key={wide1.id}
            href={wide1.route}
            className={`${styles.toolCard} ${styles.bentoWide}`}
          >
            <div className={styles.iconWrapper}>
              <ToolIcon icon={wide1.icon} className="text-surface text-lg" />
            </div>
            <Title order={3} className={styles.toolTitle}>
              {wide1.title}
            </Title>
            <Text className={styles.toolDescription} lineClamp={2}>
              {wide1.description}
            </Text>
          </Link>

          {/* Wide tile 2 */}
          <Link
            key={wide2.id}
            href={wide2.route}
            className={`${styles.toolCard} ${styles.bentoWide}`}
          >
            <div className={styles.iconWrapper}>
              <ToolIcon icon={wide2.icon} className="text-surface text-lg" />
            </div>
            <Title order={3} className={styles.toolTitle}>
              {wide2.title}
            </Title>
            <Text className={styles.toolDescription} lineClamp={2}>
              {wide2.description}
            </Text>
          </Link>

          {/* Regular tiles */}
          {regular.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className={styles.toolCard}
            >
              <div className={styles.iconWrapper}>
                <ToolIcon icon={tool.icon} className="text-surface text-lg" />
              </div>
              <Title order={3} className={styles.toolTitle}>
                {tool.title}
              </Title>
              <Text className={styles.toolDescription} lineClamp={2}>
                {tool.description}
              </Text>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
