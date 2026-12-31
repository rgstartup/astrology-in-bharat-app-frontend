"use client";

import { useEffect } from "react";
import {
  Box,
  Button,
  Grid,
  GridCol,
  NumberInput,
  Select,
  Textarea,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm, notifications } from "@repo/design/mantine";
import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import {
  personalInfoStepSchema,
  type PersonalInfoStepValues,
} from "./personal-info.schema";
import { ProfileStep } from "./profile-step.component";
import classes from "../shared/onboarding-wizard.module.css";

interface PersonalInfoStepProps {
  initialValues: Partial<PersonalInfoStepValues>;
  avatarUrl: string | null;
  onAvatarUploaded: (url: string | null) => void;
  busy: boolean;
  onSkip: () => void;
  onSaved: (values: PersonalInfoStepValues) => void;
}

export function PersonalInfoStep({
  initialValues,
  avatarUrl,
  onAvatarUploaded,
  busy,
  onSkip,
  onSaved,
}: PersonalInfoStepProps) {
  const form = useForm<PersonalInfoStepValues>({
    mode: "uncontrolled",
    initialValues: {
      first_name: initialValues.first_name || "",
      last_name: initialValues.last_name || "",
      gender: initialValues.gender || "other",
      phone: initialValues.phone || "",
      date_of_birth: initialValues.date_of_birth || "",
      experience_in_years: initialValues.experience_in_years ?? 0,
      languages: initialValues.languages || "",
      about_me: initialValues.about_me || "",
    },
    validate: schemaResolver(personalInfoStepSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    form.initialize({
      first_name: initialValues.first_name || "",
      last_name: initialValues.last_name || "",
      gender: initialValues.gender || "other",
      phone: initialValues.phone || "",
      date_of_birth: initialValues.date_of_birth || "",
      experience_in_years: initialValues.experience_in_years ?? 0,
      languages: initialValues.languages || "",
      about_me: initialValues.about_me || "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialValues.first_name,
    initialValues.last_name,
    initialValues.gender,
    initialValues.phone,
    initialValues.date_of_birth,
    initialValues.experience_in_years,
    initialValues.languages,
    initialValues.about_me,
  ]);

  const handleSubmit = async (values: PersonalInfoStepValues) => {
    const languages = (values.languages || "")
      .split(",")
      .map((l) => l.trim())
      .filter(Boolean);

    const result = await apiV2.patch(API_ROUTES.ACCOUNT.PERSONAL_INFO, {
      first_name: values.first_name.trim(),
      last_name: values.last_name?.trim() || undefined,
      gender: values.gender,
      phone: values.phone?.trim() || undefined,
      date_of_birth: values.date_of_birth || undefined,
      experience_in_years: Number(values.experience_in_years) || 0,
      languages: languages.length > 0 ? languages : undefined,
      about_me: values.about_me?.trim() || undefined,
    });

    if (!result.ok) {
      notifications.show({ message: result.error?.message || "Failed to save personal info", color: "red" });
      return;
    }

    onSaved(values);
  };

  const disabled = busy || form.submitting;
  const displayName = [initialValues.first_name, initialValues.last_name]
    .filter(Boolean)
    .join(" ");

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Box mb="lg">
        <ProfileStep
          fullName={displayName}
          avatarUrl={avatarUrl}
          onAvatarUploaded={onAvatarUploaded}
          disabled={disabled}
        />
      </Box>

      <Grid gap="md">
        <GridCol span={{ base: 12, sm: 6 }}>
          <TextInput
            label="First name"
            placeholder="First name"
            radius="md"
            withAsterisk
            disabled={disabled}
            key={form.key("first_name")}
            {...form.getInputProps("first_name")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 6 }}>
          <TextInput
            label="Last name"
            placeholder="Last name"
            radius="md"
            disabled={disabled}
            key={form.key("last_name")}
            {...form.getInputProps("last_name")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 6 }}>
          <TextInput
            label="Phone number"
            placeholder="+91 9876543210"
            radius="md"
            disabled={disabled}
            key={form.key("phone")}
            {...form.getInputProps("phone")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 6 }}>
          <Select
            label="Gender"
            radius="md"
            disabled={disabled}
            data={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
              { value: "other", label: "Other" },
            ]}
            key={form.key("gender")}
            {...form.getInputProps("gender")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 6 }}>
          <TextInput
            type="date"
            label="Date of birth"
            radius="md"
            disabled={disabled}
            key={form.key("date_of_birth")}
            {...form.getInputProps("date_of_birth")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 6 }}>
          <NumberInput
            label="Experience (years)"
            min={0}
            max={80}
            radius="md"
            disabled={disabled}
            key={form.key("experience_in_years")}
            {...form.getInputProps("experience_in_years")}
          />
        </GridCol>

        <GridCol span={12}>
          <TextInput
            label="Languages"
            description="Comma separated"
            placeholder="Hindi, English, Sanskrit"
            radius="md"
            disabled={disabled}
            key={form.key("languages")}
            {...form.getInputProps("languages")}
          />
        </GridCol>

        <GridCol span={12}>
          <Textarea
            label="About you"
            placeholder="Tell clients about your experience and practice"
            minRows={3}
            autosize
            radius="md"
            disabled={disabled}
            key={form.key("about_me")}
            {...form.getInputProps("about_me")}
          />
        </GridCol>
      </Grid>

      <Box className={classes.actionsRow}>
        <Button
          type="button"
          variant="subtle"
          color="stone"
          disabled={disabled}
          onClick={onSkip}
        >
          Skip for now
        </Button>
        <Button
          type="submit"
          color="orange"
          radius="md"
          loading={form.submitting}
          disabled={busy}
        >
          Save &amp; continue
        </Button>
      </Box>
    </form>
  );
}
