import Image from "next/image";
import HomeMessages from "@messages/en/home.json";
import { Box, Container, Text } from "@mantine/core";
import {
  Compass,
  Heart,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "@repo/design/lucide";
import { getTranslations } from "next-intl/server";
import { cx } from "@repo/design/cn";
import { WhyChooseUsCta } from "./components/why-choose-us-cta.component";
import styles from "./why-choose-us.module.css";

const PILLAR_ICONS: readonly LucideIcon[] = [
  ShieldCheck,
  MessageSquare,
  Lock,
  Sparkles,
  Compass,
  Heart,
];

interface PillarCardProps {
  reason: string;
  Icon: LucideIcon;
}

function PillarCard({ reason, Icon }: PillarCardProps) {
  return (
    <Box className={styles.pillarCard}>
      <span className={styles.iconBadge} aria-hidden="true">
        <Icon size={24} strokeWidth={1.75} />
      </span>
      <Text component="p" className={styles.pillarTitle}>
        {reason}
      </Text>
    </Box>
  );
}

/**
 * Maroon-anchored 3-column WhyChooseUs section:
 * Left 3 trust pillars · Center spinning zodiac wheel + astro.png · Right 3 trust pillars,
 * with a centered Explore Consultants CTA below.
 */
const WhyChooseUs = async () => {
  const t = await getTranslations("Home");
  const reasons = t.raw(
    "whyChooseUs.reasons",
  ) as typeof HomeMessages.whyChooseUs.reasons;
  const titleText = t("whyChooseUs.title");

  const leftReasons = reasons.slice(0, 3);
  const rightReasons = reasons.slice(3, 6);

  return (
    <section className={styles.section} aria-labelledby="why-choose-us-heading">
      <Container px={{ base: "md", md: "xl", lg: 64 }}>
        <Box className={styles.headerWrap}>
          <h2
            id="why-choose-us-heading"
            className={cx("section-heading-premium", "mb-0", styles.headerTitle)}
          >
            <span>{titleText}</span>
          </h2>
          <Text className={styles.subtitle}>{t("whyChooseUs.subtitle")}</Text>
        </Box>

        <Box className={styles.threeColGrid}>
          <Box className={cx(styles.pillarCol, styles.leftCol)}>
            {leftReasons.map((reason, index) => (
              <PillarCard
                key={`${index}-${reason}`}
                reason={reason}
                Icon={PILLAR_ICONS[index] ?? ShieldCheck}
              />
            ))}
          </Box>

          <Box className={styles.centerVisual}>
            <Image
              src="/images/horoscope-round2.png"
              alt=""
              width={400}
              height={400}
              aria-hidden="true"
              className={styles.wheelBackdrop}
            />
            <Image
              src="/images/astro.png"
              alt={titleText}
              width={360}
              height={420}
              sizes="(max-width: 1024px) 70vw, 33vw"
              className={styles.astroImg}
            />
          </Box>

          <Box className={cx(styles.pillarCol, styles.rightCol)}>
            {rightReasons.map((reason, index) => (
              <PillarCard
                key={`${index + 3}-${reason}`}
                reason={reason}
                Icon={PILLAR_ICONS[index + 3] ?? ShieldCheck}
              />
            ))}
          </Box>
        </Box>

        <Box className={styles.ctaRow}>
          <WhyChooseUsCta label={t("whyChooseUs.cta")} />
        </Box>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
