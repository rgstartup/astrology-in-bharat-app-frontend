import type { ReactNode } from "react";
import { Box, Breadcrumbs, Container, Text } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { Link } from "@/i18n/navigation";
import styles from "./AstrologyHero.module.css";

export interface HeroBreadcrumbItem {
  label: string;
  href?: string;
}

export interface AstrologyHeroProps {
  breadcrumbs?: HeroBreadcrumbItem[];
  align?: "center" | "left";
  children: ReactNode;
}

function CelestialAstrolabe() {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={styles.celestialRight}
    >
      <circle
        cx="160"
        cy="120"
        r="104"
        stroke="rgba(249, 160, 63, 0.16)"
        strokeWidth="1"
      />
      <circle
        cx="160"
        cy="120"
        r="74"
        stroke="rgba(249, 160, 63, 0.12)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="160"
        cy="120"
        r="40"
        stroke="rgba(255, 255, 255, 0.12)"
        strokeWidth="1"
      />
      <path
        d="M160 10V230M50 120H270M82 42L238 198M238 42L82 198"
        stroke="rgba(249, 160, 63, 0.08)"
        strokeWidth="1"
      />
      <circle cx="160" cy="46" r="2.5" fill="rgba(249, 160, 63, 0.45)" />
      <circle cx="212" cy="172" r="2" fill="rgba(249, 160, 63, 0.35)" />
      <circle cx="98" cy="148" r="2" fill="rgba(255, 255, 255, 0.35)" />
    </svg>
  );
}

function renderBreadcrumbItem(item: HeroBreadcrumbItem) {
  if (item.href) {
    return (
      <Link key={item.label} href={item.href} className={styles.heroBreadcrumbLink}>
        {item.label}
      </Link>
    );
  }

  return (
    <Text key={item.label} component="span" className={styles.heroBreadcrumbCurrent}>
      {item.label}
    </Text>
  );
}

/**
 * Shared deep-garnet hero banner with top-left breadcrumb navigation and flexible children slot.
 * Server-component safe; works in both Server and Client boundaries.
 */
export function AstrologyHero({
  breadcrumbs,
  align = "center",
  children,
}: AstrologyHeroProps) {
  return (
    <Box component="header" className={styles.heroBand}>
      <CelestialAstrolabe />

      <Container
        size={1360}
        px={{ base: "md", md: "xl" }}
        className={styles.heroInner}
      >
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className={styles.heroBreadcrumb}>
            <Breadcrumbs
              separator={
                <span className={styles.heroBreadcrumbSep} aria-hidden="true">
                  /
                </span>
              }
            >
              {breadcrumbs.map(renderBreadcrumbItem)}
            </Breadcrumbs>
          </nav>
        )}

        <Box
          className={cx(
            styles.heroContent,
            align === "left" && styles.heroContentLeft,
          )}
        >
          {children}
        </Box>
      </Container>
    </Box>
  );
}
