import { Box, Grid, GridCol, Group, Skeleton, Stack } from "@mantine/core";
import classes from "@/features/settings/personal-info/components/personal-info.module.css";

export default function AboutMeSettingsLoading() {
  return (
    <Box
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        maxWidth: 1120,
        width: "100%",
      }}
    >
      <Skeleton height={20} width={170} radius="sm" />

      <Stack gap={6}>
        <Skeleton height={24} width={140} radius="sm" />
        <Skeleton height={16} width={380} radius="sm" />
      </Stack>

      <Box className={classes.card}>
        <Stack gap="lg">
          <Box className={classes.profileHeader}>
            <Skeleton height={64} width={64} circle />
            <Stack gap={8} style={{ flex: 1, minWidth: 0 }}>
              <Skeleton height={20} width={180} radius="sm" />
              <Skeleton height={14} width={220} radius="sm" />
              <Group gap={6}>
                <Skeleton height={20} width={78} radius="xl" />
                <Skeleton height={20} width={96} radius="xl" />
              </Group>
            </Stack>
          </Box>

          <Grid gap="md">
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={{ base: 12, sm: 6 }}>
              <Skeleton height={56} radius="md" />
            </GridCol>
            <GridCol span={12}>
              <Skeleton height={88} radius="md" />
            </GridCol>
            <GridCol span={12}>
              <Skeleton height={88} radius="md" />
            </GridCol>
          </Grid>

          <Group justify="flex-end" gap="sm">
            <Skeleton height={36} width={88} radius="md" />
            <Skeleton height={36} width={128} radius="md" />
          </Group>
        </Stack>
      </Box>
    </Box>
  );
}
