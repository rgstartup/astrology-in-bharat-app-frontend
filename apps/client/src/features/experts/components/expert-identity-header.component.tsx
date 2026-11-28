"use client";

import { ActionIcon, Avatar, Box, Button, Paper, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { Award, Globe, Heart, Play, Star } from "@repo/design/lucide";
import type { IExpert } from "@repo/lib";
import { useWishlist } from "@/hooks/useWishlist";
import { notify } from "@/lib/notify";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { extractPrimaryProfession } from "@/utils/expert-utils";
import { getProfileImageUrl } from "@/utils/image-utils";
import classes from "./ExpertProfile.module.css";

interface ExpertIdentityHeaderProps {
  expert: IExpert;
  isAvailable: boolean;
  isBusy: boolean;
  onVideoClick: (url: string) => void;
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

function PresenceStatus({
  isOnline,
  isBusy,
}: {
  isOnline: boolean;
  isBusy: boolean;
}) {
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

function RatingBadge({ rating }: { rating: number | null | undefined }) {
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
 * Editorial consultant identity header with portrait, presence, rating, and credentials.
 */
export function ExpertIdentityHeader({
  expert,
  isAvailable,
  isBusy,
  onVideoClick,
}: ExpertIdentityHeaderProps) {
  const { isAuthenticated } = useAuthStore();
  const { isExpertInWishlist } = useWishlistStore();
  const { toggleLike } = useWishlist();

  const expertId = expert.id ? String(expert.id) : "";
  const isLiked = expertId ? isExpertInWishlist(expertId) : false;
  const displayName = expert.name?.trim() || "Astrology Consultant";
  const profession = extractPrimaryProfession(expert, "Vedic Astrologer");
  const avatarUrl = getProfileImageUrl(expert.avatar, expert.name);

  const languagesDisplay = Array.isArray(expert.languages)
    ? expert.languages.join(", ")
    : expert.languages?.trim() || "Hindi, English";

  const expYears = expert.experience_in_years;
  const hasExperience = expYears != null && expYears > 0;
  const ratingRaw = (expert as { rating?: number | null; ratings?: number | null }).rating ??
    (expert as { ratings?: number | null }).ratings;

  const handleToggleFavourite = () => {
    if (!expertId) return;
    if (!isAuthenticated) {
      notify.error("Please login to save this consultant.");
      return;
    }
    toggleLike({ id: expertId, type: "expert", isLiked });
  };

  return (
    <Paper className={classes.cardSurface}>
      <Box className={classes.identityRow}>
        <Avatar
          src={avatarUrl || undefined}
          alt={displayName}
          size={96}
          radius="md"
          className={classes.avatar}
        >
          {getInitials(displayName)}
        </Avatar>

        <Box className={classes.identityBody}>
          <Box className={classes.nameRow}>
            <Title order={1} lineClamp={2} className={classes.name}>
              {displayName}
            </Title>

            <ActionIcon
              variant="subtle"
              radius="xl"
              size="lg"
              aria-label={isLiked ? "Remove from favourites" : "Save to favourites"}
              onClick={handleToggleFavourite}
              className={classes.heartButton}
            >
              <Heart
                className={cx(classes.heartIcon, isLiked && classes.heartIconLiked)}
              />
            </ActionIcon>
          </Box>

          <Text className={classes.profession}>{profession}</Text>

          <Box className={classes.metaInline}>
            <PresenceStatus isOnline={isAvailable} isBusy={isBusy} />
            <span className={classes.metaDivider} aria-hidden="true" />
            <RatingBadge rating={ratingRaw} />
            {expert.video ? (
              <>
                <span className={classes.metaDivider} aria-hidden="true" />
                <Button
                  variant="subtle"
                  color="garnet"
                  size="compact-xs"
                  leftSection={<Play size={12} />}
                  onClick={() => onVideoClick(expert.video!)}
                >
                  Intro Video
                </Button>
              </>
            ) : null}
          </Box>
        </Box>
      </Box>

      <Box className={classes.credentialsRow}>
        <span className={classes.credentialItem}>
          <Award className={classes.credentialIcon} />
          {hasExperience ? (
            <span>
              <span className={classes.credentialStrong}>{expYears} yrs</span>{" "}
              experience
            </span>
          ) : (
            <span>Experienced</span>
          )}
        </span>

        <span className={classes.credentialItem}>
          <Globe className={classes.credentialIcon} />
          <span>{languagesDisplay}</span>
        </span>
      </Box>
    </Paper>
  );
}
