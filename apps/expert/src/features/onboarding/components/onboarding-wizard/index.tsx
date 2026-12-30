"use client";

import { useEffect } from "react";
import {
  Box,
  Button,
  Group,
  Paper,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { useRouter } from "@/i18n/navigation";
import { toast } from "react-toastify";
import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import {
  completeOnboarding,
  getAvailableSpecializations,
  getProfessions,
} from "../../api";
import { useOnboardingStore } from "../../store";
import { useOnboarding } from "../../hooks";
import {
  PersonalInfoStep,
  type PersonalInfoStepValues,
} from "./personal-info-step.component";
import { ProfessionsStep } from "./professions-step.component";
import { SpecializationsStep } from "./specializations-step.component";
import { WizardFrame } from "./wizard-frame.component";
import classes from "./onboarding-wizard.module.css";

export function OnboardingWizard() {
  const router = useRouter();
  const store = useOnboardingStore();
  useOnboarding();

  const { status, account, loading: onboardingLoading } = store;
  const {
    setProfessions,
    toggleProfession,
    setSpecializations,
    toggleSpecialization,
    setFullName,
    setGender,
    setPhone,
    setAboutMe,
    setAvatarUrl,
    setStep,
    setSubmitting,
    setSkipping,
  } = store;

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      const result = await getProfessions();
      if (cancelled) return;
      if (result) {
        setProfessions(result);
      }
    };

    init();
    return () => {
      cancelled = true;
    };
  }, [setProfessions]);

  useEffect(() => {
    if (onboardingLoading || !status) return;

    // if (status.onboarding_completed) {
    //   router.replace("/dashboard");
    //   return;
    // }

    if (account) {
      setFullName(typeof account.name === "string" ? account.name : "");
      if (typeof account.gender === "string") setGender(account.gender);
      const acct = account as unknown as Record<string, unknown>;
      if (typeof acct.phone === "string") setPhone(acct.phone);
      else if (typeof acct.phone_number === "string")
        setPhone(acct.phone_number);
      if (typeof account.about === "string") setAboutMe(account.about);
      const photoUrl = account.avatar_media?.url || account.avatar || null;
      if (photoUrl) setAvatarUrl(photoUrl);
    }
  }, [
    onboardingLoading,
    status,
    account,
    router,
    setFullName,
    setGender,
    setPhone,
    setAboutMe,
    setAvatarUrl,
  ]);

  const finish = async (skip: boolean) => {
    if (skip) setSkipping(true);
    else setSubmitting(true);

    const completeResult = await completeOnboarding();
    if (!completeResult.ok) {
      toast.error(
        (completeResult.error as { message?: string } | undefined)?.message ||
          "Failed to complete onboarding",
      );
      setSubmitting(false);
      setSkipping(false);
      return;
    }
    window.location.href = "/dashboard";
  };

  const handlePersonalInfoSaved = (values: PersonalInfoStepValues) => {
    setFullName(values.full_name);
    setGender(values.gender);
    setPhone(values.phone || "");
    setAboutMe(values.about_me || "");
    setStep(1);
  };

  const goProfessions = async () => {
    if (store.selectedProfessions.length === 0) {
      toast.error("Pick at least one profession, or skip this step.");
      return;
    }
    setSubmitting(true);
    const syncResult = await apiV2.put(API_ROUTES.PROFESSIONS.SYNC_ME, {
      slugs: store.selectedProfessions,
    });
    if (!syncResult.ok) {
      toast.error(syncResult.error?.message || "Failed to save professions");
      setSubmitting(false);
      return;
    }
    const specResult = await getAvailableSpecializations();
    if (specResult) {
      setSpecializations(specResult);
    }
    setSubmitting(false);
    setStep(2);
  };

  const goSpecializations = async () => {
    setSubmitting(true);
    if (store.selectedSpecializations.length > 0) {
      const syncResult = await apiV2.put(API_ROUTES.SPECIALIZATIONS.SYNC_ME, {
        slugs: store.selectedSpecializations,
      });
      if (!syncResult.ok) {
        toast.error(
          syncResult.error?.message || "Failed to save specializations",
        );
        setSubmitting(false);
        return;
      }
    }
    await finish(false);
  };

  if (onboardingLoading) {
    return (
      <Box className={classes.standalonePage}>
        <Box className={classes.standaloneInner}>
          <Paper className={classes.card}>
            <Stack gap="md">
              <Skeleton height={24} width={180} radius="md" />
              <Skeleton height={32} width="60%" radius="md" />
              <Skeleton height={44} radius="md" />
              <Skeleton height={44} radius="md" />
              <Skeleton height={96} radius="md" />
            </Stack>
          </Paper>
        </Box>
      </Box>
    );
  }

  if (!status) {
    return (
      <Box className={classes.standalonePage}>
        <Box className={classes.standaloneInner}>
          <Paper className={classes.card} ta="center">
            <Text size="sm" c="var(--app-text)">
              We couldn&apos;t load your onboarding status.
            </Text>
            <Button
              mt="md"
              variant="default"
              radius="md"
              onClick={() => window.location.reload()}
            >
              Try again
            </Button>
          </Paper>
        </Box>
      </Box>
    );
  }

  const busy = store.submitting || store.skipping;
  const rawAccount = account as unknown as Record<string, unknown> | null;
  const genderValue =
    store.gender === "male" ||
    store.gender === "female" ||
    store.gender === "other"
      ? store.gender
      : "other";

  if (store.step === 0) {
    return (
      <WizardFrame
        title="Tell us about yourself"
        subtitle="Start with the basic details clients will see on your profile."
        step={0}
        status={status}
        busy={busy}
        onSkip={() => void finish(true)}
        onSelectStep={setStep}
      >
        <PersonalInfoStep
          initialValues={{
            full_name: store.fullName,
            gender: genderValue,
            phone: store.phone,
            date_of_birth:
              typeof rawAccount?.date_of_birth === "string"
                ? rawAccount.date_of_birth.split("T")[0]
                : "",
            experience_in_years:
              typeof rawAccount?.experience_in_years === "number"
                ? rawAccount.experience_in_years
                : 0,
            languages:
              typeof rawAccount?.languages === "string"
                ? rawAccount.languages
                : Array.isArray(rawAccount?.languages)
                  ? rawAccount.languages.join(", ")
                  : "",
            about_me: store.aboutMe,
          }}
          avatarUrl={store.avatarUrl}
          onAvatarUploaded={setAvatarUrl}
          busy={busy}
          onSkip={() => void finish(true)}
          onSaved={handlePersonalInfoSaved}
        />
      </WizardFrame>
    );
  }

  if (store.step === 1) {
    return (
      <WizardFrame
        title="What do you do?"
        subtitle="Pick the professions that best describe your practice."
        step={1}
        status={status}
        busy={busy}
        onSkip={() => void finish(true)}
        onSelectStep={setStep}
      >
        <ProfessionsStep
          professions={store.professions}
          selected={store.selectedProfessions}
          onToggle={toggleProfession}
          disabled={busy}
        />
        <Box className={classes.actionsRow}>
          <Group gap="xs">
            <Button
              type="button"
              variant="default"
              radius="md"
              disabled={busy}
              onClick={() => setStep(0)}
            >
              Back
            </Button>
            <Button
              type="button"
              variant="subtle"
              color="stone"
              disabled={busy}
              onClick={() => void finish(true)}
            >
              {store.skipping ? "Skipping…" : "Skip for now"}
            </Button>
          </Group>
          <Button
            type="button"
            color="orange"
            radius="md"
            loading={store.submitting}
            disabled={busy}
            onClick={() => void goProfessions()}
          >
            Continue
          </Button>
        </Box>
      </WizardFrame>
    );
  }

  return (
    <WizardFrame
      title="What are your specializations?"
      subtitle="Choose the areas where you help clients most."
      step={2}
      status={status}
      busy={busy}
      onSkip={() => void finish(true)}
      onSelectStep={setStep}
    >
      <SpecializationsStep
        specializations={store.specializations}
        selected={store.selectedSpecializations}
        onToggle={toggleSpecialization}
        disabled={busy}
      />
      <Box className={classes.actionsRow}>
        <Group gap="xs">
          <Button
            type="button"
            variant="default"
            radius="md"
            disabled={busy}
            onClick={() => setStep(1)}
          >
            Back
          </Button>
          <Button
            type="button"
            variant="subtle"
            color="stone"
            disabled={busy}
            onClick={() => void finish(true)}
          >
            {store.skipping ? "Skipping…" : "Skip for now"}
          </Button>
        </Group>
        <Button
          type="button"
          color="orange"
          radius="md"
          loading={store.submitting}
          disabled={busy}
          onClick={() => void goSpecializations()}
        >
          Finish setup
        </Button>
      </Box>
    </WizardFrame>
  );
}

export { WizardFrame };
export type { WizardFrameProps } from "./wizard-frame.component";
