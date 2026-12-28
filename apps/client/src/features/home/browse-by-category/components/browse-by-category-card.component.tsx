import type { CSSProperties } from "react";
import { Text } from "@mantine/core";
import { ArrowUpRight } from "@repo/design/lucide";
import type { IConsultationTopic } from "@repo/lib";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";
import { getTopicVisual } from "../utils/topic-icons";
import styles from "../browse-by-category.module.css";

interface BrowseByCategoryCardProps {
  topic: IConsultationTopic;
}

type TopicCardStyle = CSSProperties & {
  "--topic-accent": string;
  "--topic-tint": string;
};

/**
 * Single interactive topic card with dedicated per-topic accent color,
 * linking to the consultants directory pre-scoped by topic slug query param.
 */
export function BrowseByCategoryCard({ topic }: BrowseByCategoryCardProps) {
  const { Icon, accent, tint } = getTopicVisual(topic.slug);
  const href = `${PATHS.CONSULTANTS.ROOT}?topic=${encodeURIComponent(topic.slug)}`;
  const cardStyle: TopicCardStyle = {
    "--topic-accent": accent,
    "--topic-tint": tint,
  };

  return (
    <Link href={href} className={styles.card} style={cardStyle}>
      <div className={styles.cardTop}>
        <span className={styles.iconWrap} aria-hidden="true">
          <Icon className={styles.icon} size={22} strokeWidth={1.75} />
        </span>
        <ArrowUpRight
          className={styles.arrow}
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>

      <div className={styles.cardBody}>
        <Text component="h3" className={styles.cardTitle}>
          {topic.title}
        </Text>
        {topic.description && (
          <Text className={styles.cardDesc} lineClamp={2}>
            {topic.description}
          </Text>
        )}
      </div>
    </Link>
  );
}
