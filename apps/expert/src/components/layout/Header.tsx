"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ActionIcon,
  Anchor,
  Avatar,
  Badge,
  Box,
  Burger,
  Button,
  Divider,
  Group,
  Indicator,
  Modal,
  Popover,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { Bell, Settings } from "@repo/design/lucide";
import { useHeaderState } from "@/hooks/useHeaderState";
import { useAuthStore } from "@/store/useAuthStore";
import { HeaderProfileMenu } from "./HeaderProfileMenu";
import expertMenu from "../../../public/data/expert_menu.json";
import classes from "./header.module.css";

const ROUTE_TITLES: Record<string, string> = {
  ...Object.fromEntries(
    expertMenu.menuItems
      .filter((item) => item.href && item.href !== "#")
      .map((item) => [item.href, item.label]),
  ),
  "/dashboard/consultation-history": "Consultation History",
  "/dashboard/manage-profile": "Profile",
  "/dashboard/profile": "Profile",
  "/dashboard/profilemanagement": "Settings",
  "/dashboard/settings": "Settings",
};

function getHeaderTitle(pathname: string): string {
  const normalized =
    pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  if (ROUTE_TITLES[normalized]) return ROUTE_TITLES[normalized];

  const match = Object.keys(ROUTE_TITLES)
    .sort((a, b) => b.length - a.length)
    .find((prefix) => prefix !== "/dashboard" && normalized.startsWith(prefix));

  return (match && ROUTE_TITLES[match]) || "Dashboard";
}

export interface HeaderProps {
  opened?: boolean;
  toggleSidebar: () => void;
}

/**
 * Top header bar aligned with the borderless white AppShell frame.
 * Logo occupies the sidebar column; route-driven page title aligns to the
 * main content edge on desktop.
 */
export const Header: React.FC<HeaderProps> = ({
  opened = false,
  toggleSidebar,
}) => {
  const {
    isOnline,
    loading,
    notifications,
    isNotificationOpen,
    setIsNotificationOpen,
    handleToggleAvailability,
    handleClearNotifications,
    user,
  } = useHeaderState();

  const pathname = usePathname() || "/dashboard";
  const pageTitle = getHeaderTitle(pathname);
  const router = useRouter();
  const { logout } = useAuthStore();
  const [showImageModal, setShowImageModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <>
      <Box className={classes.headerRow}>
        <Box className={classes.brandSlot}>
          <Burger
            opened={opened}
            onClick={toggleSidebar}
            hiddenFrom="md"
            size="sm"
            aria-label="Toggle navigation"
          />
          <Link
            href="/dashboard"
            style={{ display: "flex", alignItems: "center" }}
          >
            <img
              src="/images/web-logo.png"
              alt="Astrology in Bharat"
              style={{ display: "block", maxHeight: 34, width: "auto" }}
            />
          </Link>
        </Box>

        <Box className={classes.contentSlot}>
          <Title order={1} visibleFrom="md" className={classes.pageTitle}>
            {pageTitle}
          </Title>

          <Group gap="sm" wrap="nowrap" ml="auto">
            <Group gap="xs" wrap="nowrap" mr={4}>
              <Switch
                checked={isOnline}
                onChange={handleToggleAvailability}
                disabled={loading}
                color="emerald"
                size="sm"
                aria-label={isOnline ? "Go Offline" : "Go Online"}
              />
              <Badge
                variant="light"
                color={isOnline ? "emerald" : "gray"}
                size="sm"
                radius="xl"
                visibleFrom="xs"
              >
                {isOnline ? "Online" : "Offline"}
              </Badge>
            </Group>

            <Group gap={4} wrap="nowrap">
              <Popover
                opened={isNotificationOpen}
                onChange={setIsNotificationOpen}
                width={300}
                position="bottom-end"
                shadow="md"
                radius="md"
              >
                <Popover.Target>
                  <Indicator
                    label={notifications.length}
                    size={16}
                    disabled={notifications.length === 0}
                    color="orange"
                  >
                    <ActionIcon
                      variant="subtle"
                      color="stone"
                      radius="md"
                      size="lg"
                      aria-label="Notifications"
                      onClick={() => setIsNotificationOpen((prev) => !prev)}
                    >
                      <Bell size={18} strokeWidth={1.9} />
                    </ActionIcon>
                  </Indicator>
                </Popover.Target>
                <Popover.Dropdown>
                  <Stack gap="xs">
                    <Group justify="space-between">
                      <Text size="sm" fw={600}>
                        Notifications
                      </Text>
                      {notifications.length > 0 && (
                        <Button
                          variant="subtle"
                          color="danger"
                          size="xs"
                          onClick={handleClearNotifications}
                        >
                          Clear All
                        </Button>
                      )}
                    </Group>
                    <Divider />
                    {notifications.length === 0 ? (
                      <Text size="sm" c="dimmed" ta="center" py="md">
                        No new notifications
                      </Text>
                    ) : (
                      <Stack gap="xs">
                        {notifications.map((n) => (
                          <Stack key={n.id} gap={2}>
                            <Text size="xs">{String(n.message ?? "")}</Text>
                            <Text size="xs" c="dimmed">
                              {String(n.time ?? "")}
                            </Text>
                          </Stack>
                        ))}
                      </Stack>
                    )}
                    <Anchor
                      component={Link}
                      href="/dashboard/notifications"
                      size="xs"
                      fw={600}
                      c="orange.7"
                      onClick={() => setIsNotificationOpen(false)}
                    >
                      View all notifications
                    </Anchor>
                  </Stack>
                </Popover.Dropdown>
              </Popover>

              <ActionIcon
                component={Link}
                href="/dashboard/settings"
                variant="subtle"
                color="stone"
                radius="md"
                size="lg"
                aria-label="Settings"
              >
                <Settings size={18} strokeWidth={1.9} />
              </ActionIcon>
            </Group>

            <Divider
              orientation="vertical"
              h={24}
              my="auto"
              color="var(--app-border)"
            />

            <HeaderProfileMenu
              user={user}
              onLogout={handleLogout}
              onViewPhoto={() => setShowImageModal(true)}
            />
          </Group>
        </Box>
      </Box>

      <Modal
        opened={showImageModal}
        onClose={() => setShowImageModal(false)}
        title={user?.name || "Expert"}
        centered
        size="sm"
        radius="md"
      >
        <Stack align="center" gap="sm">
          {user?.profilePic ? (
            <Image
              src={user.profilePic}
              alt={user?.name || "Profile"}
              width={220}
              height={220}
              style={{ borderRadius: 16, objectFit: "cover" }}
            />
          ) : (
            <Avatar
              size={120}
              radius="xl"
              name={user?.name || "Expert"}
              color="initials"
            />
          )}
          {user?.email && (
            <Text size="sm" c="dimmed">
              {user.email}
            </Text>
          )}
        </Stack>
      </Modal>
    </>
  );
};
