"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Button, Group, Stack } from "@mantine/core";
import { ArrowLeft, Sparkles } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import type { OnboardingFormData } from "@/lib/types";
import { ExpertCategorySelector } from "./ExpertCategorySelector";
import classes from "./onboard.module.css";

interface StepThreeSpecializationProps {
  onBack: () => void;
  onSkip: () => void;
  isSubmitting?: boolean;
  isSkipping?: boolean;
}

/**
 * Step 3 astrology specializations and completion form using Mantine controls and next-intl.
 */
export const StepThreeSpecialization: React.FC<
  StepThreeSpecializationProps
> = ({ onBack, onSkip, isSubmitting = false, isSkipping = false }) => {
  const t = useTranslations("Auth.onboard");
  const { control } = useFormContext<OnboardingFormData>();

  const submitLabel = isSubmitting ? t("completing") : t("complete");

  return (
    <Stack gap="xl">
      <Controller
        control={control}
        name="preferences.specializations"
        render={({ field }) => (
          <ExpertCategorySelector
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
          loading={isSubmitting}
          leftSection={<Sparkles size={16} aria-hidden />}
        >
          {submitLabel}
        </Button>
      </div>
    </Stack>
  );
};
