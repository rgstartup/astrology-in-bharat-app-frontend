"use client";

import { useEffect } from "react";
import { Box, Button, Card, Stack, Text, Title } from "@mantine/core";
import { AlertTriangle, RefreshCw } from "@repo/design/lucide";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import classes from "@/features/muhurat/components/muhurat-page.module.css";

interface MuhuratErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const MUHURAT_BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Astrology", href: "/astrology" },
  { label: "Muhurat" },
];

export default function MuhuratError({ error, reset }: MuhuratErrorProps) {
  useEffect(() => {
    console.error("[MuhuratRoute] Error:", error);
  }, [error]);

  return (
    <Box className={classes.page}>
      <AstrologyHero breadcrumbs={MUHURAT_BREADCRUMBS} align="left">
        <Title order={1}>Muhurat</Title>
      </AstrologyHero>

      <Box className={classes.summarySection}>
        <Card withBorder radius="md" padding="xl">
          <Stack align="center" gap="sm" ta="center" py="lg">
            <AlertTriangle size={40} style={{ color: "var(--app-error)" }} />
            <Text fw={700} size="lg" c="var(--app-text)">
              Unable to load Muhurat
            </Text>
            <Text size="sm" c="var(--app-text-secondary)" maw={420}>
              {error.message || "Failed to load Chaughadiya timings for this date."}
            </Text>
            <Button
              variant="filled"
              color="aibOrange"
              onClick={reset}
              mt="xs"
              leftSection={<RefreshCw size={16} />}
            >
              Try again
            </Button>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
