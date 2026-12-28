"use client";

import React from "react";
import {
  Avatar,
  Button,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import { ChevronRight, LogOut, User } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useAuth } from "@/store/authStore";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import { getProfileImageUrl } from "@/utils/image-utils";
import styles from "./mobile/mobile-navbar.module.css";

interface ProfileCTAProps {
  /** Callback to close the mobile navbar after navigating or logging out. */
  onClose: () => void;
}

/**
 * Authenticated user card (avatar, name, email) + bottom Logout button for mobile sidebar.
 */
function AuthenticatedProfileCard({
  onClose,
}: {
  onClose: () => void;
}) {
  const t = useTranslations("Navigation");
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, loading } = useAuth();

  const userDisplayName = user?.name?.trim() || "User";
  const userEmail = user?.email || user?.phone || "Verified Account";
  const userInitial =
    userDisplayName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";
  const avatarUrl = user ? getProfileImageUrl(user.avatar, user.name) : "";

  const handleLogout = async () => {
    onClose();
    const redirectUrl = await logout(pathname);
    router.push(redirectUrl);
  };

  return (
    <Stack gap="xs">
      <Paper
        component={Link}
        href={PATHS.PROFILE}
        onClick={onClose}
        p="xs"
        radius="md"
        className={styles.profileCard}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <Group justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
            <Avatar
              src={avatarUrl || undefined}
              alt={userDisplayName}
              size={40}
              radius="xl"
              color="aibMaroon"
              variant="light"
            >
              {userInitial}
            </Avatar>
            <Stack gap={2} style={{ minWidth: 0 }}>
              <Text size="sm" fw={600} c="var(--app-text)" truncate>
                {userDisplayName}
              </Text>
              <Text size="xs" c="var(--app-text-secondary)" truncate>
                {userEmail}
              </Text>
            </Stack>
          </Group>
          <ChevronRight size={16} color="var(--app-text-secondary)" />
        </Group>
      </Paper>

      <Button
        type="button"
        onClick={handleLogout}
        loading={loading}
        variant="light"
        color="red"
        size="sm"
        fullWidth
        mih={42}
        leftSection={<LogOut size={15} />}
      >
        {t("common.logout")}
      </Button>
    </Stack>
  );
}

/**
 * Sign-in call-to-action card for unauthenticated visitors in the mobile navbar.
 */
function GuestProfileCard({ onClose }: { onClose: () => void }) {
  const t = useTranslations("Navigation");
  const profileHref = withCallbackUrl(PATHS.LOGIN, PATHS.PROFILE);

  return (
    <Paper
      component={Link}
      href={profileHref}
      onClick={onClose}
      p="sm"
      radius="md"
      className={styles.guestCard}
      style={{ textDecoration: "none", color: "var(--mantine-color-white)" }}
    >
      <Group justify="space-between" wrap="nowrap">
        <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
          <ThemeIcon
            size={38}
            radius="md"
            variant="filled"
            color="rgba(255, 255, 255, 0.2)"
          >
            <User size={18} color="var(--mantine-color-white)" />
          </ThemeIcon>
          <Stack gap={2} style={{ minWidth: 0 }}>
            <Text size="sm" fw={600} c="white">
              {t("common.myProfile")}
            </Text>
            <Text size="xs" c="rgba(255, 255, 255, 0.88)" truncate>
              Sign in to view profile &amp; orders
            </Text>
          </Stack>
        </Group>
        <ChevronRight size={16} color="var(--mantine-color-white)" />
      </Group>
    </Paper>
  );
}

/**
 * Mobile navbar footer profile card: renders user info + Logout or guest sign-in CTA.
 * @param props.onClose Callback to close the mobile navbar.
 */
const ProfileCTA: React.FC<ProfileCTAProps> = ({ onClose }) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <AuthenticatedProfileCard onClose={onClose} />;
  }

  return <GuestProfileCard onClose={onClose} />;
};

export default ProfileCTA;
