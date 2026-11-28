"use client";

import type { MouseEvent } from "react";
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Card,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { Award, Globe, Heart, ShieldCheck, Star } from "@repo/design/lucide";
import type { ExpertListingItem } from "@repo/lib/contracts/index";
import { useTranslations } from "next-intl";
import { requestConsultationPrep } from "@/features/consultation-prep";
import { useExpertPresence } from "@/hooks/useExpertPresence";
import { useWishlist } from "@/hooks/useWishlist";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { toExpertStatus } from "@/realtime/types/presence";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { ExpertCardActions } from "./expert-card-actions";
import { PresenceBadge, TopRatedBadge } from "./expert-card-badges";
import classes from "./expert-card.module.css";

export interface ExploreExpertCardProps {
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

/**
 * Shared expert summary card for both the home Featured Experts slider
 * and the `/consultants` directory grid.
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

  const specTitles = (expert.specializations ?? [])
    .map((s) => s.title)
    .filter(Boolean);
  const specializationsList =
    specTitles.length > 0 ? specTitles : ["Vedic Astrology"];

  const languagesDisplay = expert.languages || "Hindi, English";
  const ratingValue = expert.rating ? Number(expert.rating).toFixed(1) : "4.9";
  const displayName = expert.name || "Astrology Expert";
  const likeLabel = isLiked ? "Unlike" : "Like guru";
  const heartClass = isLiked ? "w-4 h-4 fill-red-600 text-red-600" : "w-4 h-4";

  const { isOnline, isBusy } = useExpertPresence(Number(expert.id), {
    initialStatus: toExpertStatus(
      expert.isAvailableForConsultation ??
        expert.status ??
        expert.is_available,
    ),
  });

  const handleLike = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      notify.error("Please login to like this expert.");
      return;
    }

    toggleLike({ id: String(expertId), type: "expert", isLiked });
  };

  const handleConsult = (e: MouseEvent, mode: "chat" | "voice") => {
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

  return (
    <Card padding={0} className={classes.card}>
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
          aria-label={likeLabel}
          title={likeLabel}
        >
          <Heart className={heartClass} />
        </ActionIcon>
      </Box>

      <Link href={`/consultants/${expertId}`} className={classes.bodyLink}>
        <Stack gap="xs">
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
                <ShieldCheck className="w-3.5 h-3.5" />
              </Box>
            </Box>

            <Badge
              size="md"
              radius="md"
              variant="default"
              className={classes.ratingPill}
              leftSection={
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              }
            >
              {ratingValue}
            </Badge>
          </Group>

          <Title order={5} className={classes.expertName} lineClamp={1}>
            {displayName}
          </Title>

          <Group gap={6} wrap="wrap">
            {specializationsList.slice(0, 2).map((spec) => (
              <Badge key={spec} size="sm" variant="light" color="gray" radius="sm">
                {spec}
              </Badge>
            ))}
          </Group>

          <Group
            justify="space-between"
            wrap="nowrap"
            gap="xs"
            className={classes.metaRow}
          >
            <Group gap={5} wrap="nowrap" style={{ flexShrink: 0 }}>
              <Award className="w-3.5 h-3.5 text-[#58665F]" />
              <Text fz="xs" fw={600} c="jet.7">
                {expert.experience_in_years || 5}+ yrs
              </Text>
            </Group>
            <Group gap={5} wrap="nowrap" miw={0}>
              <Globe className="w-3.5 h-3.5 text-[#7D8983] shrink-0" />
              <Text fz="xs" c="jet.4" truncate="end">
                {languagesDisplay}
              </Text>
            </Group>
          </Group>
        </Stack>
      </Link>

      <Box className={classes.footer}>
        <Group justify="space-between" align="center" mb="xs">
          <Stack gap={0}>
            <Text className={classes.startsAtLabel}>
              Consultation Starts At
            </Text>
            <Group gap={2} align="baseline">
              <Text className={classes.startsAtPrice}>₹{chatPrice}</Text>
              <Text fz="xs" c="jet.4" fw={500}>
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

        <ExpertCardActions
          chatPrice={chatPrice}
          callPrice={callPrice}
          onConsult={handleConsult}
        />
      </Box>
    </Card>
  );
}
