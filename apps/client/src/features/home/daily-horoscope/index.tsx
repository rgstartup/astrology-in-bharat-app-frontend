import { Suspense } from "react";
import { Container, Skeleton, Text } from "@mantine/core";
import { getTranslations } from "next-intl/server";
import styles from "./daily-horoscope.module.css";
import { HoroscopePreviewCardV2 } from "./components/horoscope-preview-card-v2";
import type {
  HoroscopeAspectScores,
  HoroscopeAspectSnippets,
  LuckyTraits,
} from "./utils/horoscope-scores.util";
import { SignPicker } from "./components/sign-picker";

export interface DailyHoroscopeSectionProps {
  sign: string;
  summary: string;
  scores: HoroscopeAspectScores;
  snippets: HoroscopeAspectSnippets;
  luckyTraits: LuckyTraits;
}

/**
 * Server Component for the home page Today's Horoscope section.
 * Displays the 12-sign medallion strip above the server-rendered preview card.
 */
export async function DailyHoroscopeSection({
  sign,
  summary,
  scores,
  snippets,
  luckyTraits,
}: DailyHoroscopeSectionProps) {
  const t = await getTranslations("Home.dailyHoroscope");

  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl" }}>
        <div className="mb-6">
          <h2 className="section-heading-premium mb-0">
            <span>{t("title")}</span>
          </h2>
          <Text fz="sm" c="aibInk.5" mt="xs">
            {t("subtitle")}
          </Text>
        </div>

        <Suspense fallback={<Skeleton height={126} radius="md" mb="lg" />}>
          <SignPicker selectedSign={sign} />
        </Suspense>

        <HoroscopePreviewCardV2
          sign={sign}
          summary={summary}
          scores={scores}
          snippets={snippets}
          luckyTraits={luckyTraits}
        />
      </Container>
    </section>
  );
}

export default DailyHoroscopeSection;
