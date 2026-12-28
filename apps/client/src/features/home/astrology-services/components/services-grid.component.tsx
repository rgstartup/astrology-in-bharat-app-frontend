"use client";

import { useState } from "react";
import { Button } from "@mantine/core";
import { ChevronDown, ChevronUp } from "@repo/design/lucide";
import { INITIAL_VISIBLE_SERVICES } from "../data/services";
import {
  ServiceCard,
  type ResolvedAstrologyService,
} from "./service-card.component";
import styles from "../astrology-services.module.css";

interface ServicesGridProps {
  services: ResolvedAstrologyService[];
  showAllLabel: string;
  showLessLabel: string;
}

/**
 * Client grid displaying 8 astrology services by default with an accessible
 * toggle to expand or collapse all 16 services.
 */
export function ServicesGrid({
  services,
  showAllLabel,
  showLessLabel,
}: ServicesGridProps) {
  const [expanded, setExpanded] = useState(false);

  const visibleServices = expanded
    ? services
    : services.slice(0, INITIAL_VISIBLE_SERVICES);
  const canToggle = services.length > INITIAL_VISIBLE_SERVICES;

  const buttonLabel = expanded ? showLessLabel : showAllLabel;
  const ToggleIcon = expanded ? ChevronUp : ChevronDown;

  return (
    <>
      <div id="astrology-services-grid" className={styles.grid}>
        {visibleServices.map((service) => (
          <ServiceCard key={service.key} service={service} />
        ))}
      </div>

      {canToggle && (
        <div className={styles.toggleRow}>
          <Button
            variant="outline"
            color="aibOrange"
            size="md"
            radius="xl"
            aria-expanded={expanded}
            aria-controls="astrology-services-grid"
            rightSection={<ToggleIcon size={16} strokeWidth={2} />}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {buttonLabel}
          </Button>
        </div>
      )}
    </>
  );
}
