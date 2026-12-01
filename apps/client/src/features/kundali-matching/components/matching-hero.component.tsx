import { Stack, Text, Title } from "@mantine/core";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import styles from "./kundali-matching.module.css";

const KUNDALI_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology", href: "/astrology" },
  { label: "Kundali" },
];

/**
 * Server-rendered deep-garnet hero header for `/astrology/kundali`.
 */
export function MatchingHero() {
  return (
    <AstrologyHero breadcrumbs={KUNDALI_BREADCRUMBS}>
      <Stack gap={8}>
        <Title
          order={1}
          fz={{ base: 28, sm: 36 }}
          fw={700}
          className={styles.heroTitle}
        >
          Kundali
        </Title>
        <Text size="md" className={styles.heroSubtitle}>
          Guna Milan, Ashtakoot analysis, and Mangal Dosha check from both birth
          charts.
        </Text>
      </Stack>
    </AstrologyHero>
  );
}
