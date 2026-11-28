"use client";

import { useRef } from "react";
import { ActionIcon, Card, Group, Skeleton } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "@repo/design/lucide";
import type { ExpertListingItem } from "@repo/lib/contracts/index";
import { ExploreExpertCard } from "@/features/explore-experts/components/ExploreExpertCard";
import { useExpertListStore } from "@/store/expertListStore";
import styles from "../expert-list.module.css";

function ExpertCardSkeleton() {
  return (
    <Card p="md" radius="lg" className={styles.skeletonCard}>
      <div>
        <Skeleton height={76} radius="md" mb="md" />
        <Skeleton height={64} width={64} radius="md" mt={-40} ml="md" />
        <Skeleton height={20} width="75%" radius="sm" mt="md" />
        <Skeleton height={12} width="100%" radius="sm" mt="xs" />
        <Skeleton height={12} width="66%" radius="sm" mt={6} />
        <Group gap="xs" mt="md">
          <Skeleton height={24} width={64} radius="xl" />
          <Skeleton height={24} width={64} radius="xl" />
        </Group>
      </div>
      <Group gap="xs" pt="md">
        <Skeleton height={40} flex={1} radius="md" />
        <Skeleton height={40} flex={1} radius="md" />
      </Group>
    </Card>
  );
}

/**
 * Horizontal CSS Scroll-Snap slider with Mantine ActionIcon navigation
 * rendering the shared ExploreExpertCard.
 */
const ExpertSlider = () => {
  const { experts, loading } = useExpertListStore();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.8);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const showSkeleton = loading || experts.length === 0;

  return (
    <div className={styles.sliderShell}>
      <ActionIcon
        size="lg"
        radius="xl"
        variant="default"
        onClick={() => scrollTrack(-1)}
        className={styles.navPrev}
        aria-label="Previous experts"
      >
        <ChevronLeft className="w-5 h-5" />
      </ActionIcon>

      <div ref={trackRef} className={styles.sliderTrack}>
        {showSkeleton
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={`skeleton-${i}`} className={styles.sliderSlide}>
                <ExpertCardSkeleton />
              </div>
            ))
          : experts.map((item) => (
              <div key={item.id} className={styles.sliderSlide}>
                <ExploreExpertCard expert={item as unknown as ExpertListingItem} />
              </div>
            ))}
      </div>

      <ActionIcon
        size="lg"
        radius="xl"
        variant="default"
        onClick={() => scrollTrack(1)}
        className={styles.navNext}
        aria-label="Next experts"
      >
        <ChevronRight className="w-5 h-5" />
      </ActionIcon>
    </div>
  );
};

export default ExpertSlider;
