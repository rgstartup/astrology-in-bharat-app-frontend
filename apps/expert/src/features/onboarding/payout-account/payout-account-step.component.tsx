"use client";

import {
  Alert,
  Box,
  Button,
  Grid,
  GridCol,
  Group,
  Text,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm, notifications } from "@repo/design/mantine";
import { Shield } from "@repo/design/lucide";
import { getErrorMessage } from "@repo/lib";
import {
  completePayoutOnboarding,
  initiatePayoutOnboarding,
} from "@/features/payout-accounts/api";
import {
  payoutAccountStepSchema,
  type PayoutAccountStepValues,
} from "./payout-account.schema";
import classes from "../shared/onboarding-wizard.module.css";

interface PayoutAccountStepProps {
  defaultAccountHolderName?: string;
  busy: boolean;
  onBack: () => void;
  onSkip: () => void;
  onSaved: () => void;
}

export function PayoutAccountStep({
  defaultAccountHolderName = "",
  busy,
  onBack,
  onSkip,
  onSaved,
}: PayoutAccountStepProps) {
  const form = useForm<PayoutAccountStepValues>({
    mode: "uncontrolled",
    initialValues: {
      account_holder_name: defaultAccountHolderName,
      account_number: "",
      ifsc: "",
    },
    validate: schemaResolver(payoutAccountStepSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  const handleSubmit = async (values: PayoutAccountStepValues) => {
    const redirectUri =
      typeof window !== "undefined"
        ? `${window.location.origin}/dashboard/payout-accounts`
        : "";

    const initResult = await initiatePayoutOnboarding({
      providerCode: "razorpayx",
      redirectUri,
    });

    if (!initResult.ok || !initResult.data) {
      notifications.show({ message: getErrorMessage(initResult.error) ||
          "Failed to start payout account setup", color: "red" });
      return;
    }

    if (initResult.data.type === "redirect" && initResult.data.url) {
      window.location.href = initResult.data.url;
      return;
    }

    const completeResult = await completePayoutOnboarding({
      onboardingId: initResult.data.onboardingId,
      accountHolderName: values.account_holder_name.trim(),
      accountNumber: values.account_number.trim(),
      ifsc: values.ifsc.trim().toUpperCase(),
    });

    if (!completeResult.ok) {
      notifications.show({ message: getErrorMessage(completeResult.error) ||
          "Failed to link payout account", color: "red" });
      return;
    }

    notifications.show({ message: "Payout account linked", color: "green" });
    onSaved();
  };

  const disabled = busy || form.submitting;

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Alert
        color="stone"
        variant="light"
        radius="md"
        mb="lg"
        icon={<Shield size={16} />}
      >
        <Text size="xs" c="var(--app-text-muted)">
          Your bank details are verified and stored securely through our payout
          partner. You can manage payout accounts later from Payout Accounts.
        </Text>
      </Alert>

      <Grid gap="md">
        <GridCol span={12}>
          <TextInput
            label="Account holder name"
            placeholder="Name as on bank account"
            radius="md"
            withAsterisk
            disabled={disabled}
            key={form.key("account_holder_name")}
            {...form.getInputProps("account_holder_name")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 7 }}>
          <TextInput
            label="Account number"
            placeholder="Enter bank account number"
            radius="md"
            withAsterisk
            disabled={disabled}
            key={form.key("account_number")}
            {...form.getInputProps("account_number")}
          />
        </GridCol>

        <GridCol span={{ base: 12, sm: 5 }}>
          <TextInput
            label="IFSC code"
            placeholder="HDFC0001234"
            radius="md"
            withAsterisk
            disabled={disabled}
            key={form.key("ifsc")}
            {...form.getInputProps("ifsc")}
          />
        </GridCol>
      </Grid>

      <Box className={classes.actionsRow}>
        <Group gap="xs">
          <Button
            type="button"
            variant="default"
            radius="md"
            disabled={disabled}
            onClick={onBack}
          >
            Back
          </Button>
          <Button
            type="button"
            variant="subtle"
            color="stone"
            disabled={disabled}
            onClick={onSkip}
          >
            Skip for now
          </Button>
        </Group>
        <Button
          type="submit"
          color="orange"
          radius="md"
          loading={form.submitting}
          disabled={busy}
        >
          Link &amp; finish
        </Button>
      </Box>
    </form>
  );
}
