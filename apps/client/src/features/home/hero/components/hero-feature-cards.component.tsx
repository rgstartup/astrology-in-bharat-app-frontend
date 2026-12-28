import Image from "next/image";
import { Text } from "@mantine/core";
import { PATHS } from "@repo/routes";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import styles from "../hero-section.module.css";

interface HeroFeatureCardConfig {
  key: "liveChat" | "speak" | "store" | "pooja";
  icon: string;
  href: string;
}

const HERO_FEATURE_CARDS: readonly HeroFeatureCardConfig[] = [
  {
    key: "liveChat",
    icon: "/images/icon1.png",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "speak",
    icon: "/images/icon2.png",
    href: PATHS.CONSULTANTS.ROOT,
  },
  {
    key: "store",
    icon: "/images/icon3.png",
    href: PATHS.SHOP.ROOT,
  },
  {
    key: "pooja",
    icon: "/images/icon4.png",
    href: PATHS.ASTROLOGY.ONLINE_PUJA,
  },
];

/**
 * Four maroon quick-action feature boxes anchored inside the Hero section
 * (`Live Chat`, `Speak with Expert`, `Store`, `Book A Pooja`).
 */
export async function HeroFeatureCards() {
  const t = await getTranslations("Home.featuredCards");

  return (
    <div className={styles.featureGrid}>
      {HERO_FEATURE_CARDS.map((card) => {
        const title = t(`${card.key}.title`);
        const desc = t(`${card.key}.desc`);

        return (
          <Link key={card.key} href={card.href} className={styles.featureCard}>
            <span className={styles.featureIconWrap} aria-hidden="true">
              <Image
                src={card.icon}
                alt={card.key}
                width={48}
                height={48}
                className={styles.featureIcon}
              />
            </span>
            <Text component="h3" className={styles.featureTitle}>
              {title}
            </Text>
            <Text className={styles.featureDesc}>{desc}</Text>
          </Link>
        );
      })}
    </div>
  );
}
