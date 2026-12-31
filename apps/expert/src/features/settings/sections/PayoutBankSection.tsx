"use client";

import { useCallback, useState, useTransition } from "react";
import { notify } from "@/lib/notify";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Grid,
  GridCol,
  Group,
  Text,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm } from "@repo/design/mantine";
import {
  CheckCircle2,
  Shield,
  Trash2,
  Wallet,
} from "@repo/design/lucide";
import { getErrorMessage } from "@repo/lib";
import {
  completePayoutOnboarding,
  initiatePayoutOnboarding,
  listPayoutAccountLinks,
  removePayoutAccount,
  setPrimaryPayoutAccount,
  type PayoutAccountLink,
} from "@/features/payout-accounts/api";
import {
  payoutAccountStepSchema,
  type PayoutAccountStepValues,
} from "@/features/onboarding/payout-account/payout-account.schema";
import classes from "./settings-sections.module.css";

function getAccountTitle(link: PayoutAccountLink): string {
  const bankName = link.details?.bank_name;
  const masked = link.details?.account_number_masked;
  if (typeof bankName === "string" && bankName.trim()) {
    return typeof masked === "string" && masked.trim()
      ? `${bankName} · ${masked}`
      : bankName;
  }
  if (typeof masked === "string" && masked.trim()) return masked;
  const vpa = link.details?.vpa_id;
  if (typeof vpa === "string" && vpa.trim()) return vpa;
  return `Payout account #${link.id}`;
}

function getAccountSubtitle(link: PayoutAccountLink): string {
  const ifsc = link.details?.ifsc;
  const parts = [
    link.paymentProvider,
    typeof ifsc === "string" && ifsc.trim() ? ifsc.toUpperCase() : null,
  ].filter(Boolean);
  return parts.join(" — ") || "Bank account";
}

export interface PayoutBankSectionProps {
  initialAccounts: PayoutAccountLink[];
}

/**
 * Redesigned Payout & Bank Info settings page using Mantine v9 + CSS Modules,
 * symmetric 2-column layout (Linked Accounts | Link Bank Account), hydrated
 * from server-fetched payout account links.
 */
export function PayoutBankSection({ initialAccounts }: PayoutBankSectionProps) {
  const [accounts, setAccounts] = useState<PayoutAccountLink[]>(initialAccounts);
  const [isPending, startTransition] = useTransition();

  const form = useForm<PayoutAccountStepValues>({
    mode: "uncontrolled",
    initialValues: {
      account_holder_name: "",
      account_number: "",
      ifsc: "",
    },
    validate: schemaResolver(payoutAccountStepSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  const loadAccounts = useCallback(async () => {
    const result = await listPayoutAccountLinks();
    if (result.ok && Array.isArray(result.data)) {
      setAccounts(result.data);
    } else if (!result.ok) {
      notify.error(getErrorMessage(result.error) || "Could not load payout accounts");
    }
  }, []);

  const handleLinkAccount = async (values: PayoutAccountStepValues) => {
    const redirectUri =
      typeof window !== "undefined"
        ? `${window.location.origin}/dashboard/settings/payout-bank`
        : "";

    const initResult = await initiatePayoutOnboarding({
      providerCode: "razorpayx",
      redirectUri,
    });

    if (!initResult.ok || !initResult.data) {
      notify.error(getErrorMessage(initResult.error) ||
          "Failed to start payout account setup");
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
      notify.error(getErrorMessage(completeResult.error) ||
          "Failed to link payout account");
      return;
    }

    form.reset();
    notify.success("Payout account linked");
    await loadAccounts();
  };

  const handleSetPrimary = (id: number) => {
    startTransition(async () => {
      const result = await setPrimaryPayoutAccount(id);
      if (!result.ok) {
        notify.error(getErrorMessage(result.error) || "Failed to update primary account");
      } else {
        notify.success("Primary payout account updated");
        await loadAccounts();
      }
    });
  };

  const handleRemove = (id: number) => {
    if (accounts.length <= 1) {
      notify.warning("You must keep at least one linked payout account");
      return;
    }

    startTransition(async () => {
      const result = await removePayoutAccount(id);
      if (!result.ok) {
        notify.error(getErrorMessage(result.error) || "Failed to remove payout account");
      } else {
        notify.success("Payout account removed");
        await loadAccounts();
      }
    });
  };

  return (
    <Box className={classes.dualGrid}>
      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeading}>
          <h2 className={classes.sectionTitle}>Linked Payout Accounts</h2>
          <p className={classes.sectionDesc}>
            Manage where your consultation earnings are settled. At least one account must remain linked.
          </p>
        </Box>

        {accounts.length === 0 ? (
          <Box className={classes.emptyState}>
            No payout accounts linked yet. Add your bank account to receive earnings.
          </Box>
        ) : (
          <Box className={classes.rowList}>
            {accounts.map((acc) => {
              const isOnlyAccount = accounts.length <= 1;
              return (
                <Box key={acc.id} className={classes.listRow}>
                  <Box className={classes.listRowMain}>
                    <Box className={classes.rowIconTile} aria-hidden>
                      <Wallet size={16} strokeWidth={1.85} />
                    </Box>
                    <Box className={classes.rowText}>
                      <Group gap={6} wrap="nowrap">
                        <p className={classes.rowTitle}>{getAccountTitle(acc)}</p>
                        {acc.isPrimary && (
                          <Badge size="xs" radius="xl" variant="light" color="emerald">
                            Primary
                          </Badge>
                        )}
                      </Group>
                      <p className={classes.rowSub}>{getAccountSubtitle(acc)}</p>
                    </Box>
                  </Box>

                  <Box className={classes.rowActions}>
                    {!acc.isPrimary && (
                      <ActionIcon
                        variant="subtle"
                        color="emerald"
                        radius="md"
                        loading={isPending}
                        aria-label="Set as primary payout account"
                        title="Set primary"
                        onClick={() => handleSetPrimary(acc.id)}
                      >
                        <CheckCircle2 size={16} />
                      </ActionIcon>
                    )}
                    <ActionIcon
                      variant="subtle"
                      color="danger"
                      radius="md"
                      disabled={isOnlyAccount || isPending}
                      loading={isPending}
                      aria-label="Remove payout account"
                      title={
                        isOnlyAccount
                          ? "Cannot remove your last linked account"
                          : "Remove account"
                      }
                      onClick={() => handleRemove(acc.id)}
                    >
                      <Trash2 size={16} />
                    </ActionIcon>
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}
      </Box>

      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeading}>
          <h2 className={classes.sectionTitle}>Link Bank Account</h2>
          <p className={classes.sectionDesc}>
            Bank details are verified and stored securely through our payout partner.
          </p>
        </Box>

        <form onSubmit={form.onSubmit(handleLinkAccount)}>
          <Grid gap="md">
            <GridCol span={12}>
              <TextInput
                label="Account holder name"
                placeholder="Name as on bank account"
                radius="md"
                withAsterisk
                disabled={form.submitting}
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
                disabled={form.submitting}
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
                disabled={form.submitting}
                key={form.key("ifsc")}
                {...form.getInputProps("ifsc")}
              />
            </GridCol>
          </Grid>

          <Box className={classes.actionsBar} mt="lg">
            <Group gap={6} mr="auto" wrap="nowrap">
              <Shield size={14} strokeWidth={1.9} color="var(--app-text-muted)" aria-hidden />
              <Text size="xs" c="var(--app-text-muted)">
                Secured via payout partner
              </Text>
            </Group>
            <Button
              type="submit"
              color="orange"
              radius="md"
              loading={form.submitting}
            >
              Link Account
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
}
