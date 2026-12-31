import { Box, Paper, Skeleton, Stack } from "@mantine/core";
import { onboardingClasses as classes } from "@/features/onboarding/shared";

export default function OnboardingLoading() {
  return (
    <Box className={classes.standalonePage}>
      <Box className={classes.standaloneInner}>
        <Paper className={classes.card}>
          <Stack gap="md">
            <Skeleton height={24} width={180} radius="md" />
            <Skeleton height={32} width="60%" radius="md" />
            <Skeleton height={44} radius="md" />
            <Skeleton height={44} radius="md" />
            <Skeleton height={96} radius="md" />
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
