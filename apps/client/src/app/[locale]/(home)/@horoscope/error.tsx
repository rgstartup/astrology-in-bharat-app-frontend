"use client";

import { useTransition } from "react";
import Image from "next/image";
import {
  Badge,
  Button,
  Container,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { AlertTriangle, ArrowRight, RefreshCw } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import styles from "@/features/home/components/daily-horoscope/daily-horoscope.module.css";

interface HoroscopeErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Error boundary for the `@horoscope` parallel route slot, styled to match
 * the asymmetric Today's Horoscope showcase while isolating API failures.
 */
export default function HoroscopeError({ reset }: HoroscopeErrorProps) {
  const t = useTranslations("Home.dailyHoroscope");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  const retryIconClass = isPending ? `w-4 h-4 ${styles.spinIcon}` : "w-4 h-4";

  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <Group justify="space-between" align="flex-end" mb="xl" wrap="wrap" gap="md">
          <div>
            <h2 className="section-heading-premium mb-0">
              <span>{t("title")}</span>
            </h2>
            <Text fz="sm" c="aibInk.5" mt="xs">
              {t("subtitle")}
            </Text>
          </div>
        </Group>

        <div className={styles.showcaseGrid}>
          <div className={styles.focalStage}>
            <Image
              src="/images/horoscope-round2.png"
              width={280}
              height={280}
              alt=""
              aria-hidden="true"
              className={styles.wheelBackdrop}
            />

            <Stack gap="lg" style={{ position: "relative", zIndex: 1 }}>
              <div>
                <Badge color="aibOrange" variant="filled" c="aibInk.9" radius="xl" size="sm">
                  {t("todayBadge")}
                </Badge>
              </div>

              <div className={styles.signEmblem}>
                <AlertTriangle className="w-11 h-11" strokeWidth={1.6} />
              </div>

              <div>
                <Title order={3} fz={{ base: 26, md: 32 }} fw={700} c="white" lh={1.2}>
                  {t("errorTitle")}
                </Title>
              </div>
            </Stack>

            <div className={styles.overallScoreBox} style={{ position: "relative", zIndex: 1 }}>
              <Text fz="xs" fw={500} style={{ color: "#FBEAEA" }}>
                {t("errorSubtitle")}
              </Text>
            </div>
          </div>

          <div className={styles.forecastStage}>
            <Stack gap="md" justify="center" flex={1}>
              <Text fz="xs" fw={700} tt="uppercase" c="aibMaroon.7" style={{ letterSpacing: "0.06em" }}>
                {t("forecastHeading")}
              </Text>
              <Title order={4} fz={{ base: 20, md: 24 }} fw={700} c="aibInk.7">
                {t("errorTitle")}
              </Title>
              <Text fz="sm" lh={1.65} c="aibInk.5" maw="56ch">
                {t("errorSubtitle")}
              </Text>
            </Stack>

            <Group justify="flex-start" gap="sm" mt="xl" wrap="wrap">
              <Button
                variant="default"
                radius="xl"
                size="md"
                disabled={isPending}
                leftSection={<RefreshCw className={retryIconClass} />}
                onClick={handleRetry}
              >
                {t("retry")}
              </Button>
              <Link href="/astrology/horoscope" className={styles.ctaLink}>
                <Button
                  component="span"
                  color="aibMaroon"
                  radius="xl"
                  size="md"
                  rightSection={<ArrowRight className="w-4 h-4" />}
                >
                  {t("viewAllHoroscopes")}
                </Button>
              </Link>
            </Group>
          </div>
        </div>
      </Container>
    </section>
  );
}
