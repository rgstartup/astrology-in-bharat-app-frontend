"use client";

import React from "react";
import { PasswordInput, Stack, TextInput } from "@mantine/core";
import { type UseFormReturnType } from "@repo/design/mantine";
import { Lock, Mail } from "@repo/design/lucide";
import type { LoginFormData } from "../schemas/login.schema";

export interface LoginCredentialsFieldsProps {
  form: UseFormReturnType<LoginFormData>;
  disabled?: boolean;
}

/**
 * Leaf component rendering expert login email and password inputs
 * wired to Mantine's uncontrolled `useForm` with `aibTheme` styling.
 *
 * @param props - Mantine form instance and disabled state
 * @returns Mantine form field stack for login credentials
 */
export const LoginCredentialsFields: React.FC<LoginCredentialsFieldsProps> = ({
  form,
  disabled = false,
}) => {
  return (
    <Stack gap="md">
      <TextInput
        label="Email address"
        placeholder="expert@example.com"
        autoComplete="email"
        required
        disabled={disabled}
        size="md"
        radius="xl"
        leftSection={<Mail size={16} />}
        key={form.key("email")}
        {...form.getInputProps("email")}
      />

      <PasswordInput
        label="Password"
        placeholder="••••••••"
        autoComplete="current-password"
        required
        disabled={disabled}
        size="md"
        radius="xl"
        leftSection={<Lock size={16} />}
        key={form.key("password")}
        {...form.getInputProps("password")}
      />
    </Stack>
  );
};
