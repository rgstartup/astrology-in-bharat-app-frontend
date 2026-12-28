import HomeMessages from "@messages/en/home.json";
import { Box, Container, Text, ThemeIcon } from "@mantine/core";
import {
  Compass,
  Heart,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "@repo/design/lucide";
import { getTranslations } from "next-intl/server";
import { cx } from "@repo/design/cn";
import { WhyChooseUsCta } from "./components/why-choose-us-cta.component";
import { WhyChooseUsIllustration } from "./components/why-choose-us-illustration.component";
import styles from "./why-choose-us.module.css";

const PILLAR_ICONS = [
  ShieldCheck,
  MessageSquare,
  Lock,
  Sparkles,
  Compass,
  Heart,
] as const;

/**
 * Maroon-anchored WhyChooseUs section:
 * Top header -> Full-height left image + right 2x3 features grid & bottom-right Consult CTA.
 */
const WhyChooseUs = async () => {
  const t = await getTranslations("Home");
  const reasons = t.raw(
    "whyChooseUs.reasons",
  ) as typeof HomeMessages.whyChooseUs.reasons;
  const titleText = t("whyChooseUs.title");

  return (
    <section className={styles.section}>
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <Box className={styles.headerWrap}>
          <h2 className={cx("section-heading-premium", "mb-0", styles.headerTitle)}>
            <span>{titleText}</span>
          </h2>
          <Text className={styles.subtitle}>{t("whyChooseUs.subtitle")}</Text>
        </Box>

        <Box className={styles.splitGrid}>
          <Box className={styles.mediaPane}>
            <WhyChooseUsIllustration
              className={styles.mascotImg}
              label={titleText}
            />
          </Box>

          <Box className={styles.rightPane}>
            <Box className={styles.pillarsGrid}>
              {reasons.map((reason, index) => {
                const IconComponent = PILLAR_ICONS[index] ?? ShieldCheck;

                return (
                  <Box key={`${index}-${reason}`} className={styles.pillarCard}>
                    <ThemeIcon
                      size={42}
                      radius="md"
                      variant="filled"
                      color="aibOrange"
                      c="aibInk.7"
                      aria-hidden="true"
                      style={{ flexShrink: 0 }}
                    >
                      <IconComponent size={20} />
                    </ThemeIcon>

                    <Text component="p" className={styles.pillarTitle}>
                      {reason}
                    </Text>
                  </Box>
                );
              })}
            </Box>

            <Box className={styles.ctaRow}>
              <WhyChooseUsCta label={t("whyChooseUs.cta")} />
            </Box>
          </Box>
        </Box>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
