"use client";

import { Box, Button, Paper, Stack, Text, Title } from "@mantine/core";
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

function getStatusNote(isAvailable: boolean, isBusy: boolean): string {
  if (isAvailable) return "Available now for live consultation";
  if (isBusy) return "Currently in session";
  return "Currently offline";
}

function PriceDisplay({ amount }: { amount: number | null }) {
  if (amount == null) {
    return (
      <Text size="sm" c="dimmed" fw={500}>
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
 * Sticky desktop / inline mobile consultation booking rail for Chat and Audio Call.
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
  const statusNote = getStatusNote(isAvailable, isBusy);

  return (
    <Paper className={classes.bookingRail}>
      <Stack gap="md">
        <Stack gap={2}>
          <Title order={2} size="h5">
            Start a Consultation
          </Title>
          <Text size="xs" c="dimmed">
            {statusNote}
          </Text>
        </Stack>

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
              color="garnet"
              size="sm"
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
              color="garnet"
              size="sm"
              leftSection={<Phone size={15} />}
              onClick={onCallClick}
            >
              Call
            </Button>
          </Box>
        </Stack>

        <Box className={classes.trustFooter}>
          <ShieldCheck size={15} color="var(--app-primary)" />
          <span>Private session · Transparent per-minute billing</span>
        </Box>
      </Stack>
    </Paper>
  );
}
