"use client";

import { useEffect } from "react";
import { z } from "zod";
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
import { schemaResolver, useForm } from "@repo/design/mantine";
import { toast } from "react-toastify";
import apiV2 from "@/api/apiV2";
import { API_ROUTES } from "@/utils/api.routes";
import { ProfileStep } from "./profile-step.component";
import classes from "./onboarding-wizard.module.css";

const personalInfoStepSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, { message: "Full name must be at least 2 characters" })
    .max(120, { message: "Full name is too long" }),
  gender: z.enum(["male", "female", "other"], {
    message: "Select a gender",
  }),
  phone: z.string().trim().max(20, { message: "Phone number is too long" }).optional(),
  date_of_birth: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const parsed = new Date(val);
        if (Number.isNaN(parsed.getTime())) return false;
        const minAdult = new Date();
        minAdult.setFullYear(minAdult.getFullYear() - 18);
        return parsed <= minAdult;
      },
      { message: "Must be at least 18 years old" },
    ),
  experience_in_years: z.coerce
    .number()
    .int({ message: "Must be a whole number" })
    .min(0, { message: "Cannot be negative" })
    .max(80, { message: "Enter a valid number of years" }),
  languages: z.string().trim().optional(),
  about_me: z.string().trim().max(1500, { message: "Keep intro under 1500 chars" }).optional(),
});

export type PersonalInfoStepValues = z.infer<typeof personalInfoStepSchema>;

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
      full_name: initialValues.full_name || "",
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
      full_name: initialValues.full_name || "",
      gender: initialValues.gender || "other",
      phone: initialValues.phone || "",
      date_of_birth: initialValues.date_of_birth || "",
      experience_in_years: initialValues.experience_in_years ?? 0,
      languages: initialValues.languages || "",
      about_me: initialValues.about_me || "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialValues.full_name,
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
      full_name: values.full_name.trim(),
      gender: values.gender,
      phone: values.phone?.trim() || undefined,
      date_of_birth: values.date_of_birth || undefined,
      experience_in_years: Number(values.experience_in_years) || 0,
      languages: languages.length > 0 ? languages : undefined,
      about_me: values.about_me?.trim() || undefined,
    });

    if (!result.ok) {
      toast.error(result.error?.message || "Failed to save personal info");
      return;
    }

    onSaved(values);
  };

  const disabled = busy || form.submitting;

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Box mb="lg">
        <ProfileStep
          fullName={initialValues.full_name || ""}
          avatarUrl={avatarUrl}
          onAvatarUploaded={onAvatarUploaded}
          disabled={disabled}
        />
      </Box>

      <Grid gap="md">
        <GridCol span={{ base: 12, sm: 6 }}>
          <TextInput
            label="Full name"
            placeholder="Your full name"
            radius="md"
            withAsterisk
            disabled={disabled}
            key={form.key("full_name")}
            {...form.getInputProps("full_name")}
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

        <GridCol span={{ base: 12, sm: 4 }}>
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

        <GridCol span={{ base: 12, sm: 4 }}>
          <TextInput
            type="date"
            label="Date of birth"
            radius="md"
            disabled={disabled}
            key={form.key("date_of_birth")}
            {...form.getInputProps("date_of_birth")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 4 }}>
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
