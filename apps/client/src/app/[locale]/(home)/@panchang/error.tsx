"use client";

import { useTransition } from "react";
import { Box, Button, Container, Group, Stack, Text } from "@mantine/core";
import { AlertTriangle, ArrowRight, RefreshCw } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import classes from "@/features/home/components/daily-panchang/daily-panchang.module.css";
import { Link, useRouter } from "@/i18n/navigation";

interface PanchangErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Error fallback for the `@panchang` parallel route slot matching the loaded section footprint.
 */
export default function PanchangError({ reset }: PanchangErrorProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <section className={classes.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <Group
          justify="space-between"
          align="flex-end"
          mb="xl"
          wrap="wrap"
          gap="md"
        >
          <div>
            <h2 className="section-heading-premium mb-0">
              <span>Today&apos;s Panchang</span>
            </h2>
            <Text fz="sm" c="dimmed" mt="xs">
              Daily auspicious timings, Tithi, Nakshatra, and Rahu Kalam
            </Text>
          </div>
        </Group>

        <Box className={classes.errorBoard}>
          <Stack align="center" ta="center" gap="sm">
            <AlertTriangle size={28} color="var(--app-primary)" />
            <Text size="md" fw={700}>
              Today&apos;s Panchang is temporarily unavailable
            </Text>
            <Text size="sm" c="dimmed" maw={440}>
              We could not load today&apos;s auspicious timings right now. You
              can retry or open the full Hindu calendar.
            </Text>
            <Group gap="sm" mt="xs">
              <Button
                color="aibMaroon"
                size="sm"
                loading={isPending}
                leftSection={<RefreshCw size={14} />}
                onClick={handleRetry}
              >
                Retry
              </Button>
              <Button
                component={Link}
                href={PATHS.HINDU_CALENDAR}
                variant="outline"
                color="aibMaroon"
                size="sm"
                rightSection={<ArrowRight size={14} />}
              >
                Full Panchang
              </Button>
            </Group>
          </Stack>
        </Box>
      </Container>
    </section>
  );
}
