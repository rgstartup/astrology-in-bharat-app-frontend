import Image from "next/image";
import {
  Badge,
  Button,
  Group,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  Activity,
  ArrowRight,
  Briefcase,
  Coins,
  Heart,
} from "@repo/design/lucide";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AspectScoreRing } from "./aspect-score-ring";
import styles from "../daily-horoscope.module.css";
import {
  getOverallScore,
  getZodiacMeta,
  type HoroscopeAspectScores,
  type HoroscopeAspectSnippets,
} from "../utils/horoscope-scores.util";
import { ZodiacIcon } from "./zodiac-icon";

interface HoroscopePreviewCardProps {
  sign: string;
  summary: string;
  scores: HoroscopeAspectScores;
  snippets: HoroscopeAspectSnippets;
}

/**
 * Server Component rendering the asymmetric Today's Horoscope showcase:
 * a deep-garnet celestial focal stage paired with a crisp forecast panel.
 */
export async function HoroscopePreviewCard({
  sign,
  summary,
  scores,
  snippets,
}: HoroscopePreviewCardProps) {
  const locale = await getLocale();
  const t = await getTranslations("Home.dailyHoroscope");
  const isHindi = locale === "hi";
  const meta = getZodiacMeta(sign);
  const signTitle = isHindi ? meta.hiTitle : meta.enTitle;
  const signDate = isHindi ? meta.hiDate : meta.enDate;
  const signElement = isHindi ? meta.hiElement : meta.enElement;
  const overallScore = getOverallScore(scores);

  return (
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
          <Group gap="xs">
            <Badge
              color="aibOrange"
              variant="filled"
              c="aibInk.9"
              radius="xl"
              size="sm"
            >
              {t("todayBadge")}
            </Badge>
            <Badge
              variant="outline"
              radius="xl"
              size="sm"
              style={{
                borderColor: "var(--color-text-on-dark-muted)",
                color: "var(--color-text-on-dark-muted)",
              }}
            >
              {t("elementLabel", { element: signElement })}
            </Badge>
          </Group>

          <div className={styles.signEmblem}>
            <ZodiacIcon slug={meta.slug} className="w-12 h-12" />
          </div>

          <div>
            <Title
              order={3}
              fz={{ base: 28, md: 34 }}
              fw={700}
              c="var(--color-text-on-dark)"
              lh={1.15}
            >
              {signTitle}
            </Title>
            <Text fz="sm" fw={500} c="var(--color-text-on-dark-muted)" mt={6}>
              {signDate}
            </Text>
          </div>
        </Stack>

        <div
          className={styles.overallScoreBox}
          style={{ position: "relative", zIndex: 1 }}
        >
          <Group justify="space-between" mb={8}>
            <Text
              fz="xs"
              fw={600}
              tt="uppercase"
              c="var(--color-text-on-dark-muted)"
              style={{ letterSpacing: "0.06em" }}
            >
              {t("overallEnergy")}
            </Text>
            <Text
              fz="sm"
              fw={700}
              c="var(--color-text-on-dark)"
              className={styles.metricValue}
            >
              {overallScore}%
            </Text>
          </Group>
          <Progress
            value={overallScore}
            color="aibOrange.5"
            bg="aibMaroon.7"
            size="sm"
            radius="xl"
          />
        </div>
      </div>

      <div className={styles.forecastStage}>
        <Stack gap="lg">
          <div>
            <Text
              fz="xs"
              fw={700}
              tt="uppercase"
              c="aibMaroon.7"
              mb={6}
              style={{ letterSpacing: "0.06em" }}
            >
              {t("forecastHeading")}
            </Text>
            <Text
              fz={{ base: "sm", md: "md" }}
              lh={1.65}
              c="aibInk.7"
              lineClamp={3}
              maw="64ch"
            >
              {summary}
            </Text>
          </div>

          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            <AspectScoreRing
              label={t("aspects.love")}
              value={scores.love}
              snippet={snippets.love}
              color="aibMaroon.6"
              icon={
                <Heart
                  className="w-3.5 h-3.5"
                  color="var(--mantine-color-aibMaroon-6)"
                />
              }
            />
            <AspectScoreRing
              label={t("aspects.career")}
              value={scores.career}
              snippet={snippets.career}
              color="aibOrange.6"
              icon={
                <Briefcase
                  className="w-3.5 h-3.5"
                  color="var(--mantine-color-aibOrange-6)"
                />
              }
            />
            <AspectScoreRing
              label={t("aspects.health")}
              value={scores.health}
              snippet={snippets.health}
              color="aibInk.6"
              icon={
                <Activity
                  className="w-3.5 h-3.5"
                  color="var(--mantine-color-aibInk-6)"
                />
              }
            />
            <AspectScoreRing
              label={t("aspects.wealth")}
              value={scores.wealth}
              snippet={snippets.wealth}
              color="aibOrange.7"
              icon={
                <Coins
                  className="w-3.5 h-3.5"
                  color="var(--mantine-color-aibOrange-7)"
                />
              }
            />
          </SimpleGrid>
        </Stack>

        <Group justify="flex-end" mt="xl">
          <Link
            href={`/astrology/horoscope?sign=${meta.slug}`}
            className={styles.ctaLink}
          >
            <Button
              component="span"
              color="aibMaroon"
              radius="xl"
              size="md"
              rightSection={<ArrowRight className="w-4 h-4" />}
            >
              {t("readFullHoroscope", { sign: signTitle })}
            </Button>
          </Link>
        </Group>
      </div>
    </div>
  );
}
