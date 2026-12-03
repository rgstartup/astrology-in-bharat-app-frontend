"use client";

import React, { useRef, useState } from "react";
import { Avatar, Badge, Button, Group, Stack, Text } from "@mantine/core";
import { uploadOnboardingPictureAction } from "@/actions/onboard";
import { notify } from "@/lib/notify";
import { Check, Upload, User } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import type { Media } from "@repo/lib";
import classes from "./onboard.module.css";

interface ProfilePicUploadProps {
  value?: string;
  publicId?: string | null;
  onChange: (url: string, media?: Media | null) => void;
}

/**
 * Keyboard-accessible profile photo uploader using Mantine Avatar and Button.
 */
export const ProfilePicUpload: React.FC<ProfilePicUploadProps> = ({
  value,
  publicId,
  onChange,
}) => {
  const t = useTranslations("Auth.onboard.profilePhoto");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string>(value || "");
  const [currentPublicId, setCurrentPublicId] = useState<string | undefined>(
    publicId || undefined,
  );

  React.useEffect(() => {
    if (value) {
      setPreview(value);
    }
  }, [value]);

  React.useEffect(() => {
    if (publicId !== undefined) {
      setCurrentPublicId(publicId || undefined);
    }
  }, [publicId]);

  const displayImage = preview || value || "";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      notify.error(t("hint"));
      return;
    }

    const previousPreview = displayImage;
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const result = await uploadOnboardingPictureAction(
        formData,
        currentPublicId,
      );

      if (result.error) {
        setPreview(previousPreview);
        notify.error(result.error);
        return;
      }

      if (result.avatar) {
        setPreview(result.avatar);
        if (result.avatar_media?.public_id) {
          setCurrentPublicId(result.avatar_media.public_id);
        }
        onChange(result.avatar, result.avatar_media);
      }
    } catch {
      setPreview(previousPreview);
      notify.error(t("hint"));
    } finally {
      setIsUploading(false);
    }
  };

  let buttonLabel = t("upload");
  if (isUploading) {
    buttonLabel = t("uploading");
  } else if (displayImage) {
    buttonLabel = t("change");
  }

  return (
    <div className={classes.avatarRow}>
      <button
        type="button"
        className={classes.avatarTrigger}
        onClick={() => fileInputRef.current?.click()}
        aria-label={t("uploadAria")}
        disabled={isUploading}
      >
        <Avatar
          src={displayImage || undefined}
          alt={t("title")}
          size={68}
          radius="xl"
          color="aibOrange"
        >
          <User size={28} aria-hidden />
        </Avatar>
      </button>

      <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
        <Group gap="xs" wrap="wrap">
          <Text fw={600} size="sm" c="aibInk.8">
            {t("title")}
          </Text>
          <Text size="xs" c="aibInk.5">
            {t("optional")}
          </Text>
          {Boolean(displayImage) && (
            <Badge
              size="xs"
              variant="light"
              color="aibOrange"
              leftSection={<Check size={12} aria-hidden />}
            >
              OK
            </Badge>
          )}
        </Group>

        <Text size="xs" c="aibInk.5">
          {t("hint")}
        </Text>

        <Group gap="xs" mt={4}>
          <Button
            type="button"
            size="xs"
            radius="xl"
            variant="light"
            color="aibOrange"
            loading={isUploading}
            leftSection={<Upload size={14} aria-hidden />}
            onClick={() => fileInputRef.current?.click()}
          >
            {buttonLabel}
          </Button>
          {Boolean(displayImage) && (
            <Button
              type="button"
              size="xs"
              variant="subtle"
              color="aibInk"
              onClick={() => {
                setPreview("");
                setCurrentPublicId(undefined);
                onChange("", null);
              }}
            >
              ×
            </Button>
          )}
        </Group>
      </Stack>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
};
