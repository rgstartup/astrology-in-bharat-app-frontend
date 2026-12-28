import type { CSSProperties } from "react";
import Image from "next/image";
import { Text } from "@mantine/core";
import { ArrowUpRight } from "@repo/design/lucide";
import { Link } from "@/i18n/navigation";
import styles from "../astrology-services.module.css";

export interface ResolvedAstrologyService {
  key: string;
  title: string;
  image: string;
  href: string;
  accent: string;
  tint: string;
}

interface ServiceCardProps {
  service: ResolvedAstrologyService;
}

type ServiceCardStyle = CSSProperties & {
  "--service-accent": string;
  "--service-tint": string;
};

/**
 * Interactive astrology service tile on a crisp white canvas with a
 * dedicated per-topic accent color, rounded photo frame, and action cue.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  const cardStyle: ServiceCardStyle = {
    "--service-accent": service.accent,
    "--service-tint": service.tint,
  };

  return (
    <Link href={service.href} className={styles.card} style={cardStyle}>
      <div className={styles.imageWrap}>
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className={styles.image}
        />
      </div>

      <div className={styles.cardFooter}>
        <Text component="h3" className={styles.cardTitle}>
          {service.title}
        </Text>
        <span className={styles.cardArrow} aria-hidden="true">
          <ArrowUpRight size={15} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}
