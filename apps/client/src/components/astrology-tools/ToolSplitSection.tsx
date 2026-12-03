"use client";

import React from "react";
import Link from "next/link";
import { Container, Grid, Stack, Title, Text, Box } from "@mantine/core";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";
import { CategoryHeader } from "./CategoryHeader";

const ZodiacVisual = () => (
  <svg
    className="w-full h-auto max-w-[400px] mx-auto"
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="100" cy="100" r="90" stroke="#E8E0D6" strokeWidth="2" />
    <circle
      cx="100"
      cy="100"
      r="70"
      stroke="#E8E0D6"
      strokeWidth="1"
      strokeDasharray="4 4"
    />
    <circle cx="100" cy="100" r="50" stroke="#E8E0D6" strokeWidth="1" />
    <path
      d="M100 10 L100 30 M190 100 L170 100 M100 190 L100 170 M10 100 L30 100"
      stroke="#E8E0D6"
      strokeWidth="2"
    />
    <path
      d="M100 10 L141 141 M190 100 L141 141 M100 190 L141 141 M10 100 L141 141"
      stroke="#E8E0D6"
      strokeWidth="1"
      opacity="0.5"
    />
    {[
      [100, 12],
      [145, 35],
      [164, 80],
      [164, 120],
      [145, 165],
      [100, 188],
      [55, 165],
      [36, 120],
      [36, 80],
      [55, 35],
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="6"
        fill="#C2410C"
        className="opacity-90"
      />
    ))}
  </svg>
);

export function ToolSplitSection({
  category,
  showEyebrow = false,
}: {
  category: ToolCategoryConfig;
  showEyebrow?: boolean;
}) {
  return (
    <section className={styles.section}>
      <Container size={1320} className="relative z-10">
        <Grid gap={{ base: "lg", lg: "xl" }} align="flex-start">
          {/* Left: heading + vertical tool list */}
          <Grid.Col span={{ base: 12, lg: 6 }}>
            <Stack gap="lg">
              <CategoryHeader category={category} showEyebrow={showEyebrow} />
              <Stack gap="xs">
                {category.tools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.route}
                    className={styles.listItem}
                  >
                    <Box className="flex items-center gap-4 flex-1">
                      <div
                        className={styles.iconWrapper}
                        style={{ marginBottom: 0 }}
                      >
                        <ToolIcon
                          icon={tool.icon}
                          className="text-surface text-lg"
                        />
                      </div>
                      <Box>
                        <Title
                          order={3}
                          className={styles.toolTitle}
                          style={{ marginBottom: "0.25rem" }}
                        >
                          {tool.title}
                        </Title>
                        <Text className={styles.toolDescription}>
                          {tool.description}
                        </Text>
                      </Box>
                    </Box>
                    <span className={styles.listArrow}>→</span>
                  </Link>
                ))}
              </Stack>
            </Stack>
          </Grid.Col>

          {/* Right: visual */}
          <Grid.Col span={{ base: 12, lg: 6 }} className="hidden lg:block">
            <Box className="flex items-center justify-center min-h-[400px]">
              <ZodiacVisual />
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </section>
  );
}
