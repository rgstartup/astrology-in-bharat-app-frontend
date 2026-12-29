"use client";

import React from "react";
import {
  Avatar,
  Badge,
  Box,
  Group,
  Menu,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import {
  ChevronDown,
  Heart,
  HelpCircle,
  LogIn,
  LogOut,
  Package,
  User,
  Wallet,
} from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { formatCompactNumber } from "@repo/ui";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useAuth } from "@/store/authStore";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import styles from "./profile-dropdown.module.css";

function TriggerAvatar({
  isAuthenticated,
  avatarUrl,
  name,
}: {
  isAuthenticated: boolean;
  avatarUrl: string;
  name: string;
}) {
  if (!isAuthenticated) {
    return (
      <Avatar size={26} radius="xl" color="aibMaroon" variant="light">
        <User aria-hidden="true" size={14} strokeWidth={1.8} />
      </Avatar>
    );
  }

  return (
    <Avatar
      src={avatarUrl || undefined}
      name={name}
      alt={name}
      size={26}
      radius="xl"
      color="aibMaroon"
      variant="light"
    />
  );
}

function HeaderAvatar({
  isAuthenticated,
  avatarUrl,
  name,
}: {
  isAuthenticated: boolean;
  avatarUrl: string;
  name: string;
}) {
  if (!isAuthenticated) {
    return (
      <Avatar size={44} radius="xl" color="aibMaroon" variant="light">
        <User aria-hidden="true" size={20} />
      </Avatar>
    );
  }

  return (
    <Avatar
      src={avatarUrl || undefined}
      name={name}
      alt={name}
      size={44}
      radius="xl"
      color="aibMaroon"
      variant="light"
    />
  );
}

function WalletBalanceBadge({
  isAuthenticated,
  balance,
}: {
  isAuthenticated: boolean;
  balance: number | undefined;
}) {
  if (!isAuthenticated) return null;

  return (
    <Badge variant="light" color="aibMaroon" size="sm">
      ₹{formatCompactNumber(balance ?? 0)}
    </Badge>
  );
}

function AuthFooterItem({
  isAuthenticated,
  pathname,
  loading,
  onLogout,
}: {
  isAuthenticated: boolean;
  pathname: string;
  loading: boolean;
  onLogout: () => void;
}) {
  if (!isAuthenticated) {
    return (
      <Menu.Item
        component={Link}
        href={withCallbackUrl(PATHS.LOGIN, pathname)}
        className={styles.menuItem}
        leftSection={<LogIn size={16} className={styles.itemIcon} />}
      >
        Login / Register
      </Menu.Item>
    );
  }

  return (
    <Menu.Item
      onClick={onLogout}
      className={styles.logoutItem}
      leftSection={<LogOut size={16} />}
    >
      {loading ? "Logging out..." : "Logout"}
    </Menu.Item>
  );
}

/**
 * Header user profile dropdown migrated to Mantine Menu + CSS Modules.
 */
const UserProfileDropdown = () => {
  const { user, isAuthenticated, logout, balance, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    const redirectUrl = await logout(pathname);
    router.push(redirectUrl);
  };

  const userDisplayName = user?.first_name?.trim() || "User";
  const userFullName =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim() ||
    user?.name?.trim() ||
    userDisplayName;
  const userSubline = isAuthenticated
    ? user?.email || user?.phone || "Your guidance, all in one place."
    : "Begin your astrology journey.";
  const avatarUrl = user?.avatar_media?.url || user?.avatar || "";

  const resolveAccountHref = (targetPath: string) =>
    isAuthenticated ? targetPath : withCallbackUrl(PATHS.LOGIN, targetPath);

  const profileHref = resolveAccountHref(PATHS.DASHBOARD.PROFILE);
  const ordersHref = resolveAccountHref(PATHS.DASHBOARD.ORDERS);
  const walletHref = resolveAccountHref(PATHS.DASHBOARD.WALLET);
  const wishlistHref = resolveAccountHref(PATHS.DASHBOARD.WISHLIST);

  return (
    <Menu
      position="bottom-end"
      width={280}
      radius="lg"
      shadow="md"
      offset={10}
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton
          className={styles.trigger}
          aria-label={
            isAuthenticated
              ? `${userDisplayName}, profile and account menu`
              : "Profile and account menu"
          }
        >
          <TriggerAvatar
            isAuthenticated={isAuthenticated}
            avatarUrl={avatarUrl}
            name={userFullName}
          />
          {isAuthenticated && (
            <Text
              component="span"
              visibleFrom="sm"
              className={styles.triggerLabel}
              title={userDisplayName}
            >
              {userDisplayName}
            </Text>
          )}
          <ChevronDown
            aria-hidden="true"
            size={14}
            className={styles.chevron}
          />
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown p={0} style={{ overflow: "hidden" }} data-lenis-prevent>
        <Box className={styles.headerBlock}>
          <Group gap="sm" wrap="nowrap">
            <HeaderAvatar
              isAuthenticated={isAuthenticated}
              avatarUrl={avatarUrl}
              name={userFullName}
            />
            <Stack gap={2} style={{ minWidth: 0, flex: 1 }}>
              <Text size="sm" fw={600} c="var(--app-text)" truncate>
                {isAuthenticated ? userDisplayName : "Welcome to AIB"}
              </Text>
              <Text size="xs" c="var(--app-text-secondary)" truncate>
                {userSubline}
              </Text>
            </Stack>
          </Group>
        </Box>

        <Box className={styles.menuBody}>
          <Menu.Item
            component={Link}
            href={profileHref}
            className={styles.menuItem}
            leftSection={<User size={16} className={styles.itemIcon} />}
          >
            My Profile
          </Menu.Item>

          <Menu.Item
            component={Link}
            href={ordersHref}
            className={styles.menuItem}
            leftSection={<Package size={16} className={styles.itemIcon} />}
          >
            My Orders
          </Menu.Item>

          <Menu.Item
            component={Link}
            href={walletHref}
            className={styles.menuItem}
            leftSection={<Wallet size={16} className={styles.itemIcon} />}
            rightSection={
              <WalletBalanceBadge
                isAuthenticated={isAuthenticated}
                balance={balance}
              />
            }
          >
            Wallet
          </Menu.Item>

          <Menu.Item
            component={Link}
            href={wishlistHref}
            className={styles.menuItem}
            leftSection={<Heart size={16} className={styles.itemIcon} />}
          >
            Saved Items / Wishlist
          </Menu.Item>

          <Menu.Item
            component={Link}
            href={PATHS.HELP}
            className={styles.menuItem}
            leftSection={<HelpCircle size={16} className={styles.itemIcon} />}
          >
            Support
          </Menu.Item>

          <Menu.Divider my="xs" />

          <AuthFooterItem
            isAuthenticated={isAuthenticated}
            pathname={pathname}
            loading={loading}
            onLogout={handleLogout}
          />
        </Box>
      </Menu.Dropdown>
    </Menu>
  );
};

export default UserProfileDropdown;
