"use client";

import Image from "next/image";
import { AspectRatio, Box, SimpleGrid, Stack, Text } from "@mantine/core";
import { Image as ImageIcon, Play, Video as VideoIcon } from "@repo/design/lucide";
import { getYoutubeId } from "@/utils/video-utils";
import classes from "../ExpertProfile.module.css";

interface ExpertGalleryTabProps {
  images: string[];
  onImageClick: (url: string) => void;
}

/**
 * Gallery tab displaying consultant photos with lightbox trigger and empty state.
 */
export function ExpertGalleryTab({
  images,
  onImageClick,
}: ExpertGalleryTabProps) {
  if (images.length === 0) {
    return (
      <Stack align="center" gap="xs" className={classes.emptyState}>
        <ImageIcon size={28} color="var(--app-text-muted)" />
        <Text size="sm" fw={600}>
          No gallery photos yet
        </Text>
        <Text size="xs" c="dimmed">
          Photos shared by this consultant will appear here.
        </Text>
      </Stack>
    );
  }

  return (
    <SimpleGrid cols={{ base: 2, sm: 3 }} spacing="sm">
      {images.map((src, idx) => (
        <button
          key={`${src}-${idx}`}
          type="button"
          onClick={() => onImageClick(src)}
          className={classes.mediaThumbButton}
          aria-label={`View gallery photo ${idx + 1}`}
        >
          <AspectRatio ratio={1} className={classes.mediaThumb}>
            <Image
              src={src}
              alt={`Consultant gallery ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 240px"
              style={{ objectFit: "cover" }}
            />
          </AspectRatio>
        </button>
      ))}
    </SimpleGrid>
  );
}

interface ExpertVideosTabProps {
  videos: string[];
  onVideoClick: (url: string) => void;
}

/**
 * Videos tab displaying consultant intro and advisory clips with empty state.
 */
export function ExpertVideosTab({
  videos,
  onVideoClick,
}: ExpertVideosTabProps) {
  if (videos.length === 0) {
    return (
      <Stack align="center" gap="xs" className={classes.emptyState}>
        <VideoIcon size={28} color="var(--app-text-muted)" />
        <Text size="sm" fw={600}>
          No videos uploaded yet
        </Text>
        <Text size="xs" c="dimmed">
          Introduction and guidance videos will appear here when added.
        </Text>
      </Stack>
    );
  }

  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
      {videos.map((url, idx) => {
        const ytId = getYoutubeId(url);
        const thumbSrc = ytId
          ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
          : null;

        return (
          <button
            key={`${url}-${idx}`}
            type="button"
            onClick={() => onVideoClick(url)}
            className={classes.mediaThumbButton}
            aria-label={`Play video ${idx + 1}`}
          >
            <AspectRatio ratio={16 / 9} className={classes.mediaThumb}>
              {thumbSrc ? (
                <Image
                  src={thumbSrc}
                  alt={`Video ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <Box
                  style={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: "var(--app-surface-tertiary)",
                  }}
                />
              )}
              <Box
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(22, 37, 33, 0.28)",
                }}
              >
                <Box
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "9999px",
                    backgroundColor: "var(--app-primary)",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Play size={18} />
                </Box>
              </Box>
            </AspectRatio>
          </button>
        );
      })}
    </SimpleGrid>
  );
}
