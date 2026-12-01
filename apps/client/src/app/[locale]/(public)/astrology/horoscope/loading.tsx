import { Box, Container, Group, Skeleton, Stack } from "@mantine/core";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import styles from "@/features/horoscope/components/horoscope.module.css";

const SIGN_SKELETON_COUNT = 12;
const ASPECT_SKELETON_COUNT = 4;

const HERO_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology", href: "/astrology" },
  { label: "Horoscope" },
];

/**
 * Route-level loading skeleton for `/astrology/horoscope` mirroring the
 * deep-garnet `AstrologyHero`, 12-sign medallion strip, and 8/4 workspace.
 */
export default function HoroscopeLoading() {
  return (
    <Box className={styles.pageRoot}>
      <AstrologyHero align="center" breadcrumbs={HERO_BREADCRUMBS}>
        <Stack gap={10} align="center">
          <Skeleton height={38} width={180} radius="md" opacity={0.22} />
          <Skeleton height={16} width={160} radius="md" opacity={0.18} />
          <Skeleton height={36} width={300} radius="xl" mt={4} opacity={0.25} />
        </Stack>
      </AstrologyHero>

      <section className={styles.selectorBand}>
        <Container px={{ base: "md", md: "xl" }}>
          <Box className={styles.signStrip}>
            {Array.from({ length: SIGN_SKELETON_COUNT }).map((_, index) => (
              <Skeleton
                key={index}
                height={68}
                radius="md"
                style={{ minWidth: 74 }}
              />
            ))}
          </Box>
        </Container>
      </section>

      <section className={styles.workspaceBand}>
        <Container px={{ base: "md", md: "xl" }}>
          <Box className={styles.workspaceGrid}>
            <Stack gap="lg">
              <Skeleton height={124} radius="lg" />

              <Box className={styles.insightBlock}>
                <Skeleton height={14} width={120} radius="md" mb="sm" />
                <Stack gap={8}>
                  <Skeleton height={18} width="95%" radius="md" />
                  <Skeleton height={18} width="82%" radius="md" />
                </Stack>
              </Box>

              <Box className={styles.aspectGrid}>
                {Array.from({ length: ASPECT_SKELETON_COUNT }).map(
                  (_, index) => (
                    <Skeleton key={index} height={138} radius="md" />
                  ),
                )}
              </Box>
            </Stack>

            <Stack gap="lg">
              <Skeleton height={210} radius="lg" />
              <Skeleton height={240} radius="lg" />
              <Group>
                <Skeleton height={140} width="100%" radius="lg" />
              </Group>
            </Stack>
          </Box>
        </Container>
      </section>
    </Box>
  );
}
