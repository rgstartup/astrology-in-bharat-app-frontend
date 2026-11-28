"use client";

import { ActionIcon, Button } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "@repo/design/lucide";
import type { Specialization } from "@repo/lib";
import styles from "../expert-list.module.css";
import { useSpecializationScroll } from "../hooks/use-specialization-scroll";

interface ExpertSpecializationPillsProps {
  specializations: Specialization[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
  allLabel: string;
}

/**
 * Horizontal scrollable specialization chips built with Mantine Button & ActionIcon.
 */
export function ExpertSpecializationPills({
  specializations,
  selectedSlug,
  onSelect,
  allLabel,
}: ExpertSpecializationPillsProps) {
  const { scrollRef, goLeft, goRight } = useSpecializationScroll(selectedSlug);
  const allClassName =
    selectedSlug === "" ? styles.pillButtonActive : styles.pillButton;

  return (
    <div className={styles.pillsBar}>
      <ActionIcon
        variant="subtle"
        radius="xl"
        size="sm"
        onClick={goLeft}
        className={styles.pillArrow}
        aria-label="Scroll specializations left"
      >
        <ChevronLeft className="w-4 h-4" />
      </ActionIcon>

      <div ref={scrollRef} className={styles.pillsScroll}>
        <Button
          size="xs"
          radius="xl"
          variant="unstyled"
          onClick={() => onSelect("")}
          className={allClassName}
        >
          {allLabel}
        </Button>

        {specializations.map((spec) => {
          const slug = spec.slug ?? String(spec.id);
          const pillClassName =
            selectedSlug === slug ? styles.pillButtonActive : styles.pillButton;

          return (
            <Button
              key={spec.id}
              size="xs"
              radius="xl"
              variant="unstyled"
              onClick={() => onSelect(slug)}
              className={pillClassName}
            >
              {spec.title}
            </Button>
          );
        })}
      </div>

      <ActionIcon
        variant="subtle"
        radius="xl"
        size="sm"
        onClick={goRight}
        className={styles.pillArrow}
        aria-label="Scroll specializations right"
      >
        <ChevronRight className="w-4 h-4" />
      </ActionIcon>
    </div>
  );
}
