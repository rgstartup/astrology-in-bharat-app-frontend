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
import { useOnboardStore } from "@/store/onboardStore";
import { StepTwoPreferences } from "@/features/onboard/components/StepTwoPreferences";
import { OnboardingStepTransition } from "@/features/onboard/components/OnboardingStepTransition";
import classes from "@/features/onboard/components/onboard.module.css";

/**
 * Onboarding Step 2 route: consultation languages and topics.
 */
export default function OnboardingPreferencePage() {
  const router = useRouter();
  const t = useTranslations("Auth.onboard");
  const [isSkipping, setIsSkipping] = useState(false);
  const formData = useOnboardStore((s) => s.formData);
  const setFormData = useOnboardStore((s) => s.setFormData);
  const setStep = useOnboardStore((s) => s.setStep);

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

  const { trigger, getValues } = form;

  const handleBack = () => {
    setFormData(getValues());
    setStep(1, "backward");
    router.push(PATHS.ONBOARDING.PROFILE);
  };

  const handleNext = async () => {
    const isValid = await trigger("metadata.languages");
    if (!isValid) {
      notify.error(t("errors.formInvalid"));
      return;
    }

    setFormData(getValues());
    setStep(3, "forward");
    router.push(PATHS.ONBOARDING.SPECIALIZATION);
  };

  const handleSkip = async () => {
    setIsSkipping(true);
    try {
      const currentValues = getValues();
      setFormData(currentValues);
      await saveOnboardingAction(currentValues);
      router.replace(PATHS.DASHBOARD.ROOT);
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
          {t("stepCounter", { current: 2, total: 3 })}
        </Badge>
        <h1 className={classes.stepHeading}>{t("step2Title")}</h1>
        <p className={classes.stepSubheading}>{t("step2Subtitle")}</p>
      </div>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleNext)} noValidate>
          <StepTwoPreferences
            onBack={handleBack}
            onSkip={handleSkip}
            isSkipping={isSkipping}
          />
        </form>
      </FormProvider>
    </OnboardingStepTransition>
  );
}
