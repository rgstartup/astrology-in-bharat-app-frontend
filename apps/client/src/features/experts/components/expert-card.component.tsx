"use client";

import Image from "next/image";
import React, { useState } from "react";
import { AspectRatio, Badge, Button, Modal } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { useRouter, usePathname, Link } from "@/i18n/navigation";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuthStore } from "@/store/__authStore";
import { notify } from "@/lib/notify";
import { useWishlist } from "@/hooks/useWishlist";
import { ExpertCardProps } from "@/lib/types";
import { useHomeTranslations } from "@/i18n/useHomeTranslations";
import { useTranslations } from "next-intl";
import { getYoutubeId, getYoutubeEmbedUrl } from "@/utils/video-utils";
import { isVideoConsultationEnabled } from "@/lib/feature-flags";
import { PATHS } from "@repo/routes";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import { extractSpecializationNames } from "@/utils/expert-utils";
import { useExpertPresence } from "@/hooks/useExpertPresence";
import { toExpertStatus } from "@/realtime/types/presence";
import { requestConsultationPrep } from "@/features/consultation-prep";
import classes from "./ExpertCard.module.css";

function formatLikesCount(count: number) {
  if (count >= 1000) {
    return (count / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return String(count);
}

function ExpertImageHeader({
  image,
  name,
  isLiked,
  currentLikes,
  isAvailable,
  isBusy,
  onLike,
  onPlayVideo,
  t,
}: {
  image?: string;
  name?: string;
  isLiked: boolean;
  currentLikes: number;
  isAvailable: boolean;
  isBusy: boolean;
  onLike: (e: React.MouseEvent) => void;
  onPlayVideo: (e: React.MouseEvent) => void;
  t: any;
}) {
  const statusColor = isBusy ? "aibMaroon" : isAvailable ? "aibOrange" : "aibInk";
  const statusText = isBusy ? "Busy" : isAvailable ? t.expertCard.online : t.expertCard.offline;

  return (
    <div className="relative flex justify-center pt-8">
      <div className="absolute top-2 left-3 z-20 flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={onLike}
          aria-label={isLiked ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          className={cx(
            "w-[36px] h-[36px] flex items-center justify-center rounded-full cursor-pointer",
            classes.likeButton,
            isLiked && classes.likeButtonActive,
          )}
        >
          <i className={cx(isLiked ? "fa-solid" : "fa-regular", "fa-heart")} />
        </button>
        {currentLikes > 0 && (
          <span
            className={cx(
              "text-xs font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm",
              classes.likesCount,
            )}
          >
            {formatLikesCount(currentLikes)}
          </span>
        )}
      </div>

      <div className="absolute top-2 right-3 z-20">
        <Badge
          color={statusColor}
          variant="light"
          radius="xl"
          size="sm"
          leftSection={<i className="fa-solid fa-circle text-[7px]" />}
        >
          {statusText}
        </Badge>
      </div>

      <div className="relative w-[120px] h-[120px] mx-auto mt-1 mb-2">
        <Image
          src={image || "/images/dummy-expert.jpg"}
          alt={name || "Expert Profile"}
          fill
          sizes="120px"
          className={classes.avatarImage}
        />

        <button
          type="button"
          aria-label={`Play video of ${name}`}
          className={cx(
            "absolute top-[85%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-5xl cursor-pointer z-10 drop-shadow-lg",
            classes.playButton,
          )}
          onClick={onPlayVideo}
        >
          <i className="fa-solid fa-circle-play" />
        </button>
      </div>
    </div>
  );
}

function ExpertRatingStars({ ratings }: { ratings: number }) {
  if (ratings <= 0) {
    return (
      <div className="flex justify-center items-center text-center gap-1.5 pt-3 h-8">
        <Badge
          color="aibOrange"
          variant="light"
          radius="xl"
          size="sm"
          leftSection={<i className="fa-solid fa-star text-[10px]" />}
        >
          New Expert
        </Badge>
      </div>
    );
  }

  return (
    <div
      className="flex justify-center items-center text-center gap-1.5 pt-3 h-8"
      style={{ fontSize: "1.05rem" }}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const starIndex = i + 1;
        if (ratings >= starIndex) {
          return <i key={i} className={cx("fa-solid fa-star", classes.starFilled)} />;
        }
        if (ratings >= starIndex - 0.5) {
          return <i key={i} className={cx("fa-solid fa-star-half-stroke", classes.starFilled)} />;
        }
        return <i key={i} className={cx("fa-regular fa-star", classes.starEmpty)} />;
      })}
      <span className={cx("text-sm ml-2 font-medium", classes.mutedText)}>
        {ratings.toFixed(1)} / 5
      </span>
    </div>
  );
}

function ExpertActionButtons({
  name,
  chatPrice,
  callPrice,
  videoCallPrice,
  onChatClick,
  onCallClick,
  onVideoCallClick,
  t,
}: {
  name?: string;
  chatPrice: number;
  callPrice: number;
  videoCallPrice: number;
  onChatClick: (e: React.MouseEvent) => void;
  onCallClick: (e: React.MouseEvent) => void;
  onVideoCallClick: (e: React.MouseEvent) => void;
  t: any;
}) {
  return (
    <div className="px-2 pb-3 space-y-2 mt-auto">
      <div className="flex gap-1.5">
        <Button
          onClick={onChatClick}
          aria-label={`Start chat consultation with ${name}`}
          variant="filled"
          color="aibOrange"
          radius="xl"
          h="auto"
          py={8}
          px={8}
          className={cx("flex-1 min-w-0", classes.actionButton)}
        >
          <span className="flex items-center gap-1">
            <i className="fa-regular fa-comment-dots text-[10px] sm:text-sm" />
            <span className="text-[12px] sm:text-[14px] font-bold">{t.expertCard.chat}</span>
          </span>
          <span className="text-[9px] sm:text-[11px] font-semibold opacity-95 truncate w-full text-center px-1">
            {chatPrice > 0 ? `₹${chatPrice}${t.expertCard.perMin}` : "Free Chat"}
          </span>
        </Button>

        <Button
          onClick={onCallClick}
          aria-label={`Start audio call with ${name}`}
          variant="outline"
          color="aibOrange"
          radius="xl"
          h="auto"
          py={8}
          px={8}
          className={cx("flex-1 min-w-0", classes.actionButton)}
        >
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-phone-volume text-[10px] sm:text-sm" />
            <span className="text-[12px] sm:text-[14px] font-bold">{t.expertCard.call}</span>
          </span>
          <span className="text-[9px] sm:text-[11px] font-semibold opacity-95 truncate w-full text-center px-1">
            {callPrice > 0 ? `₹${callPrice}${t.expertCard.perMin}` : "Free Call"}
          </span>
        </Button>
      </div>

      {/* Video call button (feature-flagged) */}
      {isVideoConsultationEnabled() && (
        <Button
          onClick={onVideoCallClick}
          aria-label={`Start video call with ${name}`}
          variant="light"
          color="aibOrange"
          radius="xl"
          fullWidth
          h="auto"
          py={8}
          px={12}
        >
          <span className="flex items-center justify-center gap-1.5 w-full overflow-hidden">
            <i className="fa-solid fa-video text-[10px] sm:text-sm shrink-0" />
            <span className="text-[12px] sm:text-[14px] font-bold shrink-0">
              {t.expertCard.videoCall}
            </span>
            <span className="text-[9px] sm:text-[11px] font-semibold opacity-95 truncate">
              {videoCallPrice > 0 ? `₹${videoCallPrice}${t.expertCard.perMin}` : "(Online)"}
            </span>
          </span>
        </Button>
      )}
    </div>
  );
}

function ExpertVideoModal({
  opened,
  video,
  name,
  onClose,
  t,
}: {
  opened: boolean;
  video?: string;
  name?: string;
  onClose: () => void;
  t: any;
}) {
  const youtubeId = video ? getYoutubeId(video) : null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={t.expertCard.videoModalTitle.replace("{name}", name || "Expert")}
      size="xl"
      centered
      radius="md"
    >
      {video ? (
        <AspectRatio ratio={16 / 9}>
          {youtubeId ? (
            <iframe
              src={`${getYoutubeEmbedUrl(video)}?autoplay=1`}
              title={`${name || "Expert"} video`}
              className={classes.videoFrame}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={video} controls autoPlay className={classes.videoFrame} />
          )}
        </AspectRatio>
      ) : (
        <div className={cx("flex flex-col items-center justify-center p-6", classes.emptyVideoBox)}>
          <div
            className={cx(
              "flex items-center justify-center mb-5 relative",
              classes.emptyVideoIconWrap,
            )}
          >
            <i className={cx("fa-solid fa-video-slash text-3xl", classes.emptyVideoIcon)} />
          </div>
          <h4 className={cx("text-xl md:text-2xl font-black mb-2", classes.emptyVideoTitle)}>
            Intro Video Unavailable
          </h4>
          <p
            className={cx(
              "font-medium text-center max-w-sm px-6 leading-relaxed",
              classes.emptyVideoText,
            )}
          >
            Looks like <span className={cx("font-bold", classes.emptyVideoHighlight)}>{name}</span>{" "}
            hasn&apos;t uploaded an introductory video yet. Don&apos;t worry, you can still connect
            instantly via chat or call!
          </p>
        </div>
      )}
    </Modal>
  );
}

const ExpertCard: React.FC<ExpertCardProps> = ({ expertData, cardClassName = "" }) => {
  const { t } = useHomeTranslations();
  const {
    id,
    image,
    name,
    expertise,
    experience,
    languages,
    price = 0,
    chat_price,
    call_price,
    video_call_price,
    report_price,
    horoscope_price,
    video,
    ratings = 0,
    total_likes = 0,
    custom_services = [],
  } = expertData;

  const [show, setShow] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  React.useEffect(() => {
    return () => {
      document.body.style.cursor = "default";
    };
  }, []);

  const { isExpertInWishlist } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();
  const { toggleLike } = useWishlist();
  const router = useRouter();
  const tChat = useTranslations("Chat.page");
  const pathname = usePathname();

  const [currentLikes, setCurrentLikes] = useState(total_likes);

  React.useEffect(() => {
    setCurrentLikes(total_likes);
  }, [total_likes]);

  const { isAvailableForConsultation, isBusy } = useExpertPresence(Number(id), {
    initialStatus: toExpertStatus(
      expertData.isAvailableForConsultation ?? expertData.status ?? expertData.is_available,
    ),
  });
  const isAvailable = isAvailableForConsultation;
  const expertProfileId = id;
  const isLiked = expertProfileId ? isExpertInWishlist(expertProfileId as any) : false;

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      notify.error(
        <span>
          Please login to like this expert.{" "}
          <span className="underline font-black">Login now →</span>
        </span>,
        {
          onClick: () =>
            router.push(
              withCallbackUrl(PATHS.LOGIN, pathname === "/" ? "/#our-experts" : pathname),
            ),
          style: { cursor: "pointer" },
        },
      );
      return;
    }

    const newIsLiked = !isLiked;
    setCurrentLikes((prev) => (newIsLiked ? prev + 1 : Math.max(0, prev - 1)));
    toggleLike({ id: expertProfileId as any, type: "expert", isLiked });
  };

  const handleChatClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!expertProfileId) {
      notify.error("Expert details not found. Please try again.");
      return;
    }

    requestConsultationPrep(
      String(expertProfileId),
      {
        isAuthenticated,
        pathname,
        push: (url) => router.push(url),
        loginTitle: tChat("toastLogin"),
        loginActionLabel: tChat("loginNow"),
      },
      "chat",
    );
  };

  const handleCallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!expertProfileId) {
      notify.error("Expert details not found. Please try again.");
      return;
    }

    requestConsultationPrep(
      String(expertProfileId),
      {
        isAuthenticated,
        pathname,
        push: (url) => router.push(url),
        loginTitle: tChat("toastLogin"),
        loginActionLabel: tChat("loginNow"),
      },
      "voice",
    );
  };

  const handleVideoCallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!expertProfileId) {
      notify.error("Expert details not found. Please try again.");
      return;
    }

    requestConsultationPrep(
      String(expertProfileId),
      {
        isAuthenticated,
        pathname,
        push: (url) => router.push(url),
        loginTitle: tChat("toastLogin"),
        loginActionLabel: tChat("loginNow"),
      },
      "video",
    );
  };

  const customServicesList = Array.isArray(custom_services)
    ? custom_services.map((s: any) => s.name || s.title || s)
    : [];
  const extractedSpecs = extractSpecializationNames(
    (expertData as any).specializations || (expertData as any).specialization || expertise,
  );
  const allServices = [...extractedSpecs, ...customServicesList].filter(Boolean);

  const effectiveChatPrice = chat_price && chat_price > 0 ? chat_price : price > 0 ? price : 0;
  const effectiveCallPrice = call_price && call_price > 0 ? call_price : price > 0 ? price : 0;
  const effectiveVideoPrice =
    video_call_price && video_call_price > 0 ? video_call_price : price > 0 ? price * 2 : 0;

  return (
    <div className="w-full h-full">
      <div
        className={cx(
          "h-full flex flex-col p-3 text-center",
          classes.card,
          cardClassName,
          isNavigating && classes.cardNavigating,
        )}
      >
        <Link
          href={id ? `/expert/${id}` : "#"}
          className="no-underline hover:no-underline flex flex-col flex-1 relative"
          onClick={() => {
            setIsNavigating(true);
            document.body.style.cursor = "wait";
          }}
        >
          {isNavigating && (
            <div
              className={cx(
                "absolute inset-0 z-50 flex items-center justify-center",
                classes.navigatingOverlay,
              )}
            >
              <i className="fa-solid fa-spinner fa-spin text-3xl" />
            </div>
          )}

          <ExpertImageHeader
            image={image}
            name={name}
            isLiked={isLiked}
            currentLikes={currentLikes}
            isAvailable={isAvailable}
            isBusy={isBusy}
            onLike={handleLike}
            onPlayVideo={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShow(true);
            }}
            t={t}
          />

          <ExpertRatingStars ratings={ratings} />

          <div
            className={cx(
              "px-4 pt-2 pb-1 text-[18px] font-semibold truncate text-center",
              classes.expertName,
            )}
            title={name}
          >
            {name}
          </div>

          <div className="px-3 mt-1 mb-1 flex flex-wrap justify-center items-center gap-1 min-h-[28px]">
            {allServices.slice(0, 2).map((service, index) => (
              <Badge
                key={index}
                color="aibOrange"
                variant="filled"
                size="xs"
                radius="xl"
                maw={120}
                title={service}
              >
                {service}
              </Badge>
            ))}
            {allServices.length > 2 && (
              <Badge color="aibOrange" variant="light" size="xs" radius="xl">
                +{allServices.length - 2}
              </Badge>
            )}
          </div>

          <div
            className={cx(
              "px-2 my-1.5 text-[14px] flex items-center justify-center gap-1.5",
              classes.metaRow,
            )}
          >
            <strong>{t.expertCard.exp}</strong>
            <Badge color="aibOrange" variant="light" size="sm" radius="sm">
              {experience} {t.expertCard.years}
            </Badge>
          </div>

          <div
            className={cx(
              "px-2 my-1.5 text-[14px] flex items-center justify-center gap-1.5 w-full",
              classes.metaRow,
            )}
          >
            <strong>{t.expertCard.lang}</strong>
            <Badge
              color="aibInk"
              variant="light"
              size="sm"
              radius="sm"
              maw={160}
              title={languages}
              aria-label={`Languages: ${languages}`}
            >
              {languages}
            </Badge>
          </div>
        </Link>

        <ExpertActionButtons
          name={name}
          chatPrice={effectiveChatPrice}
          callPrice={effectiveCallPrice}
          videoCallPrice={effectiveVideoPrice}
          onChatClick={handleChatClick}
          onCallClick={handleCallClick}
          onVideoCallClick={handleVideoCallClick}
          t={t}
        />
      </div>

      <ExpertVideoModal
        opened={show}
        video={video}
        name={name}
        onClose={() => setShow(false)}
        t={t}
      />
    </div>
  );
};

export default ExpertCard;
