"use client";

import { Button } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";

interface BrowseByCategoryCtaProps {
  label: string;
}

/**
 * Client CTA button linking from Browse by Topic to the consultants directory.
 */
export function BrowseByCategoryCta({ label }: BrowseByCategoryCtaProps) {
  return (
    <Button
      component={Link}
      href={PATHS.CONSULTANTS.ROOT}
      variant="filled"
      color="aibOrange"
      size="md"
      radius="xl"
      rightSection={<ArrowRight size={16} strokeWidth={2} />}
    >
      {label}
    </Button>
  );
}
