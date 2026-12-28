"use client";

import { useCallback, useRef, useState } from "react";
import {
  Badge,
  Box,
  Container,
  Group,
  Progress,
  Skeleton,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  Activity,
  Briefcase,
  Calendar,
  Coins,
  Heart,
  Sparkles,
} from "@repo/design/lucide";
import type { AstrologyPanchangData } from "@repo/lib/contracts/index";
import { useFormatter, useTranslations } from "next-intl";
import { AstrologyHero } from "@/components/common/AstrologyHero";
import { fetchDailyHoroscope } from "@/features/home/daily-horoscope/api/fetch-daily-horoscope";
import {
  extractAspectSnippets,
  extractHoroscopeSummary,
  getDeterministicAspectScores,
  getOverallScore,
  getZodiacMeta,
  type HoroscopeAspectScores,
  type HoroscopeAspectSnippets,
} from "@/features/home/daily-horoscope/utils/horoscope-scores.util";
import { ZodiacIcon } from "@/features/home/daily-horoscope/components/zodiac-icon";
import { useRouter } from "@/i18n/navigation";
import { HoroscopeAspectCard } from "./horoscope-aspect-card.component";
import { HoroscopeFaq } from "./horoscope-faq.component";
import { HoroscopeRail } from "./horoscope-rail.component";
import { HoroscopeSignSelector } from "./horoscope-sign-selector.component";
import styles from "./horoscope.module.css";

export interface HoroscopeRootProps {
  initialSign: string;
  initialSummary: string;
  initialScores: HoroscopeAspectScores;
  initialSnippets: HoroscopeAspectSnippets;
  initialPanchang: AstrologyPanchangData;
  locale: string;
}

interface HoroscopeReadingProps {
  isLoading: boolean;
  summary: string;
  scores: HoroscopeAspectScores;
  snippets: HoroscopeAspectSnippets;
  signTitle: string;
  aspectLabels: {
    love: string;
    career: string;
    health: string;
    wealth: string;
  };
  insightHeading: string;
}

function splitInsightLead(text: string): { lead: string; rest: string } {
  const normalized = text.replace(/\s+/g, " ").trim();
  const sentenceEnd = normalized.search(/[.!?।]\s+/);
  if (sentenceEnd !== -1 && sentenceEnd < normalized.length - 2) {
    return {
      lead: normalized.slice(0, sentenceEnd + 1),
      rest: normalized.slice(sentenceEnd + 1).trim(),
    };
  }
  return { lead: normalized, rest: "" };
}

function HoroscopeReadingContent({
  isLoading,
  summary,
  scores,
  snippets,
  signTitle,
  aspectLabels,
  insightHeading,
}: HoroscopeReadingProps) {
  if (isLoading) {
    return (
      <Stack gap="lg" pt="lg">
        <Skeleton height={22} width="30%" radius="md" />
        <Skeleton height={84} radius="md" />
        <Box className={styles.aspectGrid}>
          <Skeleton height={124} radius="md" />
          <Skeleton height={124} radius="md" />
          <Skeleton height={124} radius="md" />
          <Skeleton height={124} radius="md" />
        </Box>
      </Stack>
    );
  }

  const { lead, rest } = splitInsightLead(summary);

  return (
    <>
      {/* Level 2: Today's Insight */}
      <Box className={styles.insightBlock}>
        <Group gap={6} mb="xs">
          <Sparkles size={16} color="var(--app-primary)" aria-hidden="true" />
          <Text fz="sm" fw={600} c="aibMaroon.7">
            {insightHeading}
          </Text>
        </Group>
        <Text component="p" className={styles.insightLead}>
          {lead}
        </Text>
        {rest ? (
          <Text component="p" className={styles.insightBody}>
            {rest}
          </Text>
        ) : null}
      </Box>

      {/* Level 3: Scannable Category Predictions */}
      <Box className={styles.categoriesSection}>
        <Box className={styles.aspectGrid}>
          <HoroscopeAspectCard
            label={aspectLabels.love}
            value={scores.love}
            description={snippets.love}
            color="pink.7"
            icon={<Heart size={16} color="#C2255C" />}
          />
          <HoroscopeAspectCard
            label={aspectLabels.career}
            value={scores.career}
            description={snippets.career}
            color="aibOrange.6"
            icon={<Briefcase size={16} color="var(--mantine-color-aibOrange-7)" />}
          />
          <HoroscopeAspectCard
            label={aspectLabels.health}
            value={scores.health}
            description={snippets.health}
            color="teal.7"
            icon={<Activity size={16} color="var(--app-success)" />}
          />
          <HoroscopeAspectCard
            label={aspectLabels.wealth}
            value={scores.wealth}
            description={snippets.wealth}
            color="blue.7"
            icon={<Coins size={16} color="var(--app-info)" />}
          />
        </Box>
      </Box>
    </>
  );
}

/**
 * Editorial `/astrology/horoscope` orchestrator with compact white header,
 * horizontally scrollable 12-sign medallion strip, three-level reading
 * hierarchy, and a geolocation-aware Panchang/planetary rail.
 */
export function HoroscopeRoot({
  initialSign,
  initialSummary,
  initialScores,
  initialSnippets,
  initialPanchang,
  locale,
}: HoroscopeRootProps) {
  const router = useRouter();
  const format = useFormatter();
  const t = useTranslations("Horoscope");
  const tHome = useTranslations("Home.dailyHoroscope");

  const [activeSign, setActiveSign] = useState<string>(initialSign);
  const [summary, setSummary] = useState<string>(initialSummary);
  const [scores, setScores] = useState<HoroscopeAspectScores>(initialScores);
  const [snippets, setSnippets] =
    useState<HoroscopeAspectSnippets>(initialSnippets);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const requestCounterRef = useRef<number>(0);

  const isHindi = locale === "hi";
  const meta = getZodiacMeta(activeSign);
  const signTitle = isHindi ? meta.hiTitle : meta.enTitle;
  const signDate = isHindi ? meta.hiDate : meta.enDate;
  const signElement = isHindi ? meta.hiElement : meta.enElement;
  const overallScore = getOverallScore(scores);

  const formattedDate = format.dateTime(new Date(), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleSelectSign = useCallback(
    async (slug: string) => {
      if (slug === activeSign) return;

      setActiveSign(slug);
      setIsLoading(true);
      const requestId = ++requestCounterRef.current;

      const query = `?sign=${slug}`;
      router.replace(`/astrology/horoscope${query}`, { scroll: false });

      const result = await fetchDailyHoroscope({ sign: slug, lang: locale });
      if (requestId !== requestCounterRef.current) return;

      setScores(getDeterministicAspectScores(slug));

      if (result.ok) {
        const raw = result.data as Record<string, unknown> | undefined;
        const payload = raw?.data ?? raw;
        setSummary(
          extractHoroscopeSummary(
            payload,
            tHome("fallbackSummary"),
            Number.POSITIVE_INFINITY,
          ),
        );
        setSnippets(
          extractAspectSnippets(
            payload,
            {
              love: tHome("aspectFallbacks.love"),
              career: tHome("aspectFallbacks.career"),
              health: tHome("aspectFallbacks.health"),
              wealth: tHome("aspectFallbacks.wealth"),
            },
            Number.POSITIVE_INFINITY,
          ),
        );
      } else {
        setSummary(tHome("fallbackSummary"));
        setSnippets({
          love: tHome("aspectFallbacks.love"),
          career: tHome("aspectFallbacks.career"),
          health: tHome("aspectFallbacks.health"),
          wealth: tHome("aspectFallbacks.wealth"),
        });
      }

      setIsLoading(false);
    },
    [activeSign, locale, router, tHome],
  );

  return (
    <Box className={styles.pageRoot}>
      {/* 1. Deep-Garnet Hero Header */}
      <AstrologyHero
        align="center"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Astrology", href: "/astrology" },
          { label: "Horoscope" },
        ]}
      >
        <Stack gap={10} align="center">
          <Title
            order={1}
            fz={{ base: 28, sm: 36 }}
            fw={700}
            className={styles.heroTitle}
          >
            Horoscope
          </Title>

          <Box className={styles.headerMeta}>
            <Calendar
              size={14}
              color="var(--mantine-color-aibMaroon-0)"
              aria-hidden="true"
            />
            <span>{formattedDate}</span>
          </Box>
        </Stack>
      </AstrologyHero>

      {/* 2. Compact 12-Sign Medallion Strip */}
      <section className={styles.selectorBand}>
        <Container px={{ base: "md", md: "xl" }}>
          <HoroscopeSignSelector
            activeSign={activeSign}
            onSelectSign={(slug) => void handleSelectSign(slug)}
          />
        </Container>
      </section>

      {/* 3. Main Split Workspace */}
      <section className={styles.workspaceBand}>
        <Container px={{ base: "md", md: "xl" }}>
          <Box className={styles.workspaceGrid}>
            <main>
              {/* Level 1: Single Dark Garnet Identity Masthead */}
              <Box className={styles.identityMasthead}>
                <Group
                  justify="space-between"
                  align="center"
                  wrap="wrap"
                  gap="md"
                >
                  <Group gap="md" align="center">
                    <Box className={styles.mastheadEmblem} aria-hidden="true">
                      <ZodiacIcon slug={meta.slug} className="w-8 h-8" />
                    </Box>

                    <div>
                      <Group gap="xs" mb={4}>
                        <Badge
                          variant="outline"
                          radius="xl"
                          size="sm"
                          style={{
                            borderColor: "rgba(255,255,255,0.3)",
                            color: "#FBEAEA",
                          }}
                        >
                          {tHome("elementLabel", { element: signElement })}
                        </Badge>
                      </Group>

                      <Title order={2} fz={{ base: 24, md: 30 }} c="white">
                        {signTitle}
                      </Title>
                      <Text fz="xs" style={{ color: "#FBEAEA" }} mt={2}>
                        {signDate}
                      </Text>
                    </div>
                  </Group>

                  <Box miw={{ base: "100%", sm: 210 }}>
                    <Group justify="space-between" align="baseline" mb={6}>
                      <Text fz="xs" fw={500} style={{ color: "#FBEAEA" }}>
                        {tHome("overallEnergy")}
                      </Text>
                      <Text
                        fz="lg"
                        fw={700}
                        c="white"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {overallScore}%
                      </Text>
                    </Group>
                    <Progress
                      value={overallScore}
                      color="aibOrange.5"
                      bg="rgba(255,255,255,0.18)"
                      size="sm"
                      radius="xl"
                    />
                  </Box>
                </Group>
              </Box>

              {/* Level 2 + Level 3 */}
              <HoroscopeReadingContent
                isLoading={isLoading}
                summary={summary}
                scores={scores}
                snippets={snippets}
                signTitle={signTitle}
                aspectLabels={{
                  love: tHome("aspects.love"),
                  career: tHome("aspects.career"),
                  health: tHome("aspects.health"),
                  wealth: tHome("aspects.wealth"),
                }}
                insightHeading={t("cosmicInsight")}
              />
            </main>

            <HoroscopeRail
              initialPanchang={initialPanchang}
              activeSign={activeSign}
              locale={locale}
            />
          </Box>
        </Container>
      </section>

      {/* 4. Educational FAQ */}
      <HoroscopeFaq />
    </Box>
  );
}
