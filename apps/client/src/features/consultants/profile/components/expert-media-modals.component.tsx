"use client";

import Image from "next/image";
import { AspectRatio, Box, Modal, Text } from "@mantine/core";
import { getYoutubeEmbedUrl, getYoutubeId } from "@/utils/video-utils";

interface ExpertMediaModalsProps {
  expertName: string;
  selectedVideo: string | null;
  setSelectedVideo: (url: string | null) => void;
  selectedImage: string | null;
  setSelectedImage: (url: string | null) => void;
}

/**
 * Lightbox modals for consultant introduction/advisory videos and gallery photos.
 */
export default function ExpertMediaModals({
  expertName,
  selectedVideo,
  setSelectedVideo,
  selectedImage,
  setSelectedImage,
}: ExpertMediaModalsProps) {
  const youtubeId = selectedVideo ? getYoutubeId(selectedVideo) : null;

  return (
    <>
      <Modal
        opened={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        title={`Video — ${expertName}`}
        size="xl"
        centered
        radius="md"
      >
        {selectedVideo ? (
          <AspectRatio ratio={16 / 9}>
            {youtubeId ? (
              <iframe
                src={`${getYoutubeEmbedUrl(selectedVideo)}?autoplay=1`}
                title={`${expertName} video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 0, width: "100%", height: "100%" }}
              />
            ) : (
              <video
                src={selectedVideo}
                controls
                autoPlay
                controlsList="nodownload"
                style={{ width: "100%", height: "100%", backgroundColor: "#000" }}
              >
                Your browser does not support the video tag.
              </video>
            )}
          </AspectRatio>
        ) : (
          <Text size="sm" c="dimmed">
            Video unavailable.
          </Text>
        )}
      </Modal>

      <Modal
        opened={Boolean(selectedImage)}
        onClose={() => setSelectedImage(null)}
        title={expertName}
        size="lg"
        centered
        radius="md"
      >
        {selectedImage ? (
          <Box style={{ position: "relative", width: "100%", height: "65vh" }}>
            <Image
              src={selectedImage}
              alt={`${expertName} gallery preview`}
              fill
              sizes="90vw"
              style={{ objectFit: "contain" }}
            />
          </Box>
        ) : null}
      </Modal>
    </>
  );
}
