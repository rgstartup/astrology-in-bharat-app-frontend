"use client";

import { ActionIcon, Box, Paper, Tabs } from "@mantine/core";
import { cx } from "@repo/design/cn";
import { ChevronLeft, ChevronRight } from "@repo/design/lucide";
import type { IExpert } from "@repo/lib";
import type { Review } from "@repo/lib/contracts/expert/reviews-api";
import { useDraggableScroll } from "@/hooks/useDraggableScroll";
import { ExpertAboutTab } from "./expert-tabs/expert-about-tab.component";
import { ExpertExperienceTab } from "./expert-tabs/expert-experience-tab.component";
import {
  ExpertGalleryTab,
  ExpertVideosTab,
} from "./expert-tabs/expert-media-tab.component";
import { ExpertReviewsTab } from "./expert-tabs/expert-reviews-tab.component";
import classes from "./ExpertProfile.module.css";

export type ExpertTabKey =
  | "about"
  | "experience"
  | "reviews"
  | "gallery"
  | "videos";

interface ExpertContentSectionProps {
  expert: IExpert;
  activeTab: ExpertTabKey;
  setActiveTab: (tab: ExpertTabKey) => void;
  reviews: Review[];
  loadingReviews: boolean;
  totalReviews: number;
  onImageClick: (url: string) => void;
  onVideoClick: (url: string) => void;
}

/**
 * Five-tab consultant profile content section using Mantine Tabs with draggable scroller.
 */
export default function ExpertContentSection({
  expert,
  activeTab,
  setActiveTab,
  reviews,
  loadingReviews,
  totalReviews,
  onImageClick,
  onVideoClick,
}: ExpertContentSectionProps) {
  const {
    containerRef,
    canScrollLeft,
    canScrollRight,
    isDragging,
    handleScroll,
    onMouseDown,
    onMouseMove,
    onMouseUpOrLeave,
    wasDragged,
  } = useDraggableScroll<HTMLDivElement>();

  const galleryImages = Array.isArray(expert.gallery)
    ? expert.gallery.filter(Boolean)
    : [];
  const videoUrls =
    Array.isArray(expert.videos) && expert.videos.length > 0
      ? expert.videos.filter(Boolean)
      : expert.video
        ? [expert.video]
        : [];

  return (
    <Paper className={classes.cardSurface}>
      <Tabs
        value={activeTab}
        onChange={(value) => {
          if (value && !wasDragged()) setActiveTab(value as ExpertTabKey);
        }}
        color="aibMaroon"
        variant="default"
      >
        <Box className={classes.tabsHeaderWrap}>
          {canScrollLeft ? (
            <ActionIcon
              variant="subtle"
              size="sm"
              radius="xl"
              aria-label="Scroll tabs left"
              onClick={() => handleScroll("left")}
              className={classes.tabScrollBtn}
            >
              <ChevronLeft size={16} />
            </ActionIcon>
          ) : null}

          <Tabs.List
            ref={containerRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUpOrLeave}
            onMouseLeave={onMouseUpOrLeave}
            onClickCapture={(e) => {
              if (wasDragged()) e.stopPropagation();
            }}
            className={cx(
              classes.tabsList,
              isDragging && classes.tabsListDragging,
            )}
          >
            <Tabs.Tab value="about">About</Tabs.Tab>
            <Tabs.Tab value="experience">Experience</Tabs.Tab>
            <Tabs.Tab value="reviews">Reviews ({totalReviews})</Tabs.Tab>
            <Tabs.Tab value="gallery">Gallery ({galleryImages.length})</Tabs.Tab>
            <Tabs.Tab value="videos">Videos ({videoUrls.length})</Tabs.Tab>
          </Tabs.List>

          {canScrollRight ? (
            <ActionIcon
              variant="subtle"
              size="sm"
              radius="xl"
              aria-label="Scroll tabs right"
              onClick={() => handleScroll("right")}
              className={classes.tabScrollBtn}
            >
              <ChevronRight size={16} />
            </ActionIcon>
          ) : null}
        </Box>

        <Tabs.Panel value="about" className={classes.tabPanel}>
          <ExpertAboutTab expert={expert} />
        </Tabs.Panel>

        <Tabs.Panel value="experience" className={classes.tabPanel}>
          <ExpertExperienceTab expert={expert} />
        </Tabs.Panel>

        <Tabs.Panel value="reviews" className={classes.tabPanel}>
          <ExpertReviewsTab
            reviews={reviews}
            loadingReviews={loadingReviews}
          />
        </Tabs.Panel>

        <Tabs.Panel value="gallery" className={classes.tabPanel}>
          <ExpertGalleryTab
            images={galleryImages}
            onImageClick={onImageClick}
          />
        </Tabs.Panel>

        <Tabs.Panel value="videos" className={classes.tabPanel}>
          <ExpertVideosTab videos={videoUrls} onVideoClick={onVideoClick} />
        </Tabs.Panel>
      </Tabs>
    </Paper>
  );
}
