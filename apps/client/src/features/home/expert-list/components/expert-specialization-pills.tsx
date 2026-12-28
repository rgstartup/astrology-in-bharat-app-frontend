"use client";

import { ActionIcon, Button } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "@repo/design/lucide";
import type { Specialization } from "@repo/lib";
import styles from "../expert-list.module.css";
import { useSpecializationScroll } from "../hooks/use-specialization-scroll";

interface ExpertSpecializationPillsProps {
  specializations: Specialization[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  onClear: () => void;
  allLabel: string;
}

/**
 * Horizontal scrollable multi-select specialization chips built with Mantine Button & ActionIcon.
 */
export function ExpertSpecializationPills({
  specializations,
  selectedIds,
  onToggle,
  onClear,
  allLabel,
}: ExpertSpecializationPillsProps) {
  const { scrollRef, goLeft, goRight } = useSpecializationScroll(selectedIds);
  const isAllActive = selectedIds.length === 0;
  const allClassName = isAllActive
    ? styles.pillButtonActive
    : styles.pillButton;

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
          data-active={isAllActive ? "true" : undefined}
          onClick={onClear}
          className={allClassName}
        >
          {allLabel}
        </Button>

        {specializations.map((spec) => {
          const specId = String(spec.id);
          const isActive = selectedIds.includes(specId);
          const pillClassName = isActive
            ? styles.pillButtonActive
            : styles.pillButton;

          return (
            <Button
              key={spec.id}
              size="xs"
              radius="xl"
              variant="unstyled"
              data-active={isActive ? "true" : undefined}
              onClick={() => onToggle(specId)}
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
