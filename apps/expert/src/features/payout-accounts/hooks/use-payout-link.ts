"use client";

import { useCallback, useState } from "react";
import { useForm } from "@repo/design/mantine";
import {
  initiatePayoutOnboarding,
  completePayoutOnboarding,
  type InitiatePayoutOnboardingInput,
  type CompletePayoutOnboardingInput,
  type InitiatePayoutOnboardingOutput,
} from "@/features/payout-accounts/api";
import { getErrorMessage } from "@repo/lib";

export function usePayoutLink() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formSpec, setFormSpec] =
    useState<InitiatePayoutOnboardingOutput | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<Record<string, string>>({
    mode: "uncontrolled",
    initialValues: {
      account_holder_name: "",
      account_number: "",
      ifsc: "",
    },
    validate: (values) => {
      const errors: Record<string, string> = {};
      const activeFields = formSpec?.fields ?? [];
      for (const field of activeFields) {
        if (!values[field]?.trim()) {
          errors[field] = "This field is required";
        }
      }
      return errors;
    },
  });

  const handleLinkAccount = useCallback(async () => {
    const redirectUri =
      typeof window !== "undefined"
        ? `${window.location.origin}/dashboard/payout-accounts`
        : "";
    const input: InitiatePayoutOnboardingInput = {
      providerCode: "razorpayx",
      redirectUri,
    };

    const result = await initiatePayoutOnboarding(input);
    if (result.ok && result.data) {
      if (result.data.type === "redirect" && result.data.url) {
        window.location.href = result.data.url;
      } else if (result.data.type === "form") {
        const defaults: Record<string, string> = {};
        result.data.fields?.forEach((field) => {
          defaults[field] = "";
        });
        form.setInitialValues(defaults);
        form.reset();
        setFormSpec(result.data);
        setDialogOpen(true);
      } else {
        throw new Error("Unexpected response from provider.");
      }
    } else {
      throw new Error(
        getErrorMessage(result.error) ||
          "Failed to start payout onboarding. Please try again.",
      );
    }
  }, [form]);

  const handleFormSubmit = useCallback(
    async (data: Record<string, string>) => {
      if (!formSpec) return;
      setSubmitting(true);
      const input: CompletePayoutOnboardingInput = {
        onboardingId: formSpec.onboardingId,
        accountHolderName: data.account_holder_name?.trim() || undefined,
        accountNumber: data.account_number?.trim() || undefined,
        ifsc: data.ifsc?.trim().toUpperCase() || undefined,
      };
      const result = await completePayoutOnboarding(input);
      setSubmitting(false);
      if (result.ok && result.data) {
        setDialogOpen(false);
        setFormSpec(null);
        form.reset();
        return {
          ok: true as const,
          text: `Payout account linked (${result.data.providerReference}).`,
        };
      }
      return {
        ok: false as const,
        text:
          getErrorMessage(result.error) ||
          "Failed to complete payout onboarding. Please try again.",
      };
    },
    [formSpec, form],
  );

  return {
    dialogOpen,
    setDialogOpen,
    formSpec,
    submitting,
    form,
    handleLinkAccount,
    handleFormSubmit,
  };
}
