"use client";

import React from "react";
import Link from "next/link";
import { Box, Title, Text } from "@mantine/core";
import { ToolIcon } from "./ToolIcons";
import type { AstrologyTool } from "./constants/astrology-tools";
import styles from "./astrology-tools.module.css";

interface ToolCardProps {
  tool: AstrologyTool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link href={tool.route} className={styles.toolCard}>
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
  );
}
