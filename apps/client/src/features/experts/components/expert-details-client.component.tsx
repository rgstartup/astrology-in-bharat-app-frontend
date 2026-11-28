"use client";

import { useEffect } from "react";
import { Box, Container, LoadingOverlay, Stack } from "@mantine/core";
import type { IExpert } from "@repo/lib";
import pageClasses from "@/app/[locale]/(public)/consultants/[id]/ConsultantProfilePage.module.css";
import { useConsultantBreadcrumbStore } from "@/store/consultantBreadcrumbStore";
import { useExpertDetails } from "../hooks/use-expert-details";
import { ExpertBookingRail } from "./expert-booking-rail.component";
import ExpertContentSection from "./expert-content-section.component";
import { ExpertIdentityHeader } from "./expert-identity-header.component";
import ExpertMediaModals from "./expert-media-modals.component";

interface ExpertWithUserRef {
  userId?: string | number;
  user_id?: string | number;
  user?: { id?: string | number };
}

/**
 * Client orchestrator for `/consultants/[id]` with an 8/4 editorial profile and sticky booking rail.
 */
export default function ExpertDetailsClient({ expert }: { expert: IExpert }) {
  const setConsultantName = useConsultantBreadcrumbStore(
    (s) => s.setConsultantName,
  );
  const expertName = expert.name || "Astrologer";

  useEffect(() => {
    if (expertName) {
      setConsultantName(expertName);
    }
    return () => {
      setConsultantName(null);
    };
  }, [expertName, setConsultantName]);

  const userRef = expert as unknown as ExpertWithUserRef;
  const expertUserId = userRef.userId || userRef.user_id || userRef.user?.id || "";

  const {
    selectedVideo,
    setSelectedVideo,
    selectedImage,
    setSelectedImage,
    activeTab,
    setActiveTab,
    reviews,
    loadingReviews,
    totalReviews,
    handleChatClick,
    handleCallClick,
    isAvailable,
    isBusy,
    isNavigating,
  } = useExpertDetails(
    String(expert.id!),
    String(expertUserId),
    Boolean(
      expert.isAvailableForConsultation ??
        (expert.status === "online" || expert.is_available),
    ),
    Boolean(expert.is_busy ?? expert.status === "busy"),
  );

  return (
    <Box pos="relative">
      <LoadingOverlay
        visible={isNavigating}
        zIndex={1000}
        overlayProps={{ radius: "sm", blur: 2 }}
      />

      <Container
        size={1320}
        px={{ base: "md", md: "xl" }}
        className={pageClasses.contentContainer}
      >
        <Box className={pageClasses.profileGrid}>
          <Stack gap="lg">
            <ExpertIdentityHeader
              expert={expert}
              isAvailable={isAvailable}
              isBusy={isBusy}
              onVideoClick={(url) => setSelectedVideo(url)}
            />

            <Box hiddenFrom="lg">
              <ExpertBookingRail
                expert={expert}
                isAvailable={isAvailable}
                isBusy={isBusy}
                onChatClick={handleChatClick}
                onCallClick={handleCallClick}
              />
            </Box>

            <ExpertContentSection
              expert={expert}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              reviews={reviews}
              loadingReviews={loadingReviews}
              totalReviews={totalReviews}
              onImageClick={(url) => setSelectedImage(url)}
              onVideoClick={(url) => setSelectedVideo(url)}
            />
          </Stack>

          <Box visibleFrom="lg">
            <ExpertBookingRail
              expert={expert}
              isAvailable={isAvailable}
              isBusy={isBusy}
              onChatClick={handleChatClick}
              onCallClick={handleCallClick}
            />
          </Box>
        </Box>
      </Container>

      <ExpertMediaModals
        expertName={expertName}
        selectedVideo={selectedVideo}
        setSelectedVideo={setSelectedVideo}
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
      />
    </Box>
  );
}
