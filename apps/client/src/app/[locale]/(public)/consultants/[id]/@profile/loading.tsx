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
 * Loading skeleton for the `@profile` parallel route slot matching the 8/4 layout.
 */
export default function ProfileLoading() {
  return (
    <Container size={1320} px={{ base: "md", md: "xl" }} className={classes.contentContainer}>
      <Box className={classes.profileGrid}>
        <Stack gap="lg">
          <Card p="lg" className={classes.cardSurface}>
            <Group align="flex-start" gap="md" wrap="nowrap">
              <Skeleton height={96} width={96} radius="md" style={{ flexShrink: 0 }} />
              <Stack gap="xs" style={{ flex: 1 }}>
                <Skeleton height={24} width="52%" radius="sm" />
                <Skeleton height={15} width="36%" radius="sm" />
                <Group gap="sm" mt={4}>
                  <Skeleton height={14} width={68} radius="sm" />
                  <Skeleton height={14} width={54} radius="sm" />
                  <Skeleton height={14} width={82} radius="sm" />
                </Group>
                <Skeleton height={14} width="44%" radius="sm" />
              </Stack>
            </Group>
          </Card>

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
        </Stack>

        <Card p="lg" className={classes.cardSurface}>
          <Stack gap="md">
            <Skeleton height={16} width="45%" radius="sm" />
            <Skeleton height={58} width="100%" radius="md" />
            <Skeleton height={58} width="100%" radius="md" />
            <Skeleton height={14} width="70%" radius="sm" />
          </Stack>
        </Card>
      </Box>
    </Container>
  );
}
