import { Box, Grid, GridCol, Skeleton, Stack } from "@mantine/core";

export default function PayoutBankLoading() {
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
        <Skeleton height={24} width={190} radius="sm" />
        <Skeleton height={16} width={360} radius="sm" />
      </Stack>
      <Grid gap="md">
        <GridCol span={{ base: 12, md: 6 }}>
          <Skeleton height={260} radius="lg" />
        </GridCol>
        <GridCol span={{ base: 12, md: 6 }}>
          <Skeleton height={260} radius="lg" />
        </GridCol>
      </Grid>
    </Box>
  );
}
