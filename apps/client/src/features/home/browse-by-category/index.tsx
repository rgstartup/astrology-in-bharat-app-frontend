import { Container, Text } from "@mantine/core";
import { getTranslations } from "next-intl/server";
import { cx } from "@repo/design/cn";
import { fetchConsultationTopicsServer } from "./api/fetch-categories";
import { BrowseByCategoryCard } from "./components/browse-by-category-card.component";
import { BrowseByCategoryCta } from "./components/browse-by-category-cta.component";
import styles from "./browse-by-category.module.css";

/**
 * Server Component rendering the home page Browse by Topic section.
 * Displays active consultation topics from `/consultations/topics` in a
 * balanced 2x4 grid with a View all consultants CTA.
 */
export async function BrowseByCategory() {
  const [topics, t] = await Promise.all([
    fetchConsultationTopicsServer(),
    getTranslations("Home.browseByTopic"),
  ]);

  if (topics.length === 0) {
    return null;
  }

  return (
    <section
      className={styles.section}
      aria-labelledby="browse-by-topic-heading"
    >
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <div className={styles.header}>
          <div className={styles.headerCopy}>
            <h2
              id="browse-by-topic-heading"
              className={cx("section-heading-premium", "mb-0", styles.title)}
            >
              <span>{t("title")}</span>
            </h2>
            <Text className={styles.subtitle}>{t("subtitle")}</Text>
          </div>

          <div className={styles.ctaWrap}>
            <BrowseByCategoryCta label={t("cta")} />
          </div>
        </div>

        <div className={styles.grid}>
          {topics.map((topic) => (
            <BrowseByCategoryCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default BrowseByCategory;
