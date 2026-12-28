"use client";

import type { MouseEvent } from "react";
import { ActionIcon, Avatar, Box, Card, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { ArrowRight, Award, Globe, Heart, Star } from "@repo/design/lucide";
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
import { PresenceBadge } from "./expert-card-badges";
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

function formatPriceAmount(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) {
    return "—";
  }
  return `₹${value}`;
}

function RatingDisplay({ rating }: { rating: number | null | undefined }) {
  if (rating == null || Number(rating) <= 0) {
    return <span className={classes.ratingMuted}>New</span>;
  }

  return (
    <span className={classes.ratingRow}>
      <Star className={classes.starIcon} />
      <span>{Number(rating).toFixed(1)}</span>
    </span>
  );
}

/**
 * Shared consultant listing card following Identity → Credentials → Pricing → Actions hierarchy.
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

  const rawChatPrice =
    expert.pricing?.chat_price ??
    expert.reservation_requirements?.chat?.price_per_minute;
  const rawCallPrice =
    expert.pricing?.call_price ??
    expert.reservation_requirements?.voice?.price_per_minute;

  const chatAmount = formatPriceAmount(rawChatPrice);
  const callAmount = formatPriceAmount(rawCallPrice);
  const hasChatPrice = rawChatPrice != null && !Number.isNaN(rawChatPrice);
  const hasCallPrice = rawCallPrice != null && !Number.isNaN(rawCallPrice);

  const specTitles = (expert.specializations ?? [])
    .map((s) => s.title)
    .filter(Boolean);
  const specializationsDisplay =
    specTitles.length > 0
      ? specTitles.slice(0, 2).join(" · ")
      : "Vedic Astrology";

  const languagesDisplay = expert.languages?.trim() || "Hindi, English";
  const experienceYears = expert.experience_in_years;
  const hasExperience = experienceYears != null && experienceYears > 0;
  const displayName = expert.name?.trim() || "Astrology Expert";
  const likeLabel = isLiked ? "Remove from favourites" : "Save to favourites";

  const { isOnline, isBusy } = useExpertPresence(Number(expert.id), {
    initialStatus: toExpertStatus(
      expert.isAvailableForConsultation ?? expert.status ?? expert.is_available,
    ),
  });

  const handleLike = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      notify.error("Please login to save this consultant.");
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
      {/* A. Identity: Avatar + Name/Favourite + Specialization + Availability/Rating */}
      <Box className={classes.identitySection}>
        <Avatar
          src={expert.avatar ?? undefined}
          alt={displayName}
          size={68}
          radius="xl"
          className={classes.avatar}
        >
          {getInitials(expert.name)}
        </Avatar>

        <Box className={classes.identityBody}>
          <Box className={classes.nameRow}>
            <Link
              href={`/consultants/${expert.id}`}
              className={classes.nameLink}
            >
              <Title order={3} lineClamp={1} className={classes.name}>
                {displayName}
              </Title>
            </Link>

            <ActionIcon
              variant="subtle"
              radius="xl"
              size="md"
              onClick={handleLike}
              aria-label={likeLabel}
              className={classes.heartButton}
            >
              <Heart
                className={cx(
                  classes.heartIcon,
                  isLiked && classes.heartIconLiked,
                )}
              />
            </ActionIcon>
          </Box>

          <Text lineClamp={1} className={classes.specialization}>
            {specializationsDisplay}
          </Text>

          <Box className={classes.statusRatingRow}>
            <PresenceBadge isOnline={isOnline} isBusy={isBusy} />
            <span className={classes.statusDivider} aria-hidden="true" />
            <RatingDisplay rating={expert.rating} />
          </Box>
        </Box>
      </Box>

      {/* B. Credentials: Experience | Languages */}
      <Box className={classes.credentialsSection}>
        <Box
          className={cx(classes.credentialGroup, classes.credentialExperience)}
        >
          <Award className={classes.credentialIcon} />
          {hasExperience ? (
            <span>
              <span className={classes.credentialValue}>
                {experienceYears} yrs
              </span>{" "}
              exp
            </span>
          ) : (
            <span>Experienced</span>
          )}
        </Box>

        <span className={classes.credentialDivider} aria-hidden="true" />

        <Box
          className={cx(classes.credentialGroup, classes.credentialLanguages)}
        >
          <Globe className={classes.credentialIcon} />
          <span>{languagesDisplay}</span>
        </Box>
      </Box>

      {/* C. Pricing: Chat & Call rates + View Profile */}
      <Box className={classes.pricingSection}>
        <Box className={classes.pricingBox}>
          <Box className={classes.pricingPairs}>
            <Box className={classes.priceGroup}>
              <span className={classes.priceLabel}>Chat</span>
              <span className={classes.priceValueRow}>
                <span className={classes.priceAmount}>{chatAmount}</span>
                {hasChatPrice ? (
                  <span className={classes.priceUnit}>/min</span>
                ) : null}
              </span>
            </Box>

            <span className={classes.pricingDivider} aria-hidden="true" />

            <Box className={classes.priceGroup}>
              <span className={classes.priceLabel}>Call</span>
              <span className={classes.priceValueRow}>
                <span className={classes.priceAmount}>{callAmount}</span>
                {hasCallPrice ? (
                  <span className={classes.priceUnit}>/min</span>
                ) : null}
              </span>
            </Box>
          </Box>

          <Link
            href={`/consultants/${expert.id}`}
            className={classes.profileLink}
          >
            <span>View Profile</span>
            <ArrowRight size={13} />
          </Link>
        </Box>
      </Box>

      {/* D. Actions: Chat (outline) & Call (filled aibMaroon) */}
      <ExpertCardActions onConsult={handleConsult} />
    </Card>
  );
}
