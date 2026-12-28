"use client";

import Image from "next/image";
import { Heart } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";
import styles from "./bottom.module.css";

interface QuickServiceItem {
  key: string;
  label: string;
  href: string;
  iconSrc?: string;
}

const QUICK_SERVICES: readonly QuickServiceItem[] = [
  {
    key: "my-kundli",
    label: "My Kundli",
    href: PATHS.ASTROLOGY.KUNDLI,
    iconSrc: "/images/top-icon1.png",
  },
  {
    key: "numerology",
    label: "Numerology",
    href: PATHS.ASTROLOGY.CALCULATOR.NAME_NUMEROLOGY_CALCULATOR,
    iconSrc: "/images/top-icon2.png",
  },
  {
    key: "online-puja",
    label: "Online Puja",
    href: PATHS.ASTROLOGY.ONLINE_PUJA,
    iconSrc: "/images/top-icon3.png",
  },
  {
    key: "life-horoscope",
    label: "Life Horoscope",
    href: PATHS.ASTROLOGY.HOROSCOPE,
    iconSrc: "/images/top-icon4.png",
  },
  {
    key: "love-report",
    label: "Love Report",
    href: PATHS.ASTROLOGY.LOVE_CALCULATOR,
  },
  {
    key: "match-analysis",
    label: "Match Analysis",
    href: PATHS.ASTROLOGY.KUNDALI_MATCHING,
    iconSrc: "/images/top-icon6.png",
  },
];

/**
 * Full-width orange quick-services strip below MiddleHeader,
 * replicating the `services-list-card` tier from `aib-design/index.html`.
 */
const BottomHeader = () => {
  return (
    <nav className={styles.strip} aria-label="Quick astrology services">
      <div className={styles.inner}>
        <div className={styles.grid}>
          {QUICK_SERVICES.map((service) => (
            <Link key={service.key} href={service.href} className={styles.item}>
              {service.iconSrc ? (
                <Image
                  src={service.iconSrc}
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className={styles.icon}
                />
              ) : (
                <Heart
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className={styles.fallbackIcon}
                />
              )}
              <span className={styles.label}>{service.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomHeader;
