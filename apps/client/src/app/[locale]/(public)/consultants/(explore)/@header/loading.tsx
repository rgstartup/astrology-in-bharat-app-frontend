import { Box, Group, Skeleton, Stack } from "@mantine/core";
import heroClasses from "@/features/consultants/explore/components/header/ExploreHeroHeader.module.css";
import toolbarClasses from "@/features/consultants/explore/components/header/ExploreHeader.module.css";

/**
 * Loading skeleton for the `@header` parallel route slot on `/consultants`.
 */
export default function HeaderLoading() {
  return (
    <Box>
      <Box className={heroClasses.heroBand}>
        <Box className={heroClasses.heroInner}>
          <Stack gap="xs">
            <Skeleton height={34} width="48%" radius="sm" />
            <Skeleton height={16} width="38%" radius="sm" />
          </Stack>
          <Box mt="lg" className={heroClasses.searchWrap}>
            <Skeleton height={44} width="100%" radius="xl" />
          </Box>
        </Box>
      </Box>

      <Box className={toolbarClasses.toolbarWrapper}>
        <Box className={toolbarClasses.toolbarInner}>
          <Stack gap="sm">
            <Group justify="space-between" gap="md">
              <Skeleton height={16} width={110} radius="sm" />
              <Group gap="xs">
                <Skeleton height={30} width={120} radius="xl" />
                <Skeleton height={30} width={96} radius="xl" />
                <Skeleton height={30} width={160} radius="xl" />
              </Group>
            </Group>
            <Group gap="xs">
              <Skeleton height={28} width={96} radius="xl" />
              <Skeleton height={28} width={108} radius="xl" />
              <Skeleton height={28} width={88} radius="xl" />
              <Skeleton height={28} width={114} radius="xl" />
            </Group>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
