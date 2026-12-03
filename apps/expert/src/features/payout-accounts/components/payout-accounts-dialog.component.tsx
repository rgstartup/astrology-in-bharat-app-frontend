"use client";

import {
  Alert,
  Button,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { type UseFormReturnType } from "@repo/design/mantine";
import { CreditCard, ShieldCheck } from "@repo/design/lucide";
import type { InitiatePayoutOnboardingOutput } from "@/features/payout-accounts/api";

interface PayoutAccountsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formSpec: InitiatePayoutOnboardingOutput | null;
  submitting: boolean;
  form: UseFormReturnType<Record<string, string>>;
  onSubmit: (data: Record<string, string>) => void;
  onCancel: () => void;
  /** Show the trigger "Link Bank Account" button when closed (default true). */
  showTrigger?: boolean;
}

const FIELD_META: Record<string, { label: string; placeholder: string }> = {
  account_holder_name: {
    label: "Account Holder Name",
    placeholder: "e.g. Aarav Sharma",
  },
  account_number: {
    label: "Account Number",
    placeholder: "e.g. 50100012345678",
  },
  ifsc: {
    label: "IFSC Code",
    placeholder: "e.g. HDFC0001234",
  },
};

function getFieldMeta(field: string) {
  const mapped = FIELD_META[field];
  if (mapped) return mapped;
  const label = field
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return { label, placeholder: `Enter ${label.toLowerCase()}` };
}

/**
 * Mantine Modal dialog for linking an expert bank account via RazorpayX.
 *
 * @param props - Modal visibility, form instance, field spec, and submit handlers
 * @returns Mantine Modal element
 */
export function PayoutAccountsDialog({
  open,
  onOpenChange,
  formSpec,
  submitting,
  form,
  onSubmit,
  onCancel,
  showTrigger = true,
}: PayoutAccountsDialogProps) {
  return (
    <>
      {showTrigger && (
        <Button
          onClick={() => onOpenChange(true)}
          loading={submitting}
          leftSection={<CreditCard size={16} />}
        >
          Link Bank Account
        </Button>
      )}

      <Modal
        opened={open}
        onClose={() => onOpenChange(false)}
        title="Link Bank Account"
        centered
        size="md"
        radius="md"
        zIndex={300}
        overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
      >
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            Enter your bank account details to link your payout account via RazorpayX.
          </Text>

          <Alert
            variant="light"
            color="orange"
            radius="md"
            icon={<ShieldCheck size={16} />}
          >
            <Text size="xs">
              Your bank details are encrypted and verified securely via RazorpayX before payouts are enabled.
            </Text>
          </Alert>

          <form onSubmit={form.onSubmit(onSubmit)} noValidate>
            <Stack gap="md">
              {formSpec?.fields?.map((field) => {
                const meta = getFieldMeta(field);
                return (
                  <TextInput
                    key={form.key(field)}
                    label={meta.label}
                    placeholder={meta.placeholder}
                    required
                    size="md"
                    autoComplete="off"
                    disabled={submitting}
                    {...form.getInputProps(field)}
                  />
                );
              })}

              <Group justify="flex-end" gap="sm" mt="xs">
                <Button
                  type="button"
                  variant="default"
                  onClick={onCancel}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={submitting}>
                  Link Bank Account
                </Button>
              </Group>
            </Stack>
          </form>
        </Stack>
      </Modal>
    </>
  );
}
