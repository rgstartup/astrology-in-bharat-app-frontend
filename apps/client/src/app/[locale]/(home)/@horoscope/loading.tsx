import { Container, Group, SimpleGrid, Skeleton, Stack } from "@mantine/core";
import styles from "@/features/home/components/daily-horoscope/daily-horoscope.module.css";

/**
 * Loading skeleton for the `@horoscope` parallel route slot.
 */
export default function HoroscopeLoading() {
  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <Group justify="space-between" align="flex-end" mb="xl" wrap="wrap" gap="md">
          <Stack gap="xs">
            <Skeleton height={28} width={220} radius="sm" />
            <Skeleton height={14} width={260} radius="sm" />
          </Stack>
          <Skeleton height={36} width={140} radius="xl" />
        </Group>

        <div className={styles.showcaseGrid}>
          <div className={styles.focalStage}>
            <Stack gap="lg">
              <Group gap="xs">
                <Skeleton height={22} width={64} radius="xl" />
                <Skeleton height={22} width={92} radius="xl" />
              </Group>
              <Skeleton circle height={88} />
              <Stack gap={8}>
                <Skeleton height={32} width={140} radius="sm" />
                <Skeleton height={14} width={120} radius="sm" />
              </Stack>
            </Stack>
            <Skeleton height={36} width="100%" radius="sm" mt="xl" />
          </div>

          <div className={styles.forecastStage}>
            <Stack gap="lg">
              <Stack gap={8}>
                <Skeleton height={12} width={120} radius="sm" />
                <Skeleton height={16} width="95%" radius="sm" />
                <Skeleton height={16} width="82%" radius="sm" />
              </Stack>
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
                <Skeleton height={96} radius="md" />
                <Skeleton height={96} radius="md" />
                <Skeleton height={96} radius="md" />
                <Skeleton height={96} radius="md" />
              </SimpleGrid>
            </Stack>
            <Group justify="flex-end" mt="xl">
              <Skeleton height={42} width={220} radius="xl" />
            </Group>
          </div>
        </div>
      </Container>
    </section>
  );
}
