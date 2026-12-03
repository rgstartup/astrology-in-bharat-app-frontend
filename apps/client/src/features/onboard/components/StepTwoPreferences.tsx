"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Button, Group, Stack, Text } from "@mantine/core";
import { ArrowLeft, ArrowRight } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import type { OnboardingFormData } from "@/lib/types";
import { LanguageSelector } from "./LanguageSelector";
import { ConsultationCategorySelector } from "./ConsultationCategorySelector";
import classes from "./onboard.module.css";

interface StepTwoPreferencesProps {
  onBack: () => void;
  onSkip: () => void;
  isSkipping?: boolean;
}

/**
 * Step 2 consultation languages and topics form using Mantine controls and next-intl.
 */
export const StepTwoPreferences: React.FC<StepTwoPreferencesProps> = ({
  onBack,
  onSkip,
  isSkipping = false,
}) => {
  const t = useTranslations("Auth.onboard");
  const { control } = useFormContext<OnboardingFormData>();

  return (
    <Stack gap="xl">
      <Controller
        control={control}
        name="metadata.languages"
        rules={{
          validate: (value) =>
            (value && value.length > 0) || t("errors.formInvalid"),
        }}
        render={({ field, fieldState }) => (
          <Stack gap={4}>
            <LanguageSelector
              selected={field.value || []}
              onChange={field.onChange}
            />
            {fieldState.error?.message && (
              <Text size="xs" c="red">
                {fieldState.error.message}
              </Text>
            )}
          </Stack>
        )}
      />

      <Controller
        control={control}
        name="metadata.consultation_topics"
        render={({ field }) => (
          <ConsultationCategorySelector
            selected={field.value || []}
            onChange={field.onChange}
          />
        )}
      />

      <div className={classes.actionsRow}>
        <Group gap="sm">
          <Button
            type="button"
            variant="default"
            radius="xl"
            leftSection={<ArrowLeft size={16} aria-hidden />}
            onClick={onBack}
          >
            {t("back")}
          </Button>
          <Button
            type="button"
            variant="subtle"
            color="aibInk"
            loading={isSkipping}
            onClick={onSkip}
          >
            {t("skip")}
          </Button>
        </Group>

        <Button
          type="submit"
          radius="xl"
          size="md"
          color="aibOrange"
          rightSection={<ArrowRight size={16} aria-hidden />}
        >
          {t("continueToSpecializations")}
        </Button>
      </div>
    </Stack>
  );
};
