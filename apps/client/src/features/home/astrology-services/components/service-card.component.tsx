import Image from "next/image";
import { Text } from "@mantine/core";
import { Link } from "@/i18n/navigation";
import styles from "../astrology-services.module.css";

export interface ResolvedAstrologyService {
  key: string;
  title: string;
  image: string;
  href: string;
}

interface ServiceCardProps {
  service: ResolvedAstrologyService;
}

/**
 * Interactive astrology service tile with rounded image frame and centered label.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={service.href} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className={styles.image}
        />
      </div>
      <Text component="h3" className={styles.cardTitle}>
        {service.title}
      </Text>
    </Link>
  );
}
