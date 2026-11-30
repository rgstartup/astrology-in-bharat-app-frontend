"use client";

import { Button } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";

interface WhyChooseUsCtaProps {
  label: string;
}

/**
 * Client CTA button linking from WhyChooseUs to the consultants directory.
 */
export function WhyChooseUsCta({ label }: WhyChooseUsCtaProps) {
  return (
    <Button
      component={Link}
      href={PATHS.CONSULTANTS.ROOT}
      variant="filled"
      color="carrot"
      c="jet.7"
      size="md"
      radius="md"
      rightSection={<ArrowRight size={16} />}
    >
      {label}
    </Button>
  );
}
