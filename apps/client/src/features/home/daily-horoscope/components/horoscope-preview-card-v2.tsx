import Image from "next/image";
import { Button, Text, Title } from "@mantine/core";
import {
  Activity,
  ArrowRight,
  Briefcase,
  CalendarDays,
  Heart,
  IndianRupee,
  type LucideIcon,
} from "@repo/design/lucide";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getZodiacIconSrc,
  getZodiacMeta,
  type HoroscopeAspectScores,
  type HoroscopeAspectSnippets,
  type LuckyTraits,
} from "../utils/horoscope-scores.util";
import styles from "./horoscope-preview-card-v2.module.css";

interface HoroscopePreviewCardV2Props {
  sign: string;
  summary: string;
  scores: HoroscopeAspectScores;
  snippets: HoroscopeAspectSnippets;
  luckyTraits: LuckyTraits;
}

interface AspectBarItem {
  key: "love" | "career" | "wealth" | "health";
  label: string;
  value: number;
  snippet: string;
  color: string;
  Icon: LucideIcon;
}

function formatTodayLabel(locale: string): string {
  const intlLocale = locale === "hi" ? "hi-IN" : "en-IN";
  return new Intl.DateTimeFormat(intlLocale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

/**
 * V2 Today's Horoscope detail showcase:
 * Full-width maroon top bar (zodiac icon, name, date range | today's date),
 * followed by a 2-column body (prediction + lucky traits | horizontal bar scores).
 */
export async function HoroscopePreviewCardV2({
  sign,
  summary,
  scores,
  snippets,
  luckyTraits,
}: HoroscopePreviewCardV2Props) {
  const locale = await getLocale();
  const t = await getTranslations("Home.dailyHoroscope");
  const isHindi = locale === "hi";
  const meta = getZodiacMeta(sign);
  const signTitle = isHindi ? meta.hiTitle : meta.enTitle;
  const signDate = isHindi ? meta.hiDate : meta.enDate;
  const todayLabel = formatTodayLabel(locale);
  const luckyColorLabel = t(`colors.${luckyTraits.colorKey}`);

  const aspectItems: AspectBarItem[] = [
    {
      key: "love",
      label: t("aspects.love"),
      value: scores.love,
      snippet: snippets.love,
      color: "#BE123C",
      Icon: Heart,
    },
    {
      key: "career",
      label: t("aspects.career"),
      value: scores.career,
      snippet: snippets.career,
      color: "#0F766E",
      Icon: Briefcase,
    },
    {
      key: "wealth",
      label: t("aspects.wealth"),
      value: scores.wealth,
      snippet: snippets.wealth,
      color: "#047857",
      Icon: IndianRupee,
    },
    {
      key: "health",
      label: t("aspects.health"),
      value: scores.health,
      snippet: snippets.health,
      color: "#D95A10",
      Icon: Activity,
    },
  ];

  return (
    <article className={styles.shell}>
      <header className={styles.topBar}>
        <div className={styles.identity}>
          <div className={styles.emblem}>
            <Image
              src={getZodiacIconSrc(meta.slug)}
              alt={signTitle}
              width={64}
              height={64}
              className={styles.emblemImg}
            />
          </div>
          <div className={styles.identityText}>
            <Title order={3} className={styles.signTitle}>
              {signTitle}
            </Title>
            <Text className={styles.dateRange}>{signDate}</Text>
          </div>
        </div>

        <div className={styles.todayChip}>
          <CalendarDays size={16} strokeWidth={2} aria-hidden="true" />
          <Text component="span" className={styles.todayText}>
            {todayLabel}
          </Text>
        </div>
      </header>

      <div className={styles.bodyGrid}>
        <div className={styles.predictionPane}>
          <div className={styles.predictionCopy}>
            <h4 className={styles.paneHeading}>{t("forecastHeading")}</h4>
            <Text className={styles.summary}>{summary}</Text>
          </div>

          <div className={styles.bottomRow}>
            <div className={styles.luckyGroup}>
              <div className={styles.luckyItem}>
                <Text className={styles.luckyLabel}>{t("luckyNumber")}</Text>
                <span className={styles.luckyNumberBadge}>
                  {luckyTraits.number}
                </span>
              </div>

              <span className={styles.luckyDivider} aria-hidden="true" />

              <div className={styles.luckyItem}>
                <Text className={styles.luckyLabel}>{t("luckyColor")}</Text>
                <div className={styles.colorValue}>
                  <span
                    className={styles.colorSwatch}
                    style={{ backgroundColor: luckyTraits.swatchHex }}
                    aria-hidden="true"
                  />
                  <Text className={styles.luckyValue}>{luckyColorLabel}</Text>
                </div>
              </div>
            </div>

            <Link
              href={`/astrology/horoscope?sign=${meta.slug}`}
              className={styles.ctaLink}
            >
              <Button
                component="span"
                color="aibMaroon"
                radius="xl"
                size="md"
                rightSection={<ArrowRight size={16} strokeWidth={2} />}
              >
                {t("readFullHoroscope", { sign: signTitle })}
              </Button>
            </Link>
          </div>
        </div>

        <div className={styles.barsPane}>
          {aspectItems.map((item) => {
            const Icon = item.Icon;
            return (
              <div key={item.key} className={styles.barRow}>
                <div className={styles.barHeader}>
                  <div className={styles.barLabelGroup}>
                    <Icon
                      size={17}
                      strokeWidth={2}
                      style={{ color: item.color }}
                      aria-hidden="true"
                    />
                    <Text className={styles.barLabel}>{item.label}</Text>
                  </div>
                  <Text className={styles.barPercent}>{item.value}%</Text>
                </div>

                <div
                  className={styles.barTrack}
                  role="progressbar"
                  aria-label={item.label}
                  aria-valuenow={item.value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={styles.barFill}
                    style={{
                      width: `${item.value}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
