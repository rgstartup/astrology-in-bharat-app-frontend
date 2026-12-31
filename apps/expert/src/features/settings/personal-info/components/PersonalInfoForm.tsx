"use client";

import React, { useEffect, useState } from "react";
import { notify } from "@/lib/notify";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Collapse,
  Divider,
  Grid,
  GridCol,
  Group,
  NumberInput,
  Paper,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { schemaResolver, useForm } from "@repo/design/mantine";
import { ChevronDown, ChevronUp, Save } from "@repo/design/lucide";
import type { Profile } from "@/types/profile";
import { updatePersonalInfoApi } from "../api/update-personal-info";
import {
  personalInfoSchema,
  toPersonalInfoFormValues,
  toPersonalInfoPayload,
  type PersonalInfoFormValues,
} from "../schema/personal-info.schema";
import classes from "./personal-info.module.css";

export interface PersonalInfoFormProps {
  profile: Profile;
  onSaved?: (values: PersonalInfoFormValues) => void;
}

/**
 * Redesigned Personal Info settings form using Mantine uncontrolled `useForm`
 * from `@repo/design/mantine`, Zod validation via `schemaResolver`, and
 * direct API submission to `/expert/account/personal-info`.
 */
export function PersonalInfoForm({ profile, onSaved }: PersonalInfoFormProps) {
  const [addressOpen, setAddressOpen] = useState(false);

  const form = useForm<PersonalInfoFormValues>({
    mode: "uncontrolled",
    initialValues: toPersonalInfoFormValues(profile),
    validate: schemaResolver(personalInfoSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    form.initialize(toPersonalInfoFormValues(profile));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  const specs = (profile.specialization || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const handleSubmit = async (values: PersonalInfoFormValues) => {
    const payload = toPersonalInfoPayload(values, profile.name);
    const result = await updatePersonalInfoApi(payload);

    if (!result.ok) {
      const fieldErrors = result.error?.fieldErrors;
      if (fieldErrors) {
        const nextErrors: Record<string, string> = {};
        for (const [field, messages] of Object.entries(fieldErrors)) {
          if (messages?.length) {
            nextErrors[field] = messages[0]!;
          }
        }
        if (Object.keys(nextErrors).length > 0) {
          form.setErrors(nextErrors);
        }
      }
      notify.error(result.error?.message || "Failed to update personal info");
      return;
    }

    form.resetDirty(values);
    notify.success("Personal info updated");
    onSaved?.(values);
  };

  return (
    <Paper className={classes.card}>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="lg">
          <Box className={classes.profileHeader}>
            <Avatar
              src={profile.profilePic || undefined}
              name={profile.name || "Expert"}
              color="initials"
              size={64}
              radius="xl"
            />
            <Stack gap={4} style={{ minWidth: 0, flex: 1 }}>
              <Text size="lg" fw={600} c="var(--app-text)" truncate>
                {profile.name || "Expert"}
              </Text>
              <Text size="sm" c="dimmed" truncate>
                {profile.email}
              </Text>
              <Group gap={6} mt={2}>
                <Badge
                  size="sm"
                  radius="xl"
                  variant="light"
                  color={profile.is_available ? "emerald" : "stone"}
                >
                  {profile.is_available ? "Available" : "Unavailable"}
                </Badge>
                {specs.slice(0, 3).map((spec) => (
                  <Badge
                    key={spec}
                    size="sm"
                    radius="xl"
                    variant="light"
                    color="orange"
                  >
                    {spec}
                  </Badge>
                ))}
              </Group>
            </Stack>
          </Box>

          <Grid gap="md">
            <GridCol span={{ base: 12, sm: 6 }}>
              <TextInput
                label="First Name"
                placeholder="First name"
                radius="md"
                withAsterisk
                key={form.key("first_name")}
                {...form.getInputProps("first_name")}
              />
            </GridCol>

            <GridCol span={{ base: 12, sm: 6 }}>
              <TextInput
                label="Last Name"
                placeholder="Last name"
                radius="md"
                key={form.key("last_name")}
                {...form.getInputProps("last_name")}
              />
            </GridCol>

            <GridCol span={{ base: 12, sm: 6 }}>
              <TextInput
                label="Mobile Number"
                placeholder="+91 9876543210"
                radius="md"
                key={form.key("phoneNumber")}
                {...form.getInputProps("phoneNumber")}
              />
            </GridCol>

            <GridCol span={{ base: 12, sm: 6 }}>
              <Select
                label="Gender"
                radius="md"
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
                label="Date of Birth"
                radius="md"
                key={form.key("date_of_birth")}
                {...form.getInputProps("date_of_birth")}
              />
            </GridCol>

            <GridCol span={{ base: 12, sm: 6 }}>
              <NumberInput
                label="Experience (Years)"
                min={0}
                max={80}
                radius="md"
                key={form.key("experience_in_years")}
                {...form.getInputProps("experience_in_years")}
              />
            </GridCol>

            <GridCol span={{ base: 12, sm: 6 }}>
              <TextInput
                label="Languages"
                description="Comma separated"
                placeholder="Hindi, English, Punjabi"
                radius="md"
                key={form.key("languages")}
                {...form.getInputProps("languages")}
              />
            </GridCol>

            <GridCol span={{ base: 12, sm: 6 }}>
              <TextInput
                label="Specializations"
                description="Comma separated"
                placeholder="Vedic Astrology, Tarot Reading"
                radius="md"
                key={form.key("specialization")}
                {...form.getInputProps("specialization")}
              />
            </GridCol>

            <GridCol span={12}>
              <Textarea
                label="About"
                placeholder="Write a brief introduction for clients..."
                minRows={3}
                autosize
                radius="md"
                key={form.key("about")}
                {...form.getInputProps("about")}
              />
            </GridCol>

            <GridCol span={12}>
              <Textarea
                label="Bio"
                placeholder="Share your background, lineage, and approach..."
                minRows={3}
                autosize
                radius="md"
                key={form.key("bio")}
                {...form.getInputProps("bio")}
              />
            </GridCol>
          </Grid>

          <Divider color="var(--app-border)" />

          <Box>
            <UnstyledButton
              type="button"
              onClick={() => setAddressOpen((prev) => !prev)}
              className={classes.addressToggle}
            >
              <Text size="sm" fw={600} c="var(--app-text)">
                Address Details
              </Text>
              {addressOpen ? (
                <ChevronUp size={16} color="var(--app-text-muted)" />
              ) : (
                <ChevronDown size={16} color="var(--app-text-muted)" />
              )}
            </UnstyledButton>

            <Collapse expanded={addressOpen}>
              <Grid gap="md" mt="sm">
                <GridCol span={{ base: 12, sm: 6 }}>
                  <TextInput
                    label="House / Office No"
                    placeholder="Flat, building, or street"
                    radius="md"
                    key={form.key("houseNo")}
                    {...form.getInputProps("houseNo")}
                  />
                </GridCol>
                <GridCol span={{ base: 12, sm: 6 }}>
                  <TextInput
                    label="District"
                    placeholder="Enter district"
                    radius="md"
                    key={form.key("district")}
                    {...form.getInputProps("district")}
                  />
                </GridCol>
                <GridCol span={{ base: 12, sm: 4 }}>
                  <TextInput
                    label="State"
                    placeholder="Enter state"
                    radius="md"
                    key={form.key("state")}
                    {...form.getInputProps("state")}
                  />
                </GridCol>
                <GridCol span={{ base: 12, sm: 4 }}>
                  <TextInput
                    label="Country"
                    placeholder="Enter country"
                    radius="md"
                    key={form.key("country")}
                    {...form.getInputProps("country")}
                  />
                </GridCol>
                <GridCol span={{ base: 12, sm: 4 }}>
                  <TextInput
                    label="Pincode"
                    placeholder="Enter pincode"
                    radius="md"
                    key={form.key("pincode")}
                    {...form.getInputProps("pincode")}
                  />
                </GridCol>
              </Grid>
            </Collapse>
          </Box>

          <Box className={classes.actionsBar}>
            <Button
              type="button"
              variant="default"
              radius="md"
              disabled={!form.isDirty() || form.submitting}
              onClick={() => form.reset()}
            >
              Discard
            </Button>
            <Button
              type="submit"
              radius="md"
              color="orange"
              loading={form.submitting}
              disabled={!form.isDirty()}
              leftSection={<Save size={16} />}
            >
              Save Changes
            </Button>
          </Box>
        </Stack>
      </form>
    </Paper>
  );
}
