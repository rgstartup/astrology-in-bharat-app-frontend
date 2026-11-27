"use client";

import React from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import {
  Star,
  MessageSquare,
  Phone,
  Video,
  Heart,
  ShieldCheck,
  Globe,
  Sparkles,
  Award,
} from "@repo/design/lucide";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useWishlist } from "@/hooks/useWishlist";
import { isVideoConsultationEnabled } from "@/lib/feature-flags";
import { notify } from "@/lib/notify";
import type { ExpertListingItem } from "@repo/lib/contracts/index";
import { useExpertPresence } from "@/hooks/useExpertPresence";
import { toExpertStatus } from "@/realtime/types/presence";
import { requestConsultationPrep } from "@/features/consultation-prep";
import { useTranslations } from "next-intl";
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import classes from "./ExploreExpertCard.module.css";

interface ExploreExpertCardProps {
  expert: ExpertListingItem;
}

function getInitials(name?: string | null): string {
  if (!name) return "EX";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  const second = parts[1];
  if (!first) return "EX";
  if (!second) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase();
}

function PresenceBadge({
  isOnline,
  isBusy,
}: {
  isOnline: boolean;
  isBusy: boolean;
}) {
  if (isBusy) {
    return (
      <Badge
        size="sm"
        color="teal"
        variant="filled"
        leftSection={
          <Box className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        }
      >
        In Consultation
      </Badge>
    );
  }
  if (isOnline) {
    return (
      <Badge
        size="sm"
        color="emerald"
        variant="filled"
        leftSection={
          <Box className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        }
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

function TopRatedBadge({ rating }: { rating?: number | null }) {
  if (!rating || rating < 4.8) return null;
  return (
    <Badge
      size="sm"
      color="dark"
      variant="filled"
      leftSection={<Sparkles className="size-3" />}
    >
      Top Rated
    </Badge>
  );
}

function VideoConsultButton({
  price,
  onClick,
}: {
  price: number;
  onClick: (e: React.MouseEvent) => void;
}) {
  if (!isVideoConsultationEnabled()) return null;
  return (
    <Button
      size="sm"
      radius="md"
      variant="filled"
      onClick={onClick}
      className={`${classes.ctaButton} ${classes.videoButton}`}
    >
      <Stack gap={2} align="center">
        <span className={classes.ctaLabelRow}>
          <Video className="size-3.5" />
          <span>Video</span>
        </span>
        <span className={classes.videoPrice}>₹{price}/min</span>
      </Stack>
    </Button>
  );
}

/**
 * Displays a verified astrologer summary card with presence, specializations,
 * rating, and direct Chat/Call consultation triggers.
 *
 * @param props - ExploreExpertCardProps containing the ExpertListingItem.
 * @returns Mantine Card component for the consultant directory and home slider.
 */
export function ExploreExpertCard({ expert }: ExploreExpertCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const tChat = useTranslations("Chat.page");
  const { isAuthenticated } = useAuthStore();
  const { isExpertInWishlist } = useWishlistStore();
  const { toggleLike } = useWishlist();

  const expertId = expert.id;
  const isLiked = expertId ? isExpertInWishlist(expertId) : false;

  const chatPrice =
    expert.pricing?.chat_price ??
    expert.reservation_requirements?.chat?.price_per_minute ??
    25;
  const callPrice =
    expert.pricing?.call_price ??
    expert.reservation_requirements?.voice?.price_per_minute ??
    30;
  const videoPrice = expert.pricing?.video_call_price ?? chatPrice * 2;

  const specTitles = (expert.specializations ?? [])
    .map((s) => s.title)
    .filter(Boolean);
  const specializationsList =
    specTitles.length > 0 ? specTitles : ["Vedic Astrology"];

  const languagesDisplay = expert.languages || "Hindi, English";

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      notify.error("Please login to like this expert.");
      return;
    }

    toggleLike({ id: String(expertId), type: "expert", isLiked });
  };

  const handleConsult = (
    e: React.MouseEvent,
    mode: "chat" | "voice" | "video",
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!expertId) {
      notify.error("Expert profile not found.");
      return;
    }

    requestConsultationPrep(
      String(expertId),
      {
        isAuthenticated,
        pathname,
        push: (url) => router.push(url),
        loginTitle: tChat("toastLogin"),
        loginActionLabel: tChat("loginNow"),
      },
      mode,
    );
  };

  const { isOnline, isBusy } = useExpertPresence(Number(expert.id), {
    initialStatus: toExpertStatus(
      expert.isAvailableForConsultation ??
        expert.status ??
        expert.is_available,
    ),
  });

  const actionCols = isVideoConsultationEnabled() ? 3 : 2;
  const ratingValue = expert.rating ? Number(expert.rating).toFixed(1) : "4.9";
  const displayName = expert.name || "Astrology Expert";

  return (
    <Card padding={0} className={classes.card}>
      {/* Top Banner Strip */}
      <Box className={classes.banner}>
        <Group gap={6} wrap="wrap">
          <PresenceBadge isOnline={isOnline} isBusy={isBusy} />
          <TopRatedBadge rating={expert.rating} />
        </Group>

        <ActionIcon
          size="md"
          radius="xl"
          variant="default"
          onClick={handleLike}
          className={classes.likeButton}
          aria-label={isLiked ? "Unlike" : "Like guru"}
          title={isLiked ? "Unlike" : "Like guru"}
        >
          <Heart
            className={
              isLiked ? "size-4 fill-red-500 text-red-500" : "size-4"
            }
          />
        </ActionIcon>
      </Box>

      {/* Card Body */}
      <Link href={`/consultants/${expertId}`} className={classes.bodyLink}>
        <Stack gap="xs">
          {/* Avatar & Rating */}
          <Group justify="space-between" className={classes.avatarRow}>
            <Box className={classes.avatarWrap}>
              <Avatar
                src={expert.avatar || undefined}
                size={72}
                radius="md"
                alt={displayName}
                className={classes.avatar}
              >
                {getInitials(expert.name)}
              </Avatar>
              <Box className={classes.verifiedBadge}>
                <ShieldCheck className="size-3.5" />
              </Box>
            </Box>

            <Badge
              size="md"
              radius="md"
              variant="default"
              className={classes.ratingPill}
              leftSection={
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
              }
            >
              {ratingValue}
            </Badge>
          </Group>

          {/* Expert Name */}
          <Title order={5} className={classes.expertName} lineClamp={1}>
            {displayName}
          </Title>

          {/* Top Specializations */}
          <Group gap={6} wrap="wrap">
            {specializationsList.slice(0, 2).map((spec) => (
              <Badge key={spec} size="sm" variant="light" color="gray" radius="sm">
                {spec}
              </Badge>
            ))}
          </Group>

          {/* Experience & Languages Info Row */}
          <Group
            justify="space-between"
            wrap="nowrap"
            gap="xs"
            className={classes.metaRow}
          >
            <Group gap={5} wrap="nowrap" className="shrink-0">
              <Award className="size-3.5 text-slate-500 shrink-0" />
              <Text size="xs" fw={600} c="dark">
                {expert.experience_in_years || 5}+ yrs
              </Text>
            </Group>
            <Group gap={5} wrap="nowrap" className="min-w-0">
              <Globe className="size-3.5 text-slate-400 shrink-0" />
              <Text size="xs" c="dimmed" truncate="end">
                {languagesDisplay}
              </Text>
            </Group>
          </Group>
        </Stack>
      </Link>

      {/* Card Footer: Pricing & Action Buttons */}
      <Box className={classes.footer}>
        <Group justify="space-between" align="center" mb="xs">
          <Stack gap={0}>
            <Text className={classes.startsAtLabel}>
              Consultation Starts At
            </Text>
            <Group gap={2} align="baseline">
              <Text className={classes.startsAtPrice}>₹{chatPrice}</Text>
              <Text size="xs" c="dimmed" fw={500}>
                /min
              </Text>
            </Group>
          </Stack>

          <Link
            href={`/consultants/${expertId}`}
            className={classes.viewProfileLink}
          >
            View Profile →
          </Link>
        </Group>

        <SimpleGrid cols={actionCols} spacing="xs">
          <Button
            size="sm"
            variant="outline"
            radius="md"
            onClick={(e) => handleConsult(e, "chat")}
            className={`${classes.ctaButton} ${classes.chatButton}`}
          >
            <Stack gap={2} align="center">
              <span className={classes.ctaLabelRow}>
                <MessageSquare className="size-3.5" />
                <span>Chat</span>
              </span>
              <span className={classes.ctaPrice}>₹{chatPrice}/min</span>
            </Stack>
          </Button>

          <Button
            size="sm"
            variant="outline"
            radius="md"
            onClick={(e) => handleConsult(e, "voice")}
            className={`${classes.ctaButton} ${classes.callButton}`}
          >
            <Stack gap={2} align="center">
              <span className={classes.ctaLabelRow}>
                <Phone className="size-3.5" />
                <span>Call</span>
              </span>
              <span className={classes.ctaPrice}>₹{callPrice}/min</span>
            </Stack>
          </Button>

          <VideoConsultButton
            price={videoPrice}
            onClick={(e) => handleConsult(e, "video")}
          />
        </SimpleGrid>
      </Box>
    </Card>
  );
}
