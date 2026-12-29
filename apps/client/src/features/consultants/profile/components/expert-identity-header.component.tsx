"use client";

import { ActionIcon, Avatar, Box, Button, Container, Text, Title } from "@mantine/core";
import { cx } from "@repo/design/cn";
import {
  Award,
  CheckCircle2,
  Circle,
  Clock,
  Globe,
  Heart,
  Play,
  ShieldCheck,
  Star,
} from "@repo/design/lucide";
import type { IExpert } from "@repo/lib";
import pageClasses from "@/app/[locale]/(public)/consultants/[id]/ConsultantProfilePage.module.css";
import { useWishlist } from "@/hooks/useWishlist";
import { notify } from "@/lib/notify";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import {
  extractPrimaryProfession,
  extractProfessionNames,
  extractSpecializationNames,
} from "@/utils/expert-utils";
import { getProfileImageUrl } from "@/utils/image-utils";
import classes from "./ExpertProfile.module.css";

interface ExpertIdentityHeaderProps {
  expert: IExpert;
  isAvailable: boolean;
  isBusy: boolean;
  totalReviews: number;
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
      <span className={cx(classes.presencePill, classes.presenceOnline)}>
        <CheckCircle2 size={14} />
        <span>Available now</span>
      </span>
    );
  }

  if (isBusy) {
    return (
      <span className={cx(classes.presencePill, classes.presenceBusy)}>
        <Clock size={14} />
        <span>In session</span>
      </span>
    );
  }

  return (
    <span className={cx(classes.presencePill, classes.presenceOffline)}>
      <Circle size={12} />
      <span>Offline</span>
    </span>
  );
}

function RatingSummary({
  rating,
  totalReviews,
}: {
  rating: number | null | undefined;
  totalReviews: number;
}) {
  if (rating == null || Number(rating) <= 0) {
    return <span className={classes.ratingMuted}>New consultant</span>;
  }

  return (
    <span className={classes.ratingRow}>
      <Star className={classes.starIcon} />
      <span>{Number(rating).toFixed(1)}</span>
      {totalReviews > 0 ? (
        <span className={classes.reviewCount}>
          ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
        </span>
      ) : null}
    </span>
  );
}

function CelestialHeroArc() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={classes.heroArc}
    >
      <circle cx="160" cy="160" r="140" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="160"
        cy="160"
        r="102"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle cx="160" cy="160" r="56" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Bold deep-aibMaroon editorial consultant identity header with three information levels.
 */
export function ExpertIdentityHeader({
  expert,
  isAvailable,
  isBusy,
  totalReviews,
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
  const ratingRaw =
    (expert as { rating?: number | null; ratings?: number | null }).rating ??
    (expert as { ratings?: number | null }).ratings;
  const isVerified = Boolean(
    (expert as { is_verified?: boolean; isVerified?: boolean }).is_verified ??
      (expert as { isVerified?: boolean }).isVerified,
  );

  const specializations = extractSpecializationNames(
    expert.specializations || expert.specialization || expert.expertise,
  );
  const disciplines = extractProfessionNames(expert);
  const expertiseItems = Array.from(
    new Set([...specializations, ...disciplines]),
  );

  const handleToggleFavourite = () => {
    if (!expertId) return;
    if (!isAuthenticated) {
      notify.error("Please login to save this consultant.");
      return;
    }
    toggleLike({ id: expertId, type: "expert", isLiked });
  };

  return (
    <Box component="header" className={pageClasses.heroBand}>
      <CelestialHeroArc />

      <Container
        size={1320}
        px={{ base: "md", md: "xl" }}
        className={classes.heroIdentity}
      >
        {/* Level 1: Primary Identity */}
        <Box className={classes.identityRow}>
          <Avatar
            src={avatarUrl || undefined}
            alt={displayName}
            size={120}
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
                aria-label={
                  isLiked ? "Remove from favourites" : "Save to favourites"
                }
                onClick={handleToggleFavourite}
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

            <Text className={classes.profession}>{profession}</Text>

            <Box className={classes.metaInline}>
              <PresenceStatus isOnline={isAvailable} isBusy={isBusy} />
              <RatingSummary rating={ratingRaw} totalReviews={totalReviews} />
              {expert.video ? (
                <Button
                  variant="outline"
                  size="compact-sm"
                  radius="xl"
                  leftSection={<Play size={12} />}
                  onClick={() => onVideoClick(expert.video!)}
                  className={classes.videoTrigger}
                >
                  Watch Intro
                </Button>
              ) : null}
            </Box>
          </Box>
        </Box>

        {/* Level 2: Credibility */}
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

          {isVerified ? (
            <span className={classes.credentialItem}>
              <ShieldCheck
                className={cx(
                  classes.credentialIcon,
                  classes.credentialIconVerified,
                )}
              />
              <span className={classes.credentialStrong}>
                Verified Consultant
              </span>
            </span>
          ) : null}
        </Box>

        {/* Level 3: Key Expertise */}
        {expertiseItems.length > 0 ? (
          <Box className={classes.expertiseRow}>
            <span className={classes.expertiseLabel}>Expertise</span>
            <Text className={classes.expertiseText}>
              {expertiseItems.join(" · ")}
            </Text>
          </Box>
        ) : null}
      </Container>
    </Box>
  );
}
