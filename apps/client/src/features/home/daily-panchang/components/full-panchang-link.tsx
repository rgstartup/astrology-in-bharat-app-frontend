"use client";

import { Button } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";

/**
 * Client link button to the full Hindu calendar / extended Panchang page.
 */
export function FullPanchangLink() {
  return (
    <Button
      component={Link}
      href={PATHS.HINDU_CALENDAR}
      variant="outline"
      color="aibMaroon"
      size="sm"
      radius="md"
      rightSection={<ArrowRight size={15} />}
    >
      Full Panchang
    </Button>
  );
}
