"use client";

import { useRef, useState } from "react";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Divider,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import {
  Award,
  FileText,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
  Video,
  X,
} from "@repo/design/lucide";
import { notifications } from "@repo/design/mantine";
import { getErrorMessage } from "@repo/lib";
import apiV2 from "@/api/apiV2";
import { uploadDocument, uploadVideo } from "@/lib/profile";
import sharedClasses from "../shared/onboarding-wizard.module.css";
import classes from "./documents-step.module.css";

interface UploadedMedia {
  id: string;
  url: string;
  kind: "image" | "video";
  name: string;
}

interface UploadedDoc {
  id: string;
  name: string;
  type: string;
  url: string;
  category: "certificate" | "other";
}

interface DocumentsStepProps {
  busy: boolean;
  onBack: () => void;
  onSkip: () => void;
  onSaved: () => void;
}

export function DocumentsStep({
  busy,
  onBack,
  onSkip,
  onSaved,
}: DocumentsStepProps) {
  const introInputRef = useRef<HTMLInputElement>(null);
  const mediaInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const [introVideo, setIntroVideo] = useState<{ url: string; name: string } | null>(null);
  const [mediaItems, setMediaItems] = useState<UploadedMedia[]>([]);
  const [documents, setDocuments] = useState<UploadedDoc[]>([]);

  const [uploadingIntro, setUploadingIntro] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [saving, setSaving] = useState(false);

  const disabled =
    busy || uploadingIntro || uploadingMedia || uploadingDoc || saving;

  const handleIntroUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingIntro(true);
    const [data, error] = await uploadVideo(file);
    setUploadingIntro(false);

    if (error || !data) {
      notifications.show({ message: getErrorMessage(error) || "Failed to upload intro video", color: "red" });
      return;
    }

    const url = data.fileUrl || data.url || data.secureUrl;
    if (!url) {
      notifications.show({ message: "Upload succeeded but video URL is missing", color: "red" });
      return;
    }

    setIntroVideo({ url, name: file.name });
    notifications.show({ message: "Intro video uploaded", color: "green" });
  };

  const handleMediaUpload = async (file: File | undefined) => {
    if (!file) return;
    const isVideo = file.type.startsWith("video/");
    setUploadingMedia(true);
    const [data, error] = isVideo
      ? await uploadVideo(file)
      : await uploadDocument(file);
    setUploadingMedia(false);

    if (error || !data) {
      notifications.show({ message: getErrorMessage(error) || "Failed to upload media", color: "red" });
      return;
    }

    const url = data.fileUrl || data.url || data.path || data.secureUrl;
    if (!url) {
      notifications.show({ message: "Upload succeeded but media URL is missing", color: "red" });
      return;
    }

    setMediaItems((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        url,
        kind: isVideo ? "video" : "image",
        name: file.name,
      },
    ]);
  };

  const handleDocUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingDoc(true);
    const [data, error] = await uploadDocument(file);
    setUploadingDoc(false);

    if (error || !data) {
      notifications.show({ message: getErrorMessage(error) || "Failed to upload document", color: "red" });
      return;
    }

    const url = data.fileUrl || data.url || data.path;
    if (!url) {
      notifications.show({ message: "Upload succeeded but document URL is missing", color: "red" });
      return;
    }

    setDocuments((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        name: file.name,
        type: file.type,
        url,
        category: "certificate",
      },
    ]);
  };

  const handleFinish = async () => {
    const hasAnything =
      Boolean(introVideo) || mediaItems.length > 0 || documents.length > 0;
    if (!hasAnything) {
      onSkip();
      return;
    }

    const gallery = mediaItems
      .filter((m) => m.kind === "image")
      .map((m) => m.url);
    const videos = mediaItems
      .filter((m) => m.kind === "video")
      .map((m) => m.url);
    const certificates = documents.map((d) => d.url);

    setSaving(true);
    const result = await apiV2.patch("/expert/account/documents", {
      ...(introVideo ? { intro_video: introVideo.url, video: introVideo.url } : {}),
      ...(gallery.length > 0 ? { gallery } : {}),
      ...(videos.length > 0 ? { videos } : {}),
      ...(certificates.length > 0 ? { certificates } : {}),
      ...(documents.length > 0 ? { documents } : {}),
    });
    setSaving(false);

    if (!result.ok) {
      notifications.show({ message: result.error?.message || "Failed to save media & documents", color: "red" });
      return;
    }

    notifications.show({ message: "Media & documents saved", color: "green" });
    onSaved();
  };

  return (
    <Stack gap="xl">
      {/* 1. Intro Video */}
      <Box className={classes.section}>
        <Box className={classes.sectionHeader}>
          <Box>
            <Text className={classes.sectionTitle}>Intro video</Text>
            <Text className={classes.sectionHint}>
              A short introduction helps clients connect with your style.
            </Text>
          </Box>
          <Badge variant="light" color="stone" size="sm" radius="xl">
            Optional
          </Badge>
        </Box>

        {introVideo ? (
          <Stack gap="xs">
            <Box className={classes.videoPreviewWrap}>
              <video
                src={introVideo.url}
                controls
                className={classes.videoPlayer}
              />
            </Box>
            <Group justify="space-between" gap="xs">
              <Text size="xs" c="dimmed" truncate style={{ flex: 1 }}>
                {introVideo.name}
              </Text>
              <Group gap="xs">
                <Button
                  type="button"
                  variant="default"
                  size="xs"
                  radius="md"
                  loading={uploadingIntro}
                  disabled={disabled}
                  onClick={() => introInputRef.current?.click()}
                >
                  Replace
                </Button>
                <ActionIcon
                  variant="subtle"
                  color="danger"
                  size="sm"
                  aria-label="Remove intro video"
                  disabled={disabled}
                  onClick={() => setIntroVideo(null)}
                >
                  <Trash2 size={15} />
                </ActionIcon>
              </Group>
            </Group>
          </Stack>
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={() => introInputRef.current?.click()}
            className={classes.dropzone}
          >
            <span className={classes.dropzoneLeft}>
              <span className={classes.iconTile} aria-hidden>
                <Video size={18} strokeWidth={1.9} />
              </span>
              <span>
                <Text size="sm" fw={600} c="var(--app-text)">
                  {uploadingIntro ? "Uploading video…" : "Upload intro video"}
                </Text>
                <Text size="xs" c="dimmed">
                  MP4, WEBM, or MOV up to 50MB
                </Text>
              </span>
            </span>
            <Upload size={16} color="var(--app-text-muted)" aria-hidden />
          </button>
        )}
      </Box>

      <Divider color="var(--app-border)" />

      {/* 2. Images & Videos Media */}
      <Box className={classes.section}>
        <Box className={classes.sectionHeader}>
          <Box>
            <Text className={classes.sectionTitle}>Photos &amp; videos</Text>
            <Text className={classes.sectionHint}>
              Add workspace photos, consultation clips, or event highlights.
            </Text>
          </Box>
          <Badge variant="light" color="stone" size="sm" radius="xl">
            {mediaItems.length} added
          </Badge>
        </Box>

        <Box className={classes.mediaGrid}>
          {mediaItems.map((item) => (
            <Box key={item.id} className={classes.mediaThumb}>
              {item.kind === "video" ? (
                <video
                  src={item.url}
                  muted
                  className={classes.mediaAsset}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.name}
                  className={classes.mediaAsset}
                />
              )}
              <button
                type="button"
                className={classes.removeThumbBtn}
                aria-label={`Remove ${item.name}`}
                disabled={disabled}
                onClick={() =>
                  setMediaItems((prev) => prev.filter((m) => m.id !== item.id))
                }
              >
                <X size={13} strokeWidth={2.5} />
              </button>
            </Box>
          ))}

          <button
            type="button"
            disabled={disabled}
            onClick={() => mediaInputRef.current?.click()}
            className={classes.addTile}
          >
            {uploadingMedia ? (
              <Text size="xs">Uploading…</Text>
            ) : (
              <>
                <Plus size={18} strokeWidth={2} />
                <span>Add media</span>
              </>
            )}
          </button>
        </Box>
      </Box>

      <Divider color="var(--app-border)" />

      {/* 3. Certificates & Supporting Documents */}
      <Box className={classes.section}>
        <Box className={classes.sectionHeader}>
          <Box>
            <Text className={classes.sectionTitle}>
              Certificates &amp; documents
            </Text>
            <Text className={classes.sectionHint}>
              Upload degrees, astrology certificates, awards, or credentials.
            </Text>
          </Box>
          <Button
            type="button"
            variant="default"
            size="xs"
            radius="md"
            loading={uploadingDoc}
            disabled={disabled}
            leftSection={<Award size={14} />}
            onClick={() => docInputRef.current?.click()}
          >
            Upload file
          </Button>
        </Box>

        {documents.length > 0 ? (
          <Box className={classes.docList}>
            {documents.map((doc) => (
              <Box key={doc.id} className={classes.docRow}>
                <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                  <FileText size={16} color="var(--app-primary)" />
                  <Text size="sm" c="var(--app-text)" truncate>
                    {doc.name}
                  </Text>
                  <Badge size="xs" variant="light" color="orange" radius="xl">
                    Certificate
                  </Badge>
                </Group>
                <ActionIcon
                  variant="subtle"
                  color="danger"
                  size="sm"
                  aria-label={`Remove ${doc.name}`}
                  disabled={disabled}
                  onClick={() =>
                    setDocuments((prev) => prev.filter((d) => d.id !== doc.id))
                  }
                >
                  <Trash2 size={15} />
                </ActionIcon>
              </Box>
            ))}
          </Box>
        ) : (
          <Group gap="xs">
            <ImageIcon size={14} color="var(--app-text-muted)" aria-hidden />
            <Text size="xs" c="dimmed">
              PDF, JPG, PNG, or WEBP files supported.
            </Text>
          </Group>
        )}
      </Box>

      {/* Hidden inputs */}
      <input
        ref={introInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime"
        hidden
        onChange={(e) => {
          void handleIntroUpload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={mediaInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
        hidden
        onChange={(e) => {
          void handleMediaUpload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={docInputRef}
        type="file"
        accept="application/pdf,image/jpeg,image/png,image/webp"
        hidden
        onChange={(e) => {
          void handleDocUpload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <Box className={sharedClasses.actionsRow}>
        <Group gap="xs">
          <Button
            type="button"
            variant="default"
            radius="md"
            disabled={disabled}
            onClick={onBack}
          >
            Back
          </Button>
          <Button
            type="button"
            variant="subtle"
            color="stone"
            disabled={disabled}
            onClick={onSkip}
          >
            Skip for now
          </Button>
        </Group>
        <Button
          type="button"
          color="orange"
          radius="md"
          loading={saving}
          disabled={disabled}
          onClick={() => void handleFinish()}
        >
          Finish setup
        </Button>
      </Box>
    </Stack>
  );
}
