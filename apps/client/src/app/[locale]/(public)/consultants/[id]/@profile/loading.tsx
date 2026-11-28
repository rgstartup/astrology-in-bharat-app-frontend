"use client";

import {
  Box,
  Card,
  Container,
  Group,
  Skeleton,
  Stack,
} from "@mantine/core";
import classes from "../ConsultantProfilePage.module.css";

/**
 * Loading skeleton for the `@profile` parallel route slot matching the full-bleed garnet hero + 8/4 body.
 */
export default function ProfileLoading() {
  return (
    <Box>
      <Box className={classes.heroBand}>
        <Container size={1320} px={{ base: "md", md: "xl" }}>
          <Group align="flex-start" gap="lg" wrap="nowrap">
            <Skeleton height={120} width={120} radius="md" style={{ flexShrink: 0 }} />
            <Stack gap="xs" style={{ flex: 1 }}>
              <Skeleton height={34} width="46%" radius="sm" />
              <Skeleton height={16} width="28%" radius="sm" />
              <Group gap="sm" mt={4}>
                <Skeleton height={24} width={110} radius="xl" />
                <Skeleton height={18} width={92} radius="sm" />
              </Group>
            </Stack>
          </Group>
        </Container>
      </Box>

      <Container
        size={1320}
        px={{ base: "md", md: "xl" }}
        className={classes.contentContainer}
      >
        <Box className={classes.profileGrid}>
          <Card p="lg" className={classes.cardSurface}>
            <Group gap="md" mb="md">
              <Skeleton height={32} width={72} radius="sm" />
              <Skeleton height={32} width={96} radius="sm" />
              <Skeleton height={32} width={84} radius="sm" />
              <Skeleton height={32} width={76} radius="sm" />
              <Skeleton height={32} width={72} radius="sm" />
            </Group>
            <Stack gap="sm">
              <Skeleton height={14} width="100%" radius="sm" />
              <Skeleton height={14} width="92%" radius="sm" />
              <Skeleton height={14} width="78%" radius="sm" />
            </Stack>
          </Card>

          <Card p="lg" className={classes.cardSurface}>
            <Stack gap="md">
              <Skeleton height={22} width="55%" radius="sm" />
              <Skeleton height={62} width="100%" radius="md" />
              <Skeleton height={62} width="100%" radius="md" />
              <Skeleton height={14} width="70%" radius="sm" />
            </Stack>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
