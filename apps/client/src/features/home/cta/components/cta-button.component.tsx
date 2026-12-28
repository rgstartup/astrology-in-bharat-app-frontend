"use client";

import { Button } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";

interface CtaButtonProps {
  label: string;
}

/**
 * Primary orange pill CTA inside the footer-attached home banner.
 */
export function CtaButton({ label }: CtaButtonProps) {
  return (
    <Button
      component={Link}
      href={PATHS.CONSULTANTS.ROOT}
      variant="filled"
      color="aibOrange"
      size="lg"
      radius="xl"
      rightSection={<ArrowRight size={18} strokeWidth={2} />}
    >
      {label}
    </Button>
  );
}
