"use client";

import { Box, Button, Paper, Stack, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { MessageSquare, Phone, ShieldCheck } from "@repo/design/lucide";
import type { IExpert } from "@repo/lib";
import classes from "./ExpertProfile.module.css";

interface ExpertBookingRailProps {
  expert: IExpert;
  isAvailable: boolean;
  isBusy: boolean;
  onChatClick: () => void;
  onCallClick: () => void;
}

interface ExpertPricingLike {
  price?: number | null;
  chat_price?: number | null;
  call_price?: number | null;
  pricing?: {
    chat_price?: number | null;
    call_price?: number | null;
  } | null;
  reservation_requirements?: {
    chat?: { price_per_minute?: number | null } | null;
    voice?: { price_per_minute?: number | null } | null;
  } | null;
}

function resolveChannelPrices(expert: ExpertPricingLike) {
  const basePrice = Number(expert.price ?? 0);
  const chatCandidate =
    expert.pricing?.chat_price ??
    expert.reservation_requirements?.chat?.price_per_minute ??
    expert.chat_price ??
    (basePrice > 0 ? basePrice : null);
  const callCandidate =
    expert.pricing?.call_price ??
    expert.reservation_requirements?.voice?.price_per_minute ??
    expert.call_price ??
    (basePrice > 0 ? basePrice : null);

  return {
    chatPrice: chatCandidate != null && chatCandidate > 0 ? chatCandidate : null,
    callPrice: callCandidate != null && callCandidate > 0 ? callCandidate : null,
  };
}

function RailStatus({
  isAvailable,
  isBusy,
}: {
  isAvailable: boolean;
  isBusy: boolean;
}) {
  if (isAvailable) {
    return (
      <span className={cx(classes.railStatusRow, classes.railStatusOnline)}>
        <span className={cx(classes.railStatusDot, classes.railDotOnline)} />
        <span>Available now for live consultation</span>
      </span>
    );
  }

  if (isBusy) {
    return (
      <span className={cx(classes.railStatusRow, classes.railStatusBusy)}>
        <span className={cx(classes.railStatusDot, classes.railDotBusy)} />
        <span>Currently in session</span>
      </span>
    );
  }

  return (
    <span className={cx(classes.railStatusRow, classes.railStatusOffline)}>
      <span className={cx(classes.railStatusDot, classes.railDotOffline)} />
      <span>Currently offline</span>
    </span>
  );
}

function PriceDisplay({ amount }: { amount: number | null }) {
  if (amount == null) {
    return (
      <Text size="sm" c="dimmed" fw={600}>
        Unavailable
      </Text>
    );
  }

  return (
    <Box>
      <span className={classes.priceAmount}>₹{amount}</span>
      <span className={classes.priceUnit}>/min</span>
    </Box>
  );
}

/**
 * High-contrast sticky desktop consultation booking rail for Chat and Audio Call.
 */
export function ExpertBookingRail({
  expert,
  isAvailable,
  isBusy,
  onChatClick,
  onCallClick,
}: ExpertBookingRailProps) {
  const { chatPrice, callPrice } = resolveChannelPrices(
    expert as unknown as ExpertPricingLike,
  );

  return (
    <Paper className={classes.bookingRail}>
      <Box className={classes.railHeader}>
        <Title order={2} size="h5" c="white">
          Start a Consultation
        </Title>
        <RailStatus isAvailable={isAvailable} isBusy={isBusy} />
      </Box>

      <Stack gap="md" className={classes.railBody}>
        <Stack gap="sm">
          <Box className={classes.channelBox}>
            <Stack gap={2}>
              <Text size="xs" c="dimmed" fw={600}>
                Chat Consultation
              </Text>
              <PriceDisplay amount={chatPrice} />
            </Stack>
            <Button
              variant="outline"
              color="aibMaroon"
              size="sm"
              disabled={chatPrice == null}
              leftSection={<MessageSquare size={15} />}
              onClick={onChatClick}
            >
              Chat
            </Button>
          </Box>

          <Box className={classes.channelBox}>
            <Stack gap={2}>
              <Text size="xs" c="dimmed" fw={600}>
                Audio Call
              </Text>
              <PriceDisplay amount={callPrice} />
            </Stack>
            <Button
              variant="filled"
              color="aibMaroon"
              size="sm"
              disabled={callPrice == null}
              leftSection={<Phone size={15} />}
              onClick={onCallClick}
            >
              Call
            </Button>
          </Box>
        </Stack>

        <Box className={classes.trustFooter}>
          <ShieldCheck size={15} color="var(--app-success, #26734d)" />
          <span>Private session · Transparent per-minute billing</span>
        </Box>
      </Stack>
    </Paper>
  );
}

/**
 * Persistent sticky bottom consultation bar for mobile viewports (`< lg`).
 */
export function MobileConsultationBar({
  expert,
  onChatClick,
  onCallClick,
}: Pick<ExpertBookingRailProps, "expert" | "onChatClick" | "onCallClick">) {
  const { chatPrice, callPrice } = resolveChannelPrices(
    expert as unknown as ExpertPricingLike,
  );

  return (
    <Box
      hiddenFrom="lg"
      className={classes.mobileStickyBar}
      role="region"
      aria-label="Quick consultation actions"
    >
      <Box className={classes.mobileStickyInner}>
        <Button
          variant="outline"
          color="aibMaroon"
          radius="md"
          disabled={chatPrice == null}
          leftSection={<MessageSquare size={16} />}
          onClick={onChatClick}
          className={classes.mobileCtaButton}
        >
          <span className={classes.mobileCtaContent}>
            <span>Chat</span>
            <span className={classes.mobileCtaRate}>
              {chatPrice != null ? `₹${chatPrice}/min` : "Unavailable"}
            </span>
          </span>
        </Button>

        <Button
          variant="filled"
          color="aibMaroon"
          radius="md"
          disabled={callPrice == null}
          leftSection={<Phone size={16} />}
          onClick={onCallClick}
          className={classes.mobileCtaButton}
        >
          <span className={classes.mobileCtaContent}>
            <span>Call</span>
            <span className={classes.mobileCtaRate}>
              {callPrice != null ? `₹${callPrice}/min` : "Unavailable"}
            </span>
          </span>
        </Button>
      </Box>
    </Box>
  );
}
