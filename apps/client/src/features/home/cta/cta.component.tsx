import { Container, Text } from "@mantine/core";
import { getTranslations } from "next-intl/server";
import { CtaButton } from "./components/cta-button.component";
import styles from "./cta.module.css";

/**
 * Full-bleed maroon closing CTA band attached directly above the site Footer.
 */
const CTA = async () => {
  const t = await getTranslations("Home.cta");

  return (
    <section className={styles.section} aria-labelledby="home-cta-heading">
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h2 id="home-cta-heading" className={styles.title}>
              {t("title")}
            </h2>
            <Text className={styles.subtitle}>{t("subtitle")}</Text>
          </div>

          <div className={styles.action}>
            <CtaButton label={t("btn")} />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTA;
