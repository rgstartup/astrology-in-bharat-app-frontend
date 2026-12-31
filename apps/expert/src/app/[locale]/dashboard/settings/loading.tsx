import { Box, Grid, GridCol, Group, Skeleton, Stack } from "@mantine/core";

export default function SettingsOverviewLoading() {
  return (
    <Box
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        maxWidth: 1120,
        width: "100%",
      }}
    >
      <Group gap="sm" wrap="nowrap">
        <Skeleton height={40} width={40} radius="md" />
        <Stack gap={6}>
          <Skeleton height={24} width={180} radius="sm" />
          <Skeleton height={16} width={360} radius="sm" />
        </Stack>
      </Group>

      <Skeleton height={116} radius="lg" />

      <Stack gap="sm">
        <Skeleton height={20} width={160} radius="sm" />
        <Grid gap="md">
          {Array.from({ length: 5 }).map((_, idx) => (
            <GridCol key={idx} span={{ base: 12, md: 6 }}>
              <Skeleton height={112} radius="md" />
            </GridCol>
          ))}
        </Grid>
      </Stack>

      <Stack gap="sm">
        <Skeleton height={20} width={160} radius="sm" />
        <Grid gap="md">
          <GridCol span={{ base: 12, md: 6 }}>
            <Skeleton height={96} radius="md" />
          </GridCol>
          <GridCol span={{ base: 12, md: 6 }}>
            <Skeleton height={96} radius="md" />
          </GridCol>
        </Grid>
      </Stack>
    </Box>
  );
}
