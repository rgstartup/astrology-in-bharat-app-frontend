"use client";

import React, { useEffect, useState, type FormEvent } from "react";
import {
  Alert,
  Button,
  Group,
  Paper,
  PinInput,
  Progress,
  Stack,
  Text,
  ThemeIcon,
  Title,
  VisuallyHidden,
} from "@mantine/core";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  MailCheck,
} from "@repo/design/lucide";
import classes from "./auth-register.module.css";

export interface OtpVerificationProps {
  email: string;
  onBack: () => void;
  onResend: () => Promise<boolean | void>;
  onVerify: (otp: string) => Promise<boolean | void>;
  loading?: boolean;
  errorMessage?: string;
  onSuccess?: () => void;
  stepLabel?: string;
  submitLabel?: string;
}

function getButtonLabel(
  loading: boolean,
  verified: boolean,
  submitLabel: string,
) {
  if (loading) return "Verifying Code...";
  if (verified) return "Verified!";
  return submitLabel;
}

/**
 * OtpVerification component for the Expert Portal.
 * Renders a 6-digit Mantine PinInput verification form with accessible controls,
 * countdown resend confirmation, and auto-submit on completion.
 *
 * @param props - Component configuration props
 * @returns React component for verifying 6-digit email OTP
 */
export const OtpVerification: React.FC<OtpVerificationProps> = ({
  email,
  onBack,
  onResend,
  onVerify,
  loading = false,
  errorMessage,
  onSuccess,
  stepLabel = "Step 2 of 2 — Verify email",
  submitLabel = "Verify & Sign In",
}) => {
  const [otp, setOtp] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [resendNotice, setResendNotice] = useState("");
  const [verifyStatus, setVerifyStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  useEffect(() => {
    if (errorMessage) {
      setVerifyStatus("error");
    }
  }, [errorMessage]);

  const submitCode = async (code: string) => {
    if (code.length !== 6 || loading || isResending) return;

    setVerifyStatus("idle");
    setResendNotice("");
    try {
      const result = await onVerify(code);
      if (result === false) {
        setVerifyStatus("error");
        return;
      }
      setVerifyStatus("success");
      onSuccess?.();
    } catch {
      setVerifyStatus("error");
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending || loading) return;
    setIsResending(true);
    setVerifyStatus("idle");
    setResendNotice("");
    try {
      const result = await onResend();
      if (result !== false) {
        setCountdown(60);
        setOtp("");
        setResendNotice(`New code sent to ${email}`);
      }
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submitCode(otp);
  };

  const handleOtpChange = (value: string) => {
    setOtp(value);
    if (verifyStatus !== "idle") {
      setVerifyStatus("idle");
    }
  };

  const isVerified = verifyStatus === "success";
  const hasError = verifyStatus === "error" || Boolean(errorMessage);

  return (
    <Stack gap="lg">
      <VisuallyHidden aria-live="polite">
        {resendNotice || `${stepLabel}. Enter the 6-digit code sent to ${email}.`}
      </VisuallyHidden>

      <Stack gap="xs">
        <Text size="xs" fw={600} c="#6B5B5B" ta="center">
          {stepLabel}
        </Text>
        <Progress
          value={100}
          size="xs"
          radius="xl"
          bg="#FFE9D9"
          aria-label="Registration progress: Step 2 of 2"
        />
      </Stack>

      <Stack gap={4} ta="center">
        <Title order={2} fz={{ base: 26, sm: 28 }} fw={700} c="#2B1A1A">
          Verify your email
        </Title>
        <Text size="sm" c="#6B5B5B">
          Enter the 6-digit code sent to your email to complete verification.
        </Text>
      </Stack>

      {errorMessage && (
        <Alert
          color="red"
          variant="light"
          radius="md"
          icon={<AlertCircle size={16} />}
        >
          <Text size="xs" fw={600} c="red.8">
            {errorMessage}
          </Text>
        </Alert>
      )}

      {resendNotice && (
        <Alert color="green" variant="light" radius="md">
          <Text size="xs" fw={600} c="#2B1A1A">
            {resendNotice}
          </Text>
        </Alert>
      )}

      <Paper withBorder radius="md" p="sm">
        <Group justify="space-between" wrap="nowrap" gap="sm">
          <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
            <ThemeIcon variant="light" size="lg" radius="xl">
              <MailCheck size={18} />
            </ThemeIcon>
            <Stack gap={0} style={{ minWidth: 0 }}>
              <Text size="xs" fw={600} c="#2B1A1A">
                Verification Code Sent
              </Text>
              <Text size="xs" c="#6B5B5B" truncate="end">
                {email}
              </Text>
            </Stack>
          </Group>

          <Button
            type="button"
            variant="subtle"
            size="xs"
            radius="xl"
            onClick={onBack}
            leftSection={<ArrowLeft size={14} />}
          >
            Change email
          </Button>
        </Group>
      </Paper>

      <form onSubmit={handleSubmit} noValidate>
        <Stack gap="lg" align="center">
          <PinInput
            length={6}
            type="number"
            oneTimeCode
            autoFocus
            size="md"
            value={otp}
            onChange={handleOtpChange}
            onComplete={(value) => {
              void submitCode(value);
            }}
            error={hasError}
            disabled={loading || isVerified}
            aria-label="OTP digits"
          />

          <Button
            type="submit"
            fullWidth
            size="md"
            radius="xl"
            loading={loading}
            disabled={isResending || otp.length !== 6 || isVerified}
            leftSection={isVerified ? <CheckCircle2 size={18} /> : undefined}
          >
            {getButtonLabel(loading, isVerified, submitLabel)}
          </Button>

          <Stack gap={4} align="center">
            {countdown > 0 && (
              <Text size="xs" c="#6B5B5B">
                Resend code in{" "}
                <Text
                  span
                  fw={700}
                  c="var(--color-primary-hover, #D95A10)"
                  ff="monospace"
                >
                  {countdown}s
                </Text>
              </Text>
            )}
            {countdown <= 0 && (
              <Group gap={4}>
                <Text size="xs" c="#6B5B5B">
                  Didn&apos;t receive the code?
                </Text>
                <Button
                  type="button"
                  variant="subtle"
                  size="xs"
                  radius="xl"
                  onClick={handleResend}
                  disabled={isResending || loading}
                >
                  {isResending ? "Resending..." : "Resend Code"}
                </Button>
              </Group>
            )}
            <Text size="xs" c="#6B5B5B" ta="center">
              Check your spam or promotions folder if you don&apos;t see it within a minute.
            </Text>
          </Stack>
        </Stack>
      </form>
    </Stack>
  );
};

export default OtpVerification;
