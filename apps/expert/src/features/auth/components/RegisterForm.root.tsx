"use client";

import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  Alert,
  Anchor,
  Badge,
  Box,
  Button,
  Divider,
  Group,
  Progress,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@repo/design/mantine";
import { AlertCircle, UserPlus } from "@repo/design/lucide";
import { resolvePostAuthDestination } from "@/features/onboarding/utils";
import { useAuthStore } from "@/store";
import { registerAction } from "../actions/register.action";
import {
  RegisterSchema,
  type RegisterFormData,
} from "../schemas/register.schema";
import { GoogleLoginButton } from "./GoogleLoginButton";
import { OtpVerification } from "./OtpVerification";
import { RegisterCredentialsFields } from "./RegisterCredentialsFields.component";
import classes from "./auth-register.module.css";

const PENDING_DRAFT_KEY = "expert_register_draft_v1";

export interface RegisterFormProps {
  onLoadingChange?: (loading: boolean) => void;
}

function getSubmitLabel(loading: boolean) {
  if (loading) return "Creating Account...";
  return "Create Account";
}

function savePendingDraft(data: RegisterFormData) {
  try {
    sessionStorage.setItem(
      PENDING_DRAFT_KEY,
      JSON.stringify({
        firstName: data.firstName,
        lastName: data.lastName ?? "",
        email: data.email,
      }),
    );
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

function clearPendingDraft() {
  try {
    sessionStorage.removeItem(PENDING_DRAFT_KEY);
  } catch {
    // Ignore storage errors.
  }
}

/**
 * Root orchestrator component for Expert Portal 2-step registration.
 * Uses uncontrolled `@mantine/form` with Zod `schemaResolver` and `aibTheme` tokens.
 *
 * @param props - Component props
 * @returns Mantine registration flow element
 */
export const RegisterForm: React.FC<RegisterFormProps> = ({
  onLoadingChange,
}) => {
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [registeredData, setRegisteredData] = useState<RegisterFormData | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [restoredNotice, setRestoredNotice] = useState(false);

  const initAuth = useAuthStore((state) => state.init);

  const form = useForm<RegisterFormData>({
    mode: "uncontrolled",
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate: schemaResolver(RegisterSchema, { sync: true }),
    validateInputOnBlur: [
      "firstName",
      "lastName",
      "email",
      "password",
      "confirmPassword",
    ],
  });

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PENDING_DRAFT_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        firstName?: string;
        lastName?: string;
        email?: string;
      };
      if (parsed.firstName || parsed.email) {
        form.setValues({
          firstName: parsed.firstName ?? "",
          lastName: parsed.lastName ?? "",
          email: parsed.email ?? "",
        });
        form.clearErrors();
        setRestoredNotice(true);
      }
    } catch {
      // Ignore invalid draft JSON.
    }
    // Run once on mount to restore pending draft without re-triggering validation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateLoading = (val: boolean) => {
    setLoading(val);
    onLoadingChange?.(val);
  };

  const handleRegisterSubmit = async (data: RegisterFormData) => {
    updateLoading(true);
    setServerError("");

    try {
      const result = await registerAction(data);
      if (!result.ok) {
        setServerError(result.error.message);
        return;
      }
      savePendingDraft(data);
      setRestoredNotice(false);
      setRegisteredData(data);
      setStep("otp");
    } catch {
      setServerError(
        "Unable to reach the server. Please check your connection and try again.",
      );
    } finally {
      updateLoading(false);
    }
  };

  const handleVerifyOtp = async (otp: string): Promise<boolean> => {
    if (!registeredData) return false;
    updateLoading(true);
    setOtpError("");

    try {
      const result = await registerAction({ ...registeredData, otp });
      if (!result.ok) {
        setOtpError(result.error.message);
        return false;
      }

      clearPendingDraft();
      await initAuth(true);
      window.location.href = await resolvePostAuthDestination();
      return true;
    } catch {
      setOtpError(
        "Unable to verify right now. Please check your connection and try again.",
      );
      return false;
    } finally {
      updateLoading(false);
    }
  };

  const handleResendOtp = async (): Promise<boolean> => {
    if (!registeredData) return false;
    setOtpError("");
    try {
      const result = await registerAction({ ...registeredData, otp: undefined });
      if (!result.ok) {
        setOtpError(result.error.message);
        return false;
      }
      return true;
    } catch {
      setOtpError(
        "Unable to resend the code right now. Please check your connection.",
      );
      return false;
    }
  };

  if (step === "otp" && registeredData) {
    return (
      <OtpVerification
        email={registeredData.email}
        stepLabel="Step 2 of 2 — Verify email"
        submitLabel="Verify & Create Account"
        onBack={() => {
          setStep("credentials");
          setOtpError("");
        }}
        onResend={handleResendOtp}
        onVerify={handleVerifyOtp}
        loading={loading}
        errorMessage={otpError}
      />
    );
  }

  const isAlreadyRegistered = serverError
    .toLowerCase()
    .includes("already registered");

  return (
    <Stack gap="md">
      <Stack gap={6}>
        <Group justify="space-between" align="center" wrap="wrap" gap="xs">
          <Badge variant="light" color="aibOrange" radius="xl" size="md">
            Astrology in Bharat &middot; Expert Portal
          </Badge>
          <Text size="xs" fw={600} c="#6B5B5B">
            Step 1 of 2
          </Text>
        </Group>
        <Progress
          value={50}
          size="xs"
          radius="xl"
          color="aibOrange"
          bg="#FFE9D9"
          aria-label="Registration progress: Step 1 of 2"
        />
      </Stack>

      <Stack gap={4}>
        <Title order={1} fz={{ base: 28, sm: 32 }} fw={700} c="#2B1A1A">
          Create your account
        </Title>

        <Group gap={6}>
          <Text size="sm" c="#6B5B5B">
            Already have an account?
          </Text>
          <Anchor
            component={Link}
            href="/login"
            size="sm"
            fw={600}
            c="aibOrange.7"
          >
            Log in
          </Anchor>
        </Group>
      </Stack>

      <Box className={classes.mobileOnboardingStrip}>
        <Text size="xs" fw={600} c="#2B1A1A">
          What happens next:
        </Text>
        <Text size="xs" c="#6B5B5B">
          01 Create account &middot; 02 Complete astrologer profile &middot; 03 Set up payouts later
        </Text>
      </Box>

      {restoredNotice && (
        <Alert color="aibOrange" variant="light" radius="md">
          <Text size="xs" fw={500} c="#2B1A1A">
            Your previous details were restored. Re-enter your password to continue.
          </Text>
        </Alert>
      )}

      <GoogleLoginButton
        callback_url="/onboarding"
        onError={(err) => setServerError(err)}
        text="Sign up with Google"
        disabled={loading}
      />

      <Divider label="OR" labelPosition="center" color="#ECDCD2" />

      <form onSubmit={form.onSubmit(handleRegisterSubmit)} noValidate>
        <Stack gap="md">
          <RegisterCredentialsFields form={form} disabled={loading} />

          {serverError && (
            <Alert
              color="red"
              variant="light"
              radius="md"
              icon={<AlertCircle size={16} />}
            >
              <Group justify="space-between" gap="xs">
                <Text size="xs" fw={600} c="red.8">
                  {serverError}
                </Text>
                {isAlreadyRegistered && (
                  <Anchor
                    component={Link}
                    href="/login"
                    size="xs"
                    fw={700}
                    c="aibOrange.7"
                  >
                    Log in &rarr;
                  </Anchor>
                )}
              </Group>
            </Alert>
          )}

          <Button
            type="submit"
            fullWidth
            size="md"
            radius="xl"
            color="aibOrange"
            loading={loading}
            rightSection={<UserPlus size={18} />}
          >
            {getSubmitLabel(loading)}
          </Button>

          <Text size="xs" c="#6B5B5B" ta="center">
            By continuing, you agree to our{" "}
            <Anchor
              component={Link}
              href="/terms"
              size="xs"
              fw={600}
              c="aibOrange.7"
            >
              terms and conditions
            </Anchor>
            .
          </Text>
        </Stack>
      </form>
    </Stack>
  );
};

export default RegisterForm;
