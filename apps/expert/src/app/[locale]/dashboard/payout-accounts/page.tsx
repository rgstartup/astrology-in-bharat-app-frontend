"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Button,
  Container,
  Group,
  Modal,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { CreditCard } from "@repo/design/lucide";
import { getErrorMessage } from "@repo/lib";
import {
  usePayoutAccounts,
  usePayoutLink,
  PayoutMessageBanner,
  PayoutAccountsDialog,
  PayoutAccountsTable,
  PayoutAccountsErrorBoundary,
  removePayoutAccount,
  setPrimaryPayoutAccount,
  reconcilePayouts,
  type ReconcilePayoutsInput,
} from "@/features/payout-accounts";

/**
 * PayoutAccountsPage for Expert Dashboard.
 * Mantine-first layout with centered Modal for RazorpayX bank account linking.
 */
export default function PayoutAccountsPage() {
  const searchParams = useSearchParams();

  const { links, refreshing, fetchLinks, handleRefresh } = usePayoutAccounts();
  const {
    dialogOpen,
    setDialogOpen,
    formSpec,
    submitting,
    form,
    handleLinkAccount,
    handleFormSubmit,
  } = usePayoutLink();

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [reconcileLoading, setReconcileLoading] = useState(false);
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [settingPrimaryId, setSettingPrimaryId] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const [confirmTargetId, setConfirmTargetId] = useState<number | null>(null);

  useEffect(() => {
    const linked = searchParams.get("linked");
    const error = searchParams.get("error");
    const externalAccountId = searchParams.get("externalAccountId");
    if (linked === "1") {
      setMessage({
        type: "success",
        text: externalAccountId
          ? `Payout account linked successfully (${externalAccountId}).`
          : "Payout account linked successfully.",
      });
    } else if (error) {
      setMessage({
        type: "error",
        text: `Linking failed: ${error.replace(/_/g, " ")}.`,
      });
    }
    fetchLinks();
  }, [searchParams, fetchLinks]);

  const dismissMessage = () => setMessage(null);

  const onInitiateLink = async () => {
    try {
      await handleLinkAccount();
    } catch (err) {
      setMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to start payout onboarding. Please try again.",
      });
    }
  };

  const onSubmitLinkForm = async (data: Record<string, string>) => {
    const outcome = await handleFormSubmit(data);
    if (!outcome) return;
    setMessage({
      type: outcome.ok ? "success" : "error",
      text: outcome.text,
    });
    if (outcome.ok) {
      await fetchLinks();
    }
  };

  const handleRemove = (id: number) => {
    const link = links.find((l) => l.id === id);
    if (!link) return;
    setConfirmTargetId(id);
    setConfirmOpen(true);
  };

  const handleConfirmRemove = async () => {
    if (confirmTargetId === null) return;
    setRemovingId(confirmTargetId);
    try {
      const result = await removePayoutAccount(confirmTargetId);
      if (result.ok) {
        setMessage({ type: "success", text: "Payout account removed." });
        await fetchLinks();
      } else {
        setMessage({
          type: "error",
          text:
            getErrorMessage(result.error) || "Failed to remove payout account.",
        });
      }
    } finally {
      setRemovingId(null);
      setConfirmOpen(false);
      setConfirmTargetId(null);
    }
  };

  const handleSetPrimary = async (id: number) => {
    setSettingPrimaryId(id);
    try {
      const result = await setPrimaryPayoutAccount(id);
      if (result.ok) {
        setMessage({
          type: "success",
          text: "Set as primary payout account.",
        });
        await fetchLinks();
      } else {
        setMessage({
          type: "error",
          text:
            getErrorMessage(result.error) ||
            "Failed to set primary payout account.",
        });
      }
    } finally {
      setSettingPrimaryId(null);
    }
  };

  const handleReconcile = async () => {
    setReconcileLoading(true);
    const input: ReconcilePayoutsInput = { statuses: undefined, limit: 100 };
    const result = await reconcilePayouts(input);
    setReconcileLoading(false);
    if (result.ok && result.data) {
      setMessage({
        type: "success",
        text: `Reconciled ${result.data.checked} payout(s), ${result.data.updated} updated.`,
      });
    } else {
      setMessage({
        type: "error",
        text:
          getErrorMessage(result.error) ||
          "Reconciliation failed. Please try again.",
      });
    }
  };

  return (
    <Container size="xl" py={{ base: "md", sm: "xl" }}>
      <Stack gap="lg">
        <Stack gap={4}>
          <Title order={1} size="h2">
            Payout Accounts
          </Title>
          <Text size="sm" c="dimmed">
            Link a bank account via RazorpayX to send and receive payouts.
          </Text>
        </Stack>

        <PayoutMessageBanner message={message} onDismiss={dismissMessage} />

        <PayoutAccountsDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          formSpec={formSpec}
          submitting={submitting}
          form={form}
          onSubmit={onSubmitLinkForm}
          onCancel={() => setDialogOpen(false)}
          showTrigger={false}
        />

        <Paper withBorder radius="md" shadow="xs">
          <Group
            justify="space-between"
            align="center"
            p={{ base: "md", sm: "xl" }}
            style={{ borderBottom: "1px solid var(--mantine-color-default-border)" }}
          >
            <Stack gap={2}>
              <Title order={2} size="h4">
                Your Payout Accounts
              </Title>
              <Text size="sm" c="dimmed">
                {links.length === 0
                  ? "No accounts linked yet. Link a bank account to receive payouts."
                  : `${links.length} account${links.length !== 1 ? "s" : ""} linked.`}
              </Text>
            </Stack>

            <Button
              onClick={onInitiateLink}
              leftSection={<CreditCard size={16} />}
            >
              Link Bank Account
            </Button>
          </Group>

          <PayoutAccountsErrorBoundary
            fallback={
              <Text p="xl" ta="center" c="red">
                Something went wrong loading your payout accounts.
              </Text>
            }
          >
            <PayoutAccountsTable
              links={links}
              removingId={removingId}
              settingPrimaryId={settingPrimaryId}
              onRemove={handleRemove}
              onSetPrimary={handleSetPrimary}
              onRefresh={handleRefresh}
              refreshing={refreshing}
              onLinkAccount={onInitiateLink}
            />
          </PayoutAccountsErrorBoundary>
        </Paper>

        {links.length > 0 && (
          <Group justify="flex-start">
            <Button
              variant="subtle"
              size="xs"
              onClick={handleReconcile}
              loading={reconcileLoading}
            >
              {reconcileLoading ? "Reconciling…" : "Reconcile Payouts"}
            </Button>
          </Group>
        )}
      </Stack>

      <Modal
        opened={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
          setConfirmTargetId(null);
        }}
        title="Unlink payout account"
        centered
        size="sm"
        radius="md"
        zIndex={300}
      >
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            Are you sure you want to unlink this payout account?
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                setConfirmOpen(false);
                setConfirmTargetId(null);
              }}
            >
              Cancel
            </Button>
            <Button
              color="red"
              size="sm"
              loading={removingId !== null}
              onClick={handleConfirmRemove}
            >
              Unlink
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
}
