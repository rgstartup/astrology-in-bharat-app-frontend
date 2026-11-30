import { Box, Container, Group, Skeleton, Stack } from "@mantine/core";
import classes from "@/features/home/components/daily-panchang/daily-panchang.module.css";

/**
 * Loading skeleton for the `@panchang` homepage slot matching the 5/7 focal showcase.
 */
export default function PanchangLoading() {
  return (
    <section className={classes.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <Group justify="space-between" align="flex-end" mb="xl" wrap="wrap" gap="md">
          <Stack gap="xs">
            <Skeleton height={32} width={220} radius="sm" />
            <Skeleton height={16} width={280} radius="sm" />
          </Stack>
          <Skeleton height={36} width={140} radius="md" />
        </Group>

        <Box className={classes.board}>
          <Box className={classes.focalStage}>
            <Group gap="xs">
              <Skeleton height={24} width={76} radius="xl" />
              <Skeleton height={24} width={112} radius="xl" />
            </Group>
            <Stack gap="xs">
              <Skeleton height={12} width={110} radius="sm" />
              <Skeleton height={36} width="72%" radius="sm" />
              <Skeleton height={14} width="65%" radius="sm" />
            </Stack>
            <Box className={classes.solarGrid}>
              <Skeleton height={58} radius="md" />
              <Skeleton height={58} radius="md" />
            </Box>
          </Box>

          <Box className={classes.timingStage}>
            <Stack gap="sm">
              <Skeleton height={14} width={190} radius="sm" />
              <Skeleton height={46} width="100%" radius="md" />
              <Skeleton height={46} width="100%" radius="md" />
              <Skeleton height={46} width="100%" radius="md" />
            </Stack>
            <Skeleton height={86} width="100%" radius="md" />
          </Box>
        </Box>
      </Container>
    </section>
  );
}
