import { cx } from "@repo/design/cn";
import classes from "./expert-card.module.css";

interface PresenceBadgeProps {
  isOnline: boolean;
  isBusy: boolean;
}

/**
 * Calm inline presence indicator for online, busy, and offline consultant states.
 */
export function PresenceBadge({ isOnline, isBusy }: PresenceBadgeProps) {
  if (isOnline) {
    return (
      <span className={cx(classes.presenceRow, classes.presenceOnline)}>
        <span className={cx(classes.presenceDot, classes.dotOnline)} />
        <span>Online</span>
      </span>
    );
  }

  if (isBusy) {
    return (
      <span className={cx(classes.presenceRow, classes.presenceBusy)}>
        <span className={cx(classes.presenceDot, classes.dotBusy)} />
        <span>Busy</span>
      </span>
    );
  }

  return (
    <span className={cx(classes.presenceRow, classes.presenceOffline)}>
      <span className={cx(classes.presenceDot, classes.dotOffline)} />
      <span>Offline</span>
    </span>
  );
}
