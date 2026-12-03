"use client";

import React, { useEffect, useState } from "react";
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
import { StepOnePersonalDetails } from "@/features/onboard/components/StepOnePersonalDetails";
import { OnboardingStepTransition } from "@/features/onboard/components/OnboardingStepTransition";
import classes from "@/features/onboard/components/onboard.module.css";

function resolveDefaultFirstName(
  formDataFirstName?: string,
  userFirstName?: string,
  userName?: string,
): string {
  if (formDataFirstName) return formDataFirstName;
  if (userFirstName) return userFirstName;
  if (userName) {
    const parts = userName.trim().split(" ");
    return parts[0] || "";
  }
  return "";
}

function resolveDefaultLastName(
  formDataLastName?: string | null,
  userLastName?: string | null,
  userName?: string,
): string {
  if (formDataLastName !== undefined && formDataLastName !== null) {
    return formDataLastName;
  }
  if (userLastName !== undefined && userLastName !== null) {
    return userLastName;
  }
  if (userName) {
    const parts = userName.trim().split(" ");
    if (parts.length > 1) {
      return parts.slice(1).join(" ");
    }
  }
  return "";
}

interface OnboardingUserSnapshot {
  first_name?: string;
  last_name?: string | null;
  name?: string;
  gender?: string;
  avatar?: string;
}

function useSyncUserToForm(
  user: OnboardingUserSnapshot | null | undefined,
  form: ReturnType<typeof useForm<OnboardingFormData>>,
) {
  const { setValue, getValues, formState } = form;

  useEffect(() => {
    if (!user) return;
    const dirty = formState.dirtyFields;

    if (!dirty.first_name && !getValues("first_name")) {
      if (user.first_name) {
        setValue("first_name", user.first_name);
      } else if (user.name) {
        const parts = user.name.trim().split(" ");
        setValue("first_name", parts[0] || "");
      }
    }

    if (!dirty.last_name && !getValues("last_name")) {
      if (user.last_name !== undefined && user.last_name !== null) {
        setValue("last_name", user.last_name);
      } else if (user.name) {
        const parts = user.name.trim().split(" ");
        if (parts.length > 1) {
          setValue("last_name", parts.slice(1).join(" "));
        }
      }
    }

    if (!dirty.gender && user.gender && !getValues("gender")) {
      setValue("gender", user.gender);
    }

    if (!dirty.avatar && user.avatar && !getValues("avatar")) {
      setValue("avatar", user.avatar);
    }
  }, [user, setValue, getValues, formState.dirtyFields]);
}

/**
 * Onboarding Step 1 route: personal and birth details.
 */
export default function OnboardingProfilePage() {
  const router = useRouter();
  const t = useTranslations("Auth.onboard");
  const { user } = useAuth();
  const [isSkipping, setIsSkipping] = useState(false);
  const formData = useOnboardStore((s) => s.formData);
  const setFormData = useOnboardStore((s) => s.setFormData);
  const setStep = useOnboardStore((s) => s.setStep);

  const form = useForm<OnboardingFormData>({
    defaultValues: {
      first_name: resolveDefaultFirstName(
        formData.first_name,
        user?.first_name,
        user?.name,
      ),
      last_name: resolveDefaultLastName(
        formData.last_name,
        user?.last_name,
        user?.name,
      ),
      date_of_birth: formData.date_of_birth || "",
      time_of_birth: formData.time_of_birth || "",
      gender: formData.gender || user?.gender || "",
      place_of_birth: formData.place_of_birth || "",
      avatar: formData.avatar || user?.avatar || "",
      address: {
        line1: formData.address?.line1 || "",
        city: formData.address?.city || "",
        state: formData.address?.state || "",
        pincode: formData.address?.pincode || "",
      },
      metadata: {
        languages: formData.metadata?.languages || ["English", "Hindi"],
        consultation_topics: formData.metadata?.consultation_topics || [],
        specializations: formData.metadata?.specializations || [],
      },
    },
    mode: "onBlur",
  });

  useSyncUserToForm(user, form);
  const { trigger, getValues, setFocus } = form;

  const handleNext = async () => {
    const requiredFields: Array<keyof OnboardingFormData> = [
      "first_name",
      "date_of_birth",
      "gender",
    ];
    const isValid = await trigger(requiredFields);
    if (!isValid) {
      for (const fieldName of requiredFields) {
        if (form.getFieldState(fieldName).invalid) {
          setFocus(fieldName);
          break;
        }
      }
      notify.error(t("errors.formInvalid"));
      return;
    }

    setFormData(getValues());
    setStep(2, "forward");
    router.push(PATHS.ONBOARDING.PREFERENCE);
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
          {t("stepCounter", { current: 1, total: 3 })}
        </Badge>
        <h1 className={classes.stepHeading}>{t("step1Title")}</h1>
        <p className={classes.stepSubheading}>{t("step1Subtitle")}</p>
      </div>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(handleNext)} noValidate>
          <StepOnePersonalDetails
            onSkip={handleSkip}
            isSkipping={isSkipping}
          />
        </form>
      </FormProvider>
    </OnboardingStepTransition>
  );
}
