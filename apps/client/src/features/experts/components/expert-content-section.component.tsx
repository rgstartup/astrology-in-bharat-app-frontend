"use client";

import { Paper, Tabs } from "@mantine/core";
import type { IExpert } from "@repo/lib";
import type { Review } from "@repo/lib/contracts/expert/reviews-api";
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
 * Five-tab consultant profile content section using Mantine Tabs.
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
          if (value) setActiveTab(value as ExpertTabKey);
        }}
        color="garnet"
        variant="default"
      >
        <Tabs.List className={classes.tabsList}>
          <Tabs.Tab value="about">About</Tabs.Tab>
          <Tabs.Tab value="experience">Experience</Tabs.Tab>
          <Tabs.Tab value="reviews">Reviews ({totalReviews})</Tabs.Tab>
          <Tabs.Tab value="gallery">Gallery ({galleryImages.length})</Tabs.Tab>
          <Tabs.Tab value="videos">Videos ({videoUrls.length})</Tabs.Tab>
        </Tabs.List>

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
