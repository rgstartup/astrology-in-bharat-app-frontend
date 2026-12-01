import { Stack, Text, Title } from "@mantine/core";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import styles from "./astrology-hub.module.css";

const ASTROLOGY_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology" },
];

/**
 * Server-rendered standard deep-garnet hero header for `/astrology`.
 */
export function AstrologyHeroSection() {
  return (
    <AstrologyHero breadcrumbs={ASTROLOGY_BREADCRUMBS}>
      <Stack gap={8} align="center">
        <Title
          order={1}
          fz={{ base: 28, sm: 36 }}
          fw={700}
          className={styles.heroTitle}
        >
          Astrology
        </Title>
        <Text size="md" className={styles.heroSubtitle}>
          Daily Vedic guidance, Kundali compatibility, calculators, and sacred
          remedies.
        </Text>
      </Stack>
    </AstrologyHero>
  );
}
