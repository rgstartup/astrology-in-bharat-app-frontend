"use client";

import { useState, useTransition } from "react";
import { notify } from "@/lib/notify";
import {
  ActionIcon,
  Box,
  Button,
  FileButton,
  Group,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm } from "@repo/design/mantine";
import {
  ExternalLink,
  Plus,
  Trash2,
  Upload,
  Video,
} from "@repo/design/lucide";
import { z } from "zod";
import { getErrorMessage } from "@repo/lib";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import {
  updatePortfolioApi,
  uploadPortfolioImageApi,
  uploadPortfolioVideoApi,
} from "../portfolio-media/api";
import classes from "./settings-sections.module.css";

const videoUrlSchema = z.object({
  url: z.string().trim().url("Enter a valid video URL (https://...)"),
});

type VideoUrlValues = z.infer<typeof videoUrlSchema>;

export interface PortfolioMediaSectionProps {
  initialAccount: ExpertAccount;
}

/**
 * Portfolio & Media settings using Mantine `useForm` + Zod validation for
 * video URL forms, hydrated from server-fetched ExpertAccount.
 */
export function PortfolioMediaSection({
  initialAccount,
}: PortfolioMediaSectionProps) {
  const raw = initialAccount as ExpertAccount & {
    gallery?: string[] | null;
    videos?: string[] | null;
    video?: string | null;
  };

  const [introVideo, setIntroVideo] = useState(
    () =>
      initialAccount.intro_video_media?.url ||
      initialAccount.intro_video ||
      raw.video ||
      "",
  );
  const [gallery, setGallery] = useState<string[]>(() =>
    Array.isArray(raw.gallery) ? raw.gallery.filter(Boolean) : [],
  );
  const [videos, setVideos] = useState<string[]>(() =>
    Array.isArray(raw.videos) ? raw.videos.filter(Boolean) : [],
  );
  const [isIntroPending, startIntroTransition] = useTransition();
  const [isPhotoPending, startPhotoTransition] = useTransition();
  const [isVideoPending, startVideoTransition] = useTransition();

  const introUrlForm = useForm<VideoUrlValues>({
    mode: "uncontrolled",
    initialValues: { url: "" },
    validate: schemaResolver(videoUrlSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  const featuredUrlForm = useForm<VideoUrlValues>({
    mode: "uncontrolled",
    initialValues: { url: "" },
    validate: schemaResolver(videoUrlSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  const savePortfolio = async (
    payload: { gallery?: string[]; videos?: string[]; video?: string },
    successMsg: string,
    onSuccess: () => void,
  ) => {
    const result = await updatePortfolioApi(payload);
    if (!result.ok) {
      notify.error(getErrorMessage(result.error) || "Failed to update portfolio");
      return;
    }
    onSuccess();
    notify.success(successMsg);
  };

  const handleUploadIntro = (file: File | null) => {
    if (!file) return;
    startIntroTransition(async () => {
      const uploadRes = await uploadPortfolioVideoApi(file);
      if (!uploadRes.ok || !uploadRes.data) {
        notify.error(getErrorMessage(uploadRes.error) || "Video upload failed");
        return;
      }
      const nextUrl = uploadRes.data.fileUrl || uploadRes.data.url || "";
      await savePortfolio({ video: nextUrl }, "Intro video updated", () =>
        setIntroVideo(nextUrl),
      );
    });
  };

  const handleSaveIntroUrl = (values: VideoUrlValues) => {
    startIntroTransition(async () => {
      await savePortfolio({ video: values.url }, "Intro video URL saved", () => {
        setIntroVideo(values.url);
        introUrlForm.reset();
      });
    });
  };

  const handleAddPhoto = (file: File | null) => {
    if (!file) return;
    startPhotoTransition(async () => {
      const uploadRes = await uploadPortfolioImageApi(file);
      if (!uploadRes.ok || !uploadRes.data) {
        notify.error(getErrorMessage(uploadRes.error) || "Image upload failed");
        return;
      }
      const nextGallery = [
        ...gallery,
        uploadRes.data.fileUrl || uploadRes.data.url || "",
      ].filter(Boolean);
      await savePortfolio({ gallery: nextGallery }, "Photo added to gallery", () =>
        setGallery(nextGallery),
      );
    });
  };

  const handleUploadFeaturedVideo = (file: File | null) => {
    if (!file) return;
    startVideoTransition(async () => {
      const uploadRes = await uploadPortfolioVideoApi(file);
      if (!uploadRes.ok || !uploadRes.data) {
        notify.error(getErrorMessage(uploadRes.error) || "Video upload failed");
        return;
      }
      const nextVideos = [
        ...videos,
        uploadRes.data.fileUrl || uploadRes.data.url || "",
      ].filter(Boolean);
      await savePortfolio({ videos: nextVideos }, "Video added to portfolio", () =>
        setVideos(nextVideos),
      );
    });
  };

  const handleAddVideoUrl = (values: VideoUrlValues) => {
    startVideoTransition(async () => {
      const nextVideos = [...videos, values.url];
      await savePortfolio({ videos: nextVideos }, "Video link added", () => {
        setVideos(nextVideos);
        featuredUrlForm.reset();
      });
    });
  };

  return (
    <Box className={classes.stack}>
      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box className={classes.sectionHeading}>
            <h2 className={classes.sectionTitle}>Introduction Video</h2>
            <p className={classes.sectionDesc}>
              A short video introducing yourself and your consultation approach (MP4 or WebM, max 50MB).
            </p>
          </Box>
          <Group gap="xs">
            <FileButton
              onChange={handleUploadIntro}
              accept="video/mp4,video/webm,video/quicktime"
            >
              {(props) => (
                <Button
                  {...props}
                  variant="default"
                  size="xs"
                  radius="md"
                  loading={isIntroPending}
                  leftSection={<Upload size={14} />}
                >
                  {introVideo ? "Replace video" : "Upload video"}
                </Button>
              )}
            </FileButton>
            {introVideo && (
              <Button
                variant="subtle"
                color="danger"
                size="xs"
                radius="md"
                disabled={isIntroPending}
                leftSection={<Trash2 size={14} />}
                onClick={() => {
                  startIntroTransition(async () => {
                    await savePortfolio({ video: "" }, "Intro video removed", () =>
                      setIntroVideo(""),
                    );
                  });
                }}
              >
                Remove
              </Button>
            )}
          </Group>
        </Box>

        <Box className={classes.introSplit}>
          {introVideo ? (
            <Box className={classes.videoPreviewWrap}>
              <video
                src={introVideo.trim()}
                controls
                className={classes.videoPlayer}
              />
            </Box>
          ) : (
            <Box className={classes.dropzone}>
              <Video
                size={24}
                strokeWidth={1.8}
                className={classes.dropzoneIcon}
                aria-hidden
              />
              <p className={classes.dropzoneTitle}>No introduction video yet</p>
              <p className={classes.dropzoneHint}>
                Upload a short clip or paste a hosted video URL.
              </p>
            </Box>
          )}

          <form
            onSubmit={introUrlForm.onSubmit(handleSaveIntroUrl)}
            className={classes.introControls}
          >
            <TextInput
              label="Video URL"
              description="Paste a direct MP4/WebM link to save instantly"
              placeholder="https://..."
              radius="md"
              key={introUrlForm.key("url")}
              {...introUrlForm.getInputProps("url")}
            />
            <Button
              type="submit"
              variant="light"
              color="orange"
              radius="md"
              fullWidth
              loading={isIntroPending}
            >
              Save URL
            </Button>
          </form>
        </Box>
      </Box>

      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box className={classes.sectionHeading}>
            <h2 className={classes.sectionTitle}>Photo Gallery</h2>
            <p className={classes.sectionDesc}>
              Show your workspace, events, or published appearances.
            </p>
          </Box>
          <FileButton
            onChange={handleAddPhoto}
            accept="image/png,image/jpeg,image/webp"
          >
            {(props) => (
              <Button
                {...props}
                variant="default"
                size="xs"
                radius="md"
                loading={isPhotoPending}
                leftSection={<Plus size={14} />}
              >
                Add photo
              </Button>
            )}
          </FileButton>
        </Box>

        <Box className={classes.mediaGrid}>
          {gallery.map((url, idx) => (
            <Box key={`${url}-${idx}`} className={classes.mediaTile}>
              <img
                src={url}
                alt={`Portfolio photo ${idx + 1}`}
                className={classes.mediaImg}
              />
              <button
                type="button"
                className={classes.mediaRemoveBtn}
                aria-label={`Remove photo ${idx + 1}`}
                onClick={() => {
                  startPhotoTransition(async () => {
                    const nextGallery = gallery.filter((_, i) => i !== idx);
                    await savePortfolio({ gallery: nextGallery }, "Photo removed", () =>
                      setGallery(nextGallery),
                    );
                  });
                }}
              >
                <Trash2 size={14} />
              </button>
            </Box>
          ))}

          <FileButton
            onChange={handleAddPhoto}
            accept="image/png,image/jpeg,image/webp"
          >
            {(props) => (
              <button
                {...props}
                type="button"
                className={classes.addTile}
                disabled={isPhotoPending}
              >
                <Plus size={20} strokeWidth={1.8} aria-hidden />
                <span>{isPhotoPending ? "Uploading..." : "Add photo"}</span>
              </button>
            )}
          </FileButton>
        </Box>
      </Box>

      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box className={classes.sectionHeading}>
            <h2 className={classes.sectionTitle}>Featured Videos</h2>
            <p className={classes.sectionDesc}>
              Add talks, workshops, or guidance videos to showcase on your profile.
            </p>
          </Box>
          <FileButton
            onChange={handleUploadFeaturedVideo}
            accept="video/mp4,video/webm,video/quicktime"
          >
            {(props) => (
              <Button
                {...props}
                variant="default"
                size="xs"
                radius="md"
                loading={isVideoPending}
                leftSection={<Upload size={14} />}
              >
                Upload video
              </Button>
            )}
          </FileButton>
        </Box>

        <form
          onSubmit={featuredUrlForm.onSubmit(handleAddVideoUrl)}
          className={classes.inlineAddRow}
        >
          <TextInput
            label="Add video URL"
            placeholder="https://youtube.com/... or direct video link"
            radius="md"
            className={classes.inlineAddInput}
            key={featuredUrlForm.key("url")}
            {...featuredUrlForm.getInputProps("url")}
          />
          <Button
            type="submit"
            color="orange"
            radius="md"
            loading={isVideoPending}
          >
            Add link
          </Button>
        </form>

        {videos.length === 0 ? (
          <Box className={classes.emptyState}>
            No featured videos added yet.
          </Box>
        ) : (
          <Box className={classes.rowList}>
            {videos.map((url, idx) => (
              <Box key={`${url}-${idx}`} className={classes.listRow}>
                <Box className={classes.listRowMain}>
                  <Box className={classes.rowIconTile} aria-hidden>
                    <Video size={16} strokeWidth={1.85} />
                  </Box>
                  <Box className={classes.rowText}>
                    <p className={classes.rowTitle}>Video {idx + 1}</p>
                    <p className={classes.rowSub}>{url}</p>
                  </Box>
                </Box>
                <Box className={classes.rowActions}>
                  <ActionIcon
                    component="a"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    variant="subtle"
                    color="stone"
                    radius="md"
                    aria-label={`Open video ${idx + 1}`}
                  >
                    <ExternalLink size={16} />
                  </ActionIcon>
                  <ActionIcon
                    variant="subtle"
                    color="danger"
                    radius="md"
                    aria-label={`Remove video ${idx + 1}`}
                    onClick={() => {
                      startVideoTransition(async () => {
                        const nextVideos = videos.filter((_, i) => i !== idx);
                        await savePortfolio(
                          { videos: nextVideos },
                          "Video removed",
                          () => setVideos(nextVideos),
                        );
                      });
                    }}
                  >
                    <Trash2 size={16} />
                  </ActionIcon>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
