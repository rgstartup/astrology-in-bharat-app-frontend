import { Card, Container, Group, SimpleGrid, Skeleton } from "@mantine/core";
import styles from "@/features/home/expert-list/expert-list.module.css";

/**
 * Loading skeleton for the `@experts` parallel route slot, tinted to harmonize
 * with the deep garnet Featured Experts section background.
 */
export default function ExpertsLoading() {
  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <div className={styles.headerRoot}>
          <Skeleton height={32} width={220} radius="sm" mb="md" />
          <Group gap="xs">
            <Skeleton height={30} width={72} radius="xl" />
            <Skeleton height={30} width={110} radius="xl" />
            <Skeleton height={30} width={96} radius="xl" />
          </Group>
        </div>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="md">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} p="md" radius="lg" className={styles.skeletonCard}>
              <div>
                <Skeleton height={76} radius="md" mb="md" />
                <Skeleton height={64} width={64} radius="md" mt={-40} ml="md" />
                <Skeleton height={20} width="75%" radius="sm" mt="md" />
                <Skeleton height={12} width="100%" radius="sm" mt="xs" />
                <Skeleton height={12} width="66%" radius="sm" mt={6} />
              </div>
              <Group gap="xs" pt="md">
                <Skeleton height={40} flex={1} radius="md" />
                <Skeleton height={40} flex={1} radius="md" />
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}
