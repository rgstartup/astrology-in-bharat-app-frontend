"use client";

import { useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Loader,
  Progress,
  Stack,
  Text,
} from "@mantine/core";
import { Camera } from "@repo/design/lucide";
import {
  getAvatarUploadSignature,
  uploadDirectToCloud,
  verifyAvatarUpload,
} from "@/actions/avatar.api";
import classes from "../shared/onboarding-wizard.module.css";

interface ProfileStepProps {
  fullName: string;
  avatarUrl: string | null;
  onAvatarUploaded: (url: string | null) => void;
  disabled?: boolean;
}

export function ProfileStep({
  fullName,
  avatarUrl,
  onAvatarUploaded,
  disabled,
}: ProfileStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState("");

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError("");
    setUploadProgress(0);
    setUploading(true);

    const sigRes = await getAvatarUploadSignature("avatars");
    if (!sigRes.ok) {
      setUploadError(sigRes.error?.message || "Failed to start upload");
      setUploading(false);
      setUploadProgress(null);
      return;
    }
    const params = sigRes.data;

    if (
      params.allowedMimeTypes &&
      !params.allowedMimeTypes.includes(file.type)
    ) {
      setUploadError(`Use one of: ${params.allowedMimeTypes.join(", ")}.`);
      setUploading(false);
      setUploadProgress(null);
      return;
    }
    if (params.maxSizeBytes && file.size > params.maxSizeBytes) {
      setUploadError(
        `Image must be smaller than ${(params.maxSizeBytes / (1024 * 1024)).toFixed(0)}MB.`,
      );
      setUploading(false);
      setUploadProgress(null);
      return;
    }

    const uploadRes = await uploadDirectToCloud(file, params, (percent) => {
      setUploadProgress(percent);
    });
    if (!uploadRes.ok || !uploadRes.data) {
      setUploadError(uploadRes.error?.message || "Upload failed");
      setUploading(false);
      setUploadProgress(null);
      return;
    }

    const verifyRes = await verifyAvatarUpload(uploadRes.data.public_id);
    if (!verifyRes.ok) {
      setUploadError(verifyRes.error?.message || "Avatar verification failed");
      setUploading(false);
      setUploadProgress(null);
      return;
    }

    onAvatarUploaded(verifyRes.data.secureUrl);
    setUploading(false);
    setUploadProgress(null);
  };

  return (
    <Box className={classes.photoBox}>
      <Box className={classes.photoPreview}>
        {avatarUrl ? (
          <Avatar
            src={avatarUrl}
            name={fullName || "Expert"}
            color="initials"
            size={88}
            radius="xl"
          />
        ) : (
          <Camera size={28} color="var(--app-text-muted)" aria-hidden />
        )}
        {uploading && (
          <Box className={classes.uploadOverlay}>
            <Loader size="sm" color="white" />
          </Box>
        )}
      </Box>

      <Stack gap="xs" style={{ flex: 1, minWidth: 0 }}>
        <Text size="sm" fw={600} c="var(--app-text)">
          Profile photo
        </Text>
        <Text size="xs" c="dimmed">
          A clear headshot builds trust with clients. JPG, PNG, WEBP, or AVIF up
          to 5MB.
        </Text>
        <Box>
          <Button
            type="button"
            variant="default"
            size="sm"
            radius="md"
            disabled={disabled || uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {avatarUrl ? "Change photo" : "Upload photo"}
          </Button>
        </Box>
        {uploadProgress !== null && uploadProgress < 100 && (
          <Progress
            value={uploadProgress}
            color="orange"
            size="sm"
            radius="xl"
            mt={4}
          />
        )}
        {uploadError && (
          <Text size="xs" c="danger" role="alert">
            {uploadError}
          </Text>
        )}
      </Stack>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        hidden
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </Box>
  );
}
