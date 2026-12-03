"use client";

import type { RefObject } from "react";
import {
  Alert,
  Badge,
  Box,
  Button,
  Group,
  Progress,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  ArrowRight,
  Heart,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
} from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@/lib/paths";
import type { AdvancedMatchResults } from "@/lib/types";
import styles from "./kundali-matching.module.css";

interface MatchingResultsProps {
  resultsRef: RefObject<HTMLDivElement | null>;
  matchingResult: AdvancedMatchResults;
  boyName: string;
  girlName: string;
  isAuthenticated: boolean;
}

const GUNA_NAME_BY_ID: Record<number, string> = {
  1: "Varna",
  2: "Vashya",
  3: "Tara",
  4: "Yoni",
  5: "Graha Maitri",
  6: "Gana",
  7: "Bhakoot",
  8: "Nadi",
};

function safeString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return fallback;
}

/**
 * Displays the Ashtakoota `/36` Guna Milan masthead, Manglik Dosha status,
 * 8-Koota breakdown grid, and a non-blocking login-to-save prompt for guests.
 */
export function MatchingResults({
  resultsRef,
  matchingResult,
  boyName,
  girlName,
  isAuthenticated,
}: MatchingResultsProps) {
  const t = useTranslations("Matching");

  const totalScore =
    matchingResult.guna_milan?.total_points ??
    matchingResult.total?.score ??
    0;
  const maxScore = matchingResult.guna_milan?.maximum_points ?? 36;
  const scorePct = Math.min(Math.round((totalScore / maxScore) * 100), 100);
  const isFavorable = totalScore >= 18;

  const gunas = matchingResult.guna_milan?.guna ?? [];
  const hasManglik = Boolean(
    matchingResult.boy_mangal_dosha_details?.has_dosha ||
      matchingResult.girl_mangal_dosha_details?.has_dosha,
  );

  const verdictLabel = isFavorable
    ? t("results.excellentMatch")
    : t("results.moderateMatch");
  const verdictDesc = isFavorable
    ? t("results.excellentDesc")
    : t("results.moderateDesc");

  const partner1Label = boyName.trim() || t("results.groomBadge");
  const partner2Label = girlName.trim() || t("results.brideBadge");

  return (
    <Box ref={resultsRef} mt="xl">
      <Stack gap="lg">
        {/* Non-blocking login suggestion for guests */}
        {!isAuthenticated && (
          <Alert
            variant="light"
            color="aibOrange"
            radius="md"
            icon={<Heart size={18} color="var(--mantine-color-aibOrange-8)" />}
            title={
              <Text fz="sm" fw={600} c="aibInk.7">
                Want to save this Kundali match report?
              </Text>
            }
          >
            <Group justify="space-between" align="center" wrap="wrap" gap="sm">
              <Text fz="sm" c="aibInk.6">
                Log in to save your partner profiles and revisit this 36-Guna
                compatibility report anytime.
              </Text>
              <Button
                component={Link}
                href={PATHS.LOGIN}
                size="xs"
                color="aibMaroon"
                radius="xl"
                rightSection={<ArrowRight size={13} />}
              >
                Log in to Save
              </Button>
            </Group>
          </Alert>
        )}

        {/* Single Dark Garnet Score Masthead */}
        <Box className={styles.resultsMasthead}>
          <Group
            justify="space-between"
            align="center"
            wrap="wrap"
            gap="lg"
          >
            <div>
              <Group gap="xs" mb="xs">
                <Badge color="aibOrange" variant="filled" c="aibInk.9" radius="xl">
                  {t("results.gunaMilanScore")}
                </Badge>
                <Badge
                  variant="outline"
                  radius="xl"
                  style={{
                    borderColor: "rgba(255,255,255,0.3)",
                    color: "#FBEAEA",
                  }}
                >
                  {partner1Label} &amp; {partner2Label}
                </Badge>
              </Group>

              <Title order={2} fz={{ base: 24, md: 30 }} c="white">
                {verdictLabel}
              </Title>
              <Text fz="sm" c="aibMaroon.1" mt={4} maw="58ch">
                {verdictDesc}
              </Text>
            </div>

            <Box miw={{ base: "100%", sm: 220 }}>
              <Group justify="space-between" align="baseline" mb={6}>
                <Text
                  fz={32}
                  fw={700}
                  c="white"
                  lh={1}
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {totalScore}{" "}
                  <Text component="span" fz="md" fw={500} c="aibMaroon.1">
                    / {maxScore}
                  </Text>
                </Text>

                <Group gap={6}>
                  {hasManglik ? (
                    <ShieldAlert
                      size={16}
                      color="var(--mantine-color-aibOrange-4)"
                      aria-hidden="true"
                    />
                  ) : (
                    <ShieldCheck
                      size={16}
                      color="var(--mantine-color-teal-3)"
                      aria-hidden="true"
                    />
                  )}
                  <Text fz="xs" fw={600} c="aibMaroon.0">
                    {hasManglik
                      ? t("results.present")
                      : t("results.noManglikDosha")}
                  </Text>
                </Group>
              </Group>

              <Progress
                value={scorePct}
                color="aibOrange.5"
                bg="rgba(255,255,255,0.18)"
                size="sm"
                radius="xl"
              />
            </Box>
          </Group>
        </Box>

        {/* 8-Koota Breakdown Grid */}
        <Box>
          <Group justify="space-between" align="center" mb="md">
            <Title order={3} fz="lg" fw={700} c="aibInk.7">
              {t("results.detailedGunaMilan")}
            </Title>
            <Button
              component={Link}
              href={PATHS.CONSULTANTS.ROOT}
              variant="subtle"
              color="aibMaroon"
              size="sm"
              rightSection={<ArrowRight size={14} />}
            >
              {t("form.btnConsult")}
            </Button>
          </Group>

          <Box className={styles.kootaGrid}>
            {gunas.map((guna, index) => {
              const name =
                safeString(guna.name) ||
                GUNA_NAME_BY_ID[guna.id] ||
                `Koota ${index + 1}`;
              const obtained = Number(guna.obtained_points ?? 0);
              const maximum = Math.max(Number(guna.maximum_points ?? 1), 1);
              const pct = Math.min(Math.round((obtained / maximum) * 100), 100);
              const desc = safeString(guna.description);
              const color =
                obtained === maximum
                  ? "teal.7"
                  : obtained >= maximum / 2
                    ? "aibOrange.6"
                    : "aibMaroon.6";

              return (
                <Box key={`${guna.id}-${index}`} className={styles.kootaCard}>
                  <Group justify="space-between" align="center" mb={6}>
                    <Group gap={6}>
                      <CheckCircle2
                        size={14}
                        color="var(--app-primary)"
                        aria-hidden="true"
                      />
                      <Text fz="sm" fw={600} c="aibInk.7">
                        {name}
                      </Text>
                    </Group>
                    <Text
                      fz="sm"
                      fw={700}
                      c="aibInk.7"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {obtained}/{maximum}
                    </Text>
                  </Group>

                  <Progress
                    value={pct}
                    color={color}
                    bg="var(--app-border)"
                    size="xs"
                    radius="xl"
                    mb={8}
                  />

                  {desc && (
                    <Text fz="xs" c="aibInk.5" lh={1.5}>
                      {desc}
                    </Text>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}
