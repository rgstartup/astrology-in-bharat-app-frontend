import { Badge, Box } from "@mantine/core";
import { Sparkles } from "@repo/design/lucide";
import classes from "./expert-card.module.css";

interface PresenceBadgeProps {
  isOnline: boolean;
  isBusy: boolean;
}

/**
 * Displays live expert availability status using Mantine Badge tokens.
 */
export function PresenceBadge({ isOnline, isBusy }: PresenceBadgeProps) {
  if (isBusy) {
    return (
      <Badge
        size="sm"
        color="carrot"
        c="jet.9"
        variant="filled"
        leftSection={<Box className={classes.presenceDot} />}
      >
        In Consultation
      </Badge>
    );
  }

  if (isOnline) {
    return (
      <Badge
        size="sm"
        color="teal.7"
        variant="filled"
        leftSection={<Box className={classes.presenceDot} />}
      >
        Online Now
      </Badge>
    );
  }

  return (
    <Badge size="sm" color="gray" variant="light">
      Offline
    </Badge>
  );
}

/**
 * Displays a Top Rated badge for experts with rating >= 4.8.
 */
export function TopRatedBadge({ rating }: { rating?: number | null }) {
  if (!rating || rating < 4.8) {
    return null;
  }

  return (
    <Badge
      size="sm"
      color="jet.7"
      variant="filled"
      leftSection={<Sparkles className="w-3 h-3" />}
    >
      Top Rated
    </Badge>
  );
}
