"use client";

import { Alert } from "@mantine/core";
import { AlertCircle, CheckCircle2 } from "@repo/design/lucide";

interface PayoutMessageBannerProps {
  message: { type: "success" | "error"; text: string } | null;
  onDismiss: () => void;
}

/**
 * Mantine Alert banner for payout-account action feedback.
 *
 * @param props - Message payload and dismiss handler
 * @returns Mantine Alert or null when no message is active
 */
export function PayoutMessageBanner({
  message,
  onDismiss,
}: PayoutMessageBannerProps) {
  if (!message) return null;

  const isSuccess = message.type === "success";

  return (
    <Alert
      color={isSuccess ? "green" : "red"}
      variant="light"
      radius="md"
      withCloseButton
      onClose={onDismiss}
      mb="md"
      icon={isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
    >
      {message.text}
    </Alert>
  );
}
