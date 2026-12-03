"use client";

import React, { useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  Button,
  Checkbox,
  Input,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { ArrowRight, Crosshair } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import type { Media } from "@repo/lib";
import type { OnboardingFormData } from "@/lib/types";
import { useAuth } from "@/store/authStore";
import { ProfilePicUpload } from "./ProfilePicUpload";
import { AddressFields } from "./AddressFields";
import classes from "./onboard.module.css";

interface StepOnePersonalDetailsProps {
  onSkip: () => void;
  isSkipping?: boolean;
}

/**
 * Step 1 personal and birth details form rendered with Mantine controls and next-intl copy.
 */
export const StepOnePersonalDetails: React.FC<StepOnePersonalDetailsProps> = ({
  onSkip,
  isSkipping = false,
}) => {
  const t = useTranslations("Auth.onboard");
  const [maxDate, setMaxDate] = useState("");
  const [unknownBirthTime, setUnknownBirthTime] = useState(false);

  useEffect(() => {
    setMaxDate(new Date().toISOString().split("T")[0] || "");
  }, []);

  const { user, updateUser } = useAuth();
  const { control, setValue, watch } = useFormContext<OnboardingFormData>();

  const currentAvatar = watch("avatar") || user?.avatar_media?.url;
  const currentPublicId = user?.avatar_media?.public_id || undefined;

  return (
    <Stack gap="lg">
      <ProfilePicUpload
        value={currentAvatar}
        publicId={currentPublicId}
        onChange={(url, media) => {
          setValue("avatar", url, {
            shouldDirty: true,
            shouldValidate: true,
            shouldTouch: true,
          });
          updateUser({
            avatar: url,
            profile_picture: url,
            avatar_media: media ?? (url ? ({ url } as Media) : null),
          });
        }}
      />

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        <Controller
          control={control}
          name="first_name"
          rules={{ required: t("errors.firstNameRequired") }}
          render={({ field, fieldState }) => (
            <TextInput
              required
              label={t("fields.firstName")}
              placeholder={t("fields.firstNamePlaceholder")}
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              ref={field.ref}
            />
          )}
        />

        <Controller
          control={control}
          name="last_name"
          render={({ field, fieldState }) => (
            <TextInput
              label={t("fields.lastName")}
              placeholder={t("fields.lastNamePlaceholder")}
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="date_of_birth"
          rules={{ required: t("errors.dobRequired") }}
          render={({ field, fieldState }) => (
            <TextInput
              required
              type="date"
              max={maxDate}
              label={t("fields.dob")}
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              ref={field.ref}
            />
          )}
        />

        <Stack gap={6}>
          <Controller
            control={control}
            name="time_of_birth"
            render={({ field, fieldState }) => (
              <TextInput
                type="time"
                disabled={unknownBirthTime}
                label={t("fields.timeOfBirth")}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Checkbox
            size="xs"
            color="aibOrange"
            checked={unknownBirthTime}
            label={t("fields.unknownBirthTime")}
            onChange={(event) => {
              const checked = event.currentTarget.checked;
              setUnknownBirthTime(checked);
              if (checked) {
                setValue("time_of_birth", "", { shouldDirty: true });
              }
            }}
          />
          {unknownBirthTime && (
            <Text size="xs" c="aibInk.5">
              {t("fields.unknownBirthTimeHint")}
            </Text>
          )}
        </Stack>
      </SimpleGrid>

      <Controller
        control={control}
        name="gender"
        rules={{ required: t("errors.genderRequired") }}
        render={({ field, fieldState }) => (
          <Input.Wrapper
            required
            label={t("fields.gender")}
            error={fieldState.error?.message}
          >
            <SegmentedControl
              fullWidth
              mt={6}
              color="aibOrange"
              value={field.value ?? ""}
              onChange={field.onChange}
              data={[
                { value: "male", label: t("fields.genderOptions.male") },
                { value: "female", label: t("fields.genderOptions.female") },
                { value: "other", label: t("fields.genderOptions.other") },
              ]}
            />
          </Input.Wrapper>
        )}
      />

      <Controller
        control={control}
        name="place_of_birth"
        render={({ field, fieldState }) => (
          <TextInput
            label={t("fields.placeOfBirth")}
            placeholder={t("fields.placeOfBirthPlaceholder")}
            leftSection={<Crosshair size={16} aria-hidden />}
            value={field.value ?? ""}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <AddressFields />

      <div className={classes.actionsRow}>
        <Button
          type="button"
          variant="subtle"
          color="aibInk"
          loading={isSkipping}
          onClick={onSkip}
        >
          {t("skip")}
        </Button>

        <Button
          type="submit"
          radius="xl"
          size="md"
          color="aibOrange"
          rightSection={<ArrowRight size={16} aria-hidden />}
        >
          {t("continueToPreferences")}
        </Button>
      </div>
    </Stack>
  );
};
