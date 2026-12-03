"use client";

import React from "react";
import { PasswordInput, SimpleGrid, Stack, TextInput } from "@mantine/core";
import { type UseFormReturnType } from "@repo/design/mantine";
import { Lock, Mail, User } from "@repo/design/lucide";
import type { RegisterFormData } from "../schemas/register.schema";

export interface RegisterCredentialsFieldsProps {
  form: UseFormReturnType<RegisterFormData>;
  disabled?: boolean;
}

/**
 * Leaf component rendering expert registration name, email, and password inputs
 * wired to Mantine's uncontrolled `useForm` with `aibTheme` styling.
 *
 * @param props - Mantine form instance and disabled state
 * @returns Mantine form field stack for registration credentials
 */
export const RegisterCredentialsFields: React.FC<
  RegisterCredentialsFieldsProps
> = ({ form, disabled = false }) => {
  return (
    <Stack gap="md">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        <TextInput
          label="First Name"
          placeholder="Aarav"
          autoComplete="given-name"
          required
          withAsterisk={false}
          disabled={disabled}
          size="md"
          radius="xl"
          leftSection={<User size={16} />}
          key={form.key("firstName")}
          {...form.getInputProps("firstName")}
        />

        <TextInput
          label="Last Name (Optional)"
          placeholder="Sharma"
          autoComplete="family-name"
          disabled={disabled}
          size="md"
          radius="xl"
          leftSection={<User size={16} />}
          key={form.key("lastName")}
          {...form.getInputProps("lastName")}
        />
      </SimpleGrid>

      <TextInput
        type="email"
        label="Email Address"
        placeholder="expert@example.com"
        autoComplete="email"
        required
        withAsterisk={false}
        disabled={disabled}
        size="md"
        radius="xl"
        leftSection={<Mail size={16} />}
        key={form.key("email")}
        {...form.getInputProps("email")}
      />

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
        <PasswordInput
          label="Password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          required
          withAsterisk={false}
          disabled={disabled}
          size="md"
          radius="xl"
          leftSection={<Lock size={16} />}
          key={form.key("password")}
          {...form.getInputProps("password")}
        />

        <PasswordInput
          label="Confirm Password"
          placeholder="Re-enter password"
          autoComplete="new-password"
          required
          withAsterisk={false}
          disabled={disabled}
          size="md"
          radius="xl"
          leftSection={<Lock size={16} />}
          key={form.key("confirmPassword")}
          {...form.getInputProps("confirmPassword")}
        />
      </SimpleGrid>
    </Stack>
  );
};
