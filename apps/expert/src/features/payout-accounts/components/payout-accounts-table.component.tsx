"use client";

import { Button, Center, Stack, Table, Text, ThemeIcon } from "@mantine/core";
import { CreditCard } from "@repo/design/lucide";
import type { PayoutAccountLink } from "@/features/payout-accounts/api";
import { PayoutAccountRow } from "./payout-account-row.component";

interface PayoutAccountsTableProps {
  links: PayoutAccountLink[];
  removingId: number | null;
  settingPrimaryId: number | null;
  onRemove: (id: number) => void;
  onSetPrimary: (id: number) => void;
  onRefresh: () => void;
  refreshing: boolean;
  onLinkAccount?: () => void;
}

/**
 * Displays linked payout accounts in a Mantine Table, or a clean empty state
 * with a single primary action when no accounts are linked.
 *
 * @param props - Payout account links and row action handlers
 * @returns Mantine Table or empty-state Stack
 */
export function PayoutAccountsTable({
  links,
  removingId,
  settingPrimaryId,
  onRemove,
  onSetPrimary,
  onRefresh,
  refreshing,
  onLinkAccount,
}: PayoutAccountsTableProps) {
  if (links.length === 0) {
    return (
      <Center py={56} px="md">
        <Stack align="center" gap="sm" maw={380} ta="center">
          <ThemeIcon variant="light" color="orange" size={48} radius="xl">
            <CreditCard size={22} />
          </ThemeIcon>
          <Text fw={700} size="md">
            No payout accounts linked
          </Text>
          <Text size="sm" c="dimmed">
            Link your bank account via RazorpayX to receive consultation payouts securely.
          </Text>
          {onLinkAccount && (
            <Button
              mt="xs"
              onClick={onLinkAccount}
              leftSection={<CreditCard size={16} />}
            >
              Link Bank Account
            </Button>
          )}
        </Stack>
      </Center>
    );
  }

  return (
    <Table.ScrollContainer minWidth={700}>
      <Table verticalSpacing="md" horizontalSpacing="lg" highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Account</Table.Th>
            <Table.Th ta="center">IFSC</Table.Th>
            <Table.Th ta="center">Status</Table.Th>
            <Table.Th ta="center">Primary</Table.Th>
            <Table.Th ta="center">Actions</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {links.map((link) => (
            <PayoutAccountRow
              key={link.id}
              link={link}
              removingId={removingId}
              settingPrimaryId={settingPrimaryId}
              onRemove={onRemove}
              onSetPrimary={onSetPrimary}
              onRefresh={onRefresh}
              refreshing={refreshing}
            />
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
