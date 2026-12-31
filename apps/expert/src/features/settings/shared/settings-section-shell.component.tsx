import Link from "next/link";
import type { ReactNode } from "react";
import { Box } from "@mantine/core";
import { ArrowLeft } from "@repo/design/lucide";
import classes from "./settings-section.module.css";

export interface SettingsSectionShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

/**
 * Shared Server Component frame for dedicated `/dashboard/settings/*` pages.
 */
export function SettingsSectionShell({
  title,
  description,
  children,
}: SettingsSectionShellProps) {
  return (
    <Box className={classes.page}>
      <Link href="/dashboard/settings" className={classes.backLink}>
        <ArrowLeft size={15} strokeWidth={1.9} aria-hidden />
        <span>Back to Settings Overview</span>
      </Link>

      <Box className={classes.header}>
        <h1 className={classes.title}>{title}</h1>
        <p className={classes.description}>{description}</p>
      </Box>

      {children}
    </Box>
  );
}
