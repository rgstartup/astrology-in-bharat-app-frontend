"use client";

import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Badge } from "@mantine/core";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { PATHS } from "@repo/routes";
import type { OnboardingFormData } from "@/lib/types";
import { saveOnboardingAction } from "@/actions/onboard";
import { useAuth } from "@/store/authStore";
import { useOnboardStore } from "@/store/onboardStore";
import { StepThreeSpecialization } from "@/features/onboard/components/StepThreeSpecialization";
import { OnboardingStepTransition } from "@/features/onboard/components/OnboardingStepTransition";
import classes from "@/features/onboard/components/onboard.module.css";

/**
 * Onboarding Step 3 route: astrology specializations and completion.
 */
export default function OnboardingSpecializationPage() {
  const router = useRouter();
  const t = useTranslations("Auth.onboard");
  const { user } = useAuth();
  const formData = useOnboardStore((s) => s.formData);
  const setFormData = useOnboardStore((s) => s.setFormData);
  const setStep = useOnboardStore((s) => s.setStep);
  const resetOnboard = useOnboardStore((s) => s.resetOnboard);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSkipping, setIsSkipping] = useState(false);

  const form = useForm<OnboardingFormData>({
    defaultValues: {
      ...formData,
      metadata: {
        languages: formData.metadata?.languages || ["English", "Hindi"],
        consultation_topics: formData.metadata?.consultation_topics || [],
        specializations: formData.metadata?.specializations || [],
      },
    },
    mode: "onBlur",
  });

  const { getValues } = form;

  const handleBack = () => {
    setFormData(getValues());
    setStep(2, "backward");
    router.push(PATHS.ONBOARDING.PREFERENCE);
  };

  const persistAndFinish = async (data: OnboardingFormData) => {
    const mergedData: OnboardingFormData = {
      ...formData,
      ...data,
      metadata: {
        ...(formData.metadata || {}),
        ...(data.metadata || {}),
      },
    };
    setFormData(mergedData);

    const payload: OnboardingFormData = {
      ...mergedData,
      avatar: mergedData.avatar || user?.avatar || "",
    };

    const result = await saveOnboardingAction(payload);
    if (result.error) {
      notify.error(result.error);
      return;
    }

    resetOnboard();
    router.replace(PATHS.DASHBOARD.ROOT);
  };

  const onSubmit = async (data: OnboardingFormData) => {
    setIsSubmitting(true);
    try {
      await persistAndFinish(data);
    } catch {
      notify.error(t("errors.saveFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = async () => {
    setIsSkipping(true);
    try {
      await persistAndFinish(getValues());
    } catch {
      notify.error(t("errors.skipFailed"));
    } finally {
      setIsSkipping(false);
    }
  };

  return (
    <OnboardingStepTransition>
      <div style={{ marginBottom: 20 }}>
        <Badge variant="light" color="aibOrange" size="sm" mb={8}>
          {t("stepCounter", { current: 3, total: 3 })}
        </Badge>
        <h1 className={classes.stepHeading}>{t("step3Title")}</h1>
        <p className={classes.stepSubheading}>{t("step3Subtitle")}</p>
      </div>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <StepThreeSpecialization
            onBack={handleBack}
            onSkip={handleSkip}
            isSubmitting={isSubmitting}
            isSkipping={isSkipping}
          />
        </form>
      </FormProvider>
    </OnboardingStepTransition>
  );
}
