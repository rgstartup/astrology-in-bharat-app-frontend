import { Badge, Box, Stack, Text } from "@mantine/core";
import { cx } from "@repo/design/cn";
import type { ChaughadiyaPeriod, PeriodStatus } from "../types/chaughadiya";
import { getQualityMeta, type TimeFormatter } from "../utils/muhurat-helpers";
import classes from "./PeriodTile.module.css";

interface PeriodTileProps {
  period: ChaughadiyaPeriod;
  status: PeriodStatus;
  formatLocalTime: TimeFormatter;
}

function StatusNowBadge({ isCurrent }: { isCurrent: boolean }) {
  if (!isCurrent) return null;
  return (
    <Badge
      size="xs"
      color="red"
      variant="filled"
      radius="sm"
      className={classes.nowBadge}
    >
      NOW
    </Badge>
  );
}

export function PeriodTile({
  period,
  status,
  formatLocalTime,
}: PeriodTileProps) {
  const quality = getQualityMeta(period.type);
  const Icon = quality.icon;
  const isCurrent = status === "current";
  const isPast = status === "past";

  const startLabel = formatLocalTime(period.start.toISOString());
  const endLabel = formatLocalTime(period.end.toISOString());

  return (
    <Box
      className={cx(
        classes.tile,
        isCurrent && classes.tileCurrent,
        isPast && classes.tilePast,
      )}
      aria-current={isCurrent ? "time" : undefined}
      aria-label={`${period.name}, ${quality.ariaLabel}, ${startLabel} to ${endLabel}`}
    >
      <Box
        className={classes.iconBlock}
        style={{
          backgroundColor: isCurrent
            ? "var(--app-error-bg, rgba(180, 35, 24, 0.1))"
            : quality.bg,
          color: isCurrent
            ? "var(--app-error, #b42318)"
            : quality.color,
        }}
        aria-hidden="true"
      >
        <Icon size={34} strokeWidth={1.75} />
      </Box>

      <Stack gap={4} className={classes.content}>
        <div className={classes.headerRow}>
          <Text fw={700} size="sm" className={classes.name}>
            {period.name}
          </Text>
          <StatusNowBadge isCurrent={isCurrent} />
        </div>

        <span
          className={classes.tagChip}
          style={{
            color: quality.color,
            backgroundColor: quality.bg,
            borderColor: quality.border,
          }}
        >
          {quality.shortLabel}
        </span>

        <div className={classes.times}>
          <Text size="xs" className={classes.timeValue}>
            {startLabel}
          </Text>
          <Text size="xs" className={classes.timeValue}>
            {endLabel}
          </Text>
        </div>
      </Stack>
    </Box>
  );
}
