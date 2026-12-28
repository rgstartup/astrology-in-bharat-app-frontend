import { Container, Text } from "@mantine/core";
import { ArrowRight } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { getTranslations } from "next-intl/server";
import { cx } from "@repo/design/cn";
import { Link } from "@/i18n/navigation";
import {
  FaqAccordion,
  type FaqItem,
} from "./components/faq-accordion.component";
import styles from "./faq.module.css";

/**
 * Server Component rendering the home page FAQ section using Mantine Accordion
 * backed by localized `Home.faq.items` messages (EN & HI).
 */
export async function FaqSection() {
  const t = await getTranslations("Home.faq");
  const faqItems = t.raw("items") as FaqItem[];

  return (
    <section className={styles.section} aria-labelledby="home-faq-heading">
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2
              id="home-faq-heading"
              className={cx("section-heading-premium", "mb-0", styles.title)}
            >
              <span>{t("title")}</span>
            </h2>
            <Text className={styles.subtitle}>{t("subtitle")}</Text>
            <Link href={PATHS.CONSULTANTS.ROOT} className={styles.askLink}>
              <span>{t("askCta")}</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <FaqAccordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
}

export default FaqSection;
