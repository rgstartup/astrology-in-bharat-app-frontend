"use client";

import { useState } from "react";
import {
  Button,
  Group,
  Menu,
  Stack,
  Text,
  ThemeIcon,
  UnstyledButton,
} from "@mantine/core";
import {
  ArrowRight,
  History,
  LogIn,
  PlusCircle,
  Wallet,
} from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { formatCompactNumber } from "@repo/ui";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@/store/authStore";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import styles from "./balance-indicator.module.css";

function AuthenticatedWalletContent({
  currentBalance,
  onNavigate,
}: {
  currentBalance: number | undefined;
  onNavigate: (path: string) => void;
}) {
  return (
    <>
      <Group justify="space-between" className={styles.banner}>
        <Stack gap={2}>
          <Text size="xs" fw={600} tt="uppercase" lts={0.5} c="var(--app-text-secondary)">
            Available Balance
          </Text>
          <Text size="lg" fw={700} c="var(--app-text)">
            ₹{currentBalance?.toLocaleString() ?? 0}
          </Text>
        </Stack>
        <ThemeIcon size={32} radius="xl" color="aibOrange" variant="light">
          <Wallet size={16} />
        </ThemeIcon>
      </Group>

      <Stack gap="xs" className={styles.actions}>
        <Button
          type="button"
          variant="filled"
          color="aibMaroon"
          size="xs"
          fullWidth
          onClick={() => onNavigate(`${PATHS.PROFILE}?tab=wallet`)}
          leftSection={<PlusCircle size={14} />}
        >
          Recharge Wallet
        </Button>

        <Button
          type="button"
          variant="subtle"
          color="aibInk"
          size="xs"
          fullWidth
          justify="space-between"
          onClick={() => onNavigate(`${PATHS.PROFILE}?tab=wallet`)}
          leftSection={<History size={14} />}
          rightSection={<ArrowRight size={14} />}
        >
          Transaction History
        </Button>
      </Stack>
    </>
  );
}

function GuestWalletContent({
  onNavigate,
}: {
  onNavigate: (path: string) => void;
}) {
  return (
    <Stack align="center" gap="xs" className={styles.unauth}>
      <ThemeIcon size={36} radius="xl" color="aibOrange" variant="light">
        <Wallet size={18} />
      </ThemeIcon>
      <Text size="sm" fw={600} c="var(--app-text)">
        Wallet Balance: ₹0
      </Text>
      <Text size="xs" c="var(--app-text-secondary)">
        Sign in to recharge and manage your balance
      </Text>
      <Button
        type="button"
        variant="filled"
        color="aibMaroon"
        size="xs"
        fullWidth
        mt={4}
        onClick={() =>
          onNavigate(
            withCallbackUrl(PATHS.LOGIN, `${PATHS.PROFILE}?tab=wallet`),
          )
        }
        leftSection={<LogIn size={14} />}
      >
        Sign In to Recharge
      </Button>
    </Stack>
  );
}

function WalletDropdownContent({
  isAuthenticated,
  currentBalance,
  onNavigate,
}: {
  isAuthenticated: boolean;
  currentBalance: number | undefined;
  onNavigate: (path: string) => void;
}) {
  if (!isAuthenticated) {
    return <GuestWalletContent onNavigate={onNavigate} />;
  }

  return (
    <AuthenticatedWalletContent
      currentBalance={currentBalance}
      onNavigate={onNavigate}
    />
  );
}

/**
 * Header wallet balance pill and Mantine Menu dropdown.
 */
const BalanceIndicator = () => {
  const { balance: currentBalance, isAuthenticated } = useAuth();
  const router = useRouter();
  const [opened, setOpened] = useState(false);

  const handleNavigate = (path: string) => {
    setOpened(false);
    router.push(path);
  };

  const displayBalance = isAuthenticated
    ? formatCompactNumber(currentBalance ?? 0)
    : "0";

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      position="bottom-end"
      width={260}
      radius="lg"
      shadow="md"
      offset={10}
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton
          className={styles.trigger}
          aria-label="User Wallet Balance"
        >
          <ThemeIcon size={22} radius="xl" color="aibOrange" variant="light">
            <Wallet size={12} />
          </ThemeIcon>
          <Text component="span" size="xs" fw={600} c="var(--app-text)">
            ₹{displayBalance}
          </Text>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown p={0} style={{ overflow: "hidden" }}>
        <WalletDropdownContent
          isAuthenticated={isAuthenticated}
          currentBalance={currentBalance}
          onNavigate={handleNavigate}
        />
      </Menu.Dropdown>
    </Menu>
  );
};

export default BalanceIndicator;
