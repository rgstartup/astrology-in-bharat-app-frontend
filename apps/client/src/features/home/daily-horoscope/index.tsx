import { Suspense } from "react";
import { Container, Group, Skeleton, Text } from "@mantine/core";
import { getTranslations } from "next-intl/server";
import styles from "./daily-horoscope.module.css";
import { HoroscopePreviewCard } from "./components/horoscope-preview-card";
import type {
  HoroscopeAspectScores,
  HoroscopeAspectSnippets,
} from "./utils/horoscope-scores.util";
import { SignPicker } from "./components/sign-picker";

export interface DailyHoroscopeSectionProps {
  sign: string;
  summary: string;
  scores: HoroscopeAspectScores;
  snippets: HoroscopeAspectSnippets;
}

/**
 * Server Component for the home page Today's Horoscope section.
 * Only the compact SignPicker dropdown runs on the client.
 */
export async function DailyHoroscopeSection({
  sign,
  summary,
  scores,
  snippets,
}: DailyHoroscopeSectionProps) {
  const t = await getTranslations("Home.dailyHoroscope");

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

          <Suspense fallback={<Skeleton height={34} width={140} radius="xl" />}>
            <SignPicker selectedSign={sign} />
          </Suspense>
        </Group>

        <HoroscopePreviewCard
          sign={sign}
          summary={summary}
          scores={scores}
          snippets={snippets}
        />
      </Container>
    </section>
  );
}

export default DailyHoroscopeSection;
