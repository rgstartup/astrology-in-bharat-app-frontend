"use client";

import { Box, Button, Group } from "@mantine/core";
import { notifications } from "@repo/design/mantine";
import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import { completeOnboarding } from "@/features/onboarding/api";
import { useOnboardingStore } from "@/features/onboarding/store";
import { PersonalInfoStep } from "@/features/onboarding/personal-info";
import { ExpertiseStep } from "@/features/onboarding/expertise";
import { PayoutAccountStep } from "@/features/onboarding/payout-account";
import { DocumentsStep } from "@/features/onboarding/documents";
import {
  onboardingClasses as classes,
  OnboardingUnavailable,
  WizardFrame,
} from "@/features/onboarding/shared";

export default function OnboardingPage() {
  const {
    status,
    account,
    step,
    skippedSteps,
    submitting,
    skipping,
    professions,
    selectedProfessions,
    specializations,
    selectedSpecializations,
    fullName,
    gender,
    phone,
    aboutMe,
    avatarUrl,
    setProfessions,
    setSpecializations,
    toggleProfession,
    toggleSpecialization,
    setFullName,
    setGender,
    setPhone,
    setAboutMe,
    setAvatarUrl,
    setStep,
    nextStep,
    prevStep,
    markStepCompleted,
    skipStep,
    setSubmitting,
    setSkipping,
  } = useOnboardingStore();

  const finish = async (skip: boolean) => {
    if (skip) setSkipping(true);
    else setSubmitting(true);

    const completeResult = await completeOnboarding();
    if (!completeResult.ok) {
      notifications.show({ message: (completeResult.error as { message?: string } | undefined)?.message ||
          "Failed to complete onboarding", color: "red" });
      setSubmitting(false);
      setSkipping(false);
      return;
    }
    window.location.href = "/dashboard";
  };

  const handleSkipCurrent = () => {
    const movedToNext = skipStep();
    if (!movedToNext) {
      void finish(true);
    }
  };

  const saveExpertiseAndNext = async () => {
    setSubmitting(true);

    if (selectedProfessions.length > 0) {
      const profSync = await apiV2.put(API_ROUTES.PROFESSIONS.SYNC_ME, {
        slugs: selectedProfessions,
      });
      if (!profSync.ok) {
        notifications.show({ message: profSync.error?.message || "Failed to save professions", color: "red" });
        setSubmitting(false);
        return;
      }
    }

    if (selectedSpecializations.length > 0) {
      const specSync = await apiV2.put(API_ROUTES.SPECIALIZATIONS.SYNC_ME, {
        slugs: selectedSpecializations,
      });
      if (!specSync.ok) {
        notifications.show({ message: specSync.error?.message || "Failed to save specializations", color: "red" });
        setSubmitting(false);
        return;
      }
    }

    setSubmitting(false);
    markStepCompleted(1);
    nextStep();
  };

  if (!status) {
    return <OnboardingUnavailable />;
  }

  const busy = submitting || skipping;
  const genderValue =
    gender === "male" || gender === "female" || gender === "other"
      ? gender
      : "other";
  const nameParts = fullName.trim().split(/\s+/);

  if (step === 0) {
    return (
      <WizardFrame
        title="Tell us about yourself"
        subtitle="Start with the basic details clients will see on your profile."
        step={step}
        skippedSteps={skippedSteps}
        status={status}
        busy={busy}
        onSkip={() => void finish(true)}
        onSelectStep={setStep}
      >
        <PersonalInfoStep
          initialValues={{
            first_name: account?.first_name ?? (nameParts[0] || ""),
            last_name:
              account?.last_name ?? (nameParts.slice(1).join(" ") || ""),
            gender: genderValue,
            phone,
            date_of_birth: account?.date_of_birth?.split("T")[0] ?? "",
            experience_in_years: account?.experience_in_years ?? 0,
            languages: account?.languages ?? "",
            about_me: aboutMe,
          }}
          avatarUrl={avatarUrl}
          onAvatarUploaded={setAvatarUrl}
          busy={busy}
          onSkip={handleSkipCurrent}
          onSaved={(values) => {
            setFullName(
              [values.first_name, values.last_name].filter(Boolean).join(" "),
            );
            setGender(values.gender);
            setPhone(values.phone || "");
            setAboutMe(values.about_me || "");
            markStepCompleted(0);
            nextStep();
          }}
        />
      </WizardFrame>
    );
  }

  if (step === 1) {
    return (
      <WizardFrame
        title="Your expertise"
        subtitle="Add your professions and specializations so clients can find you."
        step={step}
        skippedSteps={skippedSteps}
        status={status}
        busy={busy}
        onSkip={() => void finish(true)}
        onSelectStep={setStep}
      >
        <ExpertiseStep
          professions={professions}
          selectedProfessions={selectedProfessions}
          onToggleProfession={toggleProfession}
          onProfessionAdded={(created) =>
            setProfessions([...professions, created])
          }
          specializations={specializations}
          selectedSpecializations={selectedSpecializations}
          onToggleSpecialization={toggleSpecialization}
          onSpecializationAdded={(created) =>
            setSpecializations([...specializations, created])
          }
          disabled={busy}
        />
        <Box className={classes.actionsRow}>
          <Group gap="xs">
            <Button
              type="button"
              variant="default"
              radius="md"
              disabled={busy}
              onClick={prevStep}
            >
              Back
            </Button>
            <Button
              type="button"
              variant="subtle"
              color="stone"
              disabled={busy}
              onClick={handleSkipCurrent}
            >
              Skip for now
            </Button>
          </Group>
          <Button
            type="button"
            color="orange"
            radius="md"
            loading={submitting}
            disabled={busy}
            onClick={() => void saveExpertiseAndNext()}
          >
            Continue
          </Button>
        </Box>
      </WizardFrame>
    );
  }

  if (step === 2) {
    return (
      <WizardFrame
        title="Link your payout account"
        subtitle="Add a bank account so we can transfer your consultation earnings."
        step={step}
        skippedSteps={skippedSteps}
        status={status}
        busy={busy}
        onSkip={() => void finish(true)}
        onSelectStep={setStep}
      >
        <PayoutAccountStep
          defaultAccountHolderName={fullName}
          busy={busy}
          onBack={prevStep}
          onSkip={handleSkipCurrent}
          onSaved={() => {
            markStepCompleted(2);
            nextStep();
          }}
        />
      </WizardFrame>
    );
  }

  return (
    <WizardFrame
      title="Media & certificates"
      subtitle="Optional — add an intro video, photos or clips, and certificates to build trust."
      step={step}
      skippedSteps={skippedSteps}
      status={status}
      busy={busy}
      onSkip={() => void finish(true)}
      onSelectStep={setStep}
    >
      <DocumentsStep
        busy={busy}
        onBack={prevStep}
        onSkip={handleSkipCurrent}
        onSaved={() => {
          markStepCompleted(3);
          void finish(false);
        }}
      />
    </WizardFrame>
  );
}
