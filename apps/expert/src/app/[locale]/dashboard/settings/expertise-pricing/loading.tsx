import { Box, Grid, GridCol, Skeleton, Stack } from "@mantine/core";

export default function ExpertisePricingLoading() {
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
        <Skeleton height={24} width={180} radius="sm" />
        <Skeleton height={16} width={360} radius="sm" />
      </Stack>
      <Skeleton height={180} radius="lg" />
      <Skeleton height={160} radius="lg" />
      <Box style={{ padding: 20, borderRadius: 14 }}>
        <Grid gap="md">
          <GridCol span={{ base: 12, md: 6 }}>
            <Skeleton height={64} radius="md" />
          </GridCol>
          <GridCol span={{ base: 12, md: 6 }}>
            <Skeleton height={64} radius="md" />
          </GridCol>
        </Grid>
      </Box>
    </Box>
  );
}
