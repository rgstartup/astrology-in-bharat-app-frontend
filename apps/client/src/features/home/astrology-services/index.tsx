import { Container, Text } from "@mantine/core";
import { getTranslations } from "next-intl/server";
import { cx } from "@repo/design/cn";
import { ASTROLOGY_SERVICES } from "./data/services";
import { ServicesGrid } from "./components/services-grid.component";
import styles from "./astrology-services.module.css";

/**
 * Server Component rendering the home page Astrology Services section.
 * Resolves localized labels and delegates expand/collapse state to ServicesGrid.
 */
export async function AstrologyServices() {
  const t = await getTranslations("Home.astrologyServices");

  const resolvedServices = ASTROLOGY_SERVICES.map((service) => ({
    key: service.key,
    title: t(`items.${service.key}`),
    image: service.image,
    href: service.href,
    accent: service.accent,
    tint: service.tint,
  }));

  return (
    <section
      className={styles.section}
      aria-labelledby="astrology-services-heading"
    >
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <div className={styles.header}>
          <h2
            id="astrology-services-heading"
            className={cx("section-heading-premium", "mb-0", styles.title)}
          >
            <span>{t("title")}</span>
          </h2>
          <Text className={styles.subtitle}>{t("subtitle")}</Text>
        </div>

        <ServicesGrid
          services={resolvedServices}
          showAllLabel={t("showAll")}
          showLessLabel={t("showLess")}
        />
      </Container>
    </section>
  );
}

export default AstrologyServices;
