"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ActionIcon,
  Anchor,
  Avatar,
  Badge,
  Burger,
  Button,
  Divider,
  Group,
  Indicator,
  Menu,
  Modal,
  Popover,
  Stack,
  Switch,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { Bell, LogOut, Settings, User } from "@repo/design/lucide";
import { useHeaderState } from "@/hooks/useHeaderState";
import { useAuthStore } from "@/store/useAuthStore";

export interface HeaderProps {
  opened?: boolean;
  toggleSidebar: () => void;
}

/**
 * Mantine-based Expert Dashboard top header with mobile drawer toggle,
 * online availability switch, notification popover, and profile menu.
 *
 * @param props - Drawer state and toggle handler
 * @returns Mantine header bar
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

  const router = useRouter();
  const { logout } = useAuthStore();
  const [showImageModal, setShowImageModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <>
      <Group h="100%" px={{ base: "md", sm: "lg" }} justify="space-between">
        <Group gap="sm">
          <Burger
            opened={opened}
            onClick={toggleSidebar}
            hiddenFrom="md"
            size="sm"
            aria-label="Toggle navigation"
          />
          <Title order={1} fz={{ base: "lg", sm: "xl" }} fw={600}>
            Dashboard
          </Title>
        </Group>

        <Group gap="md">
          <Group gap="xs">
            <Switch
              checked={isOnline}
              onChange={handleToggleAvailability}
              disabled={loading}
              color="emerald"
              size="md"
              aria-label={isOnline ? "Go Offline" : "Go Online"}
            />
            <Badge
              variant="light"
              color={isOnline ? "emerald" : "gray"}
              size="sm"
              visibleFrom="xs"
            >
              {isOnline ? "Online" : "Offline"}
            </Badge>
          </Group>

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
                  color="gray"
                  size="lg"
                  aria-label="Notifications"
                  onClick={() => setIsNotificationOpen((prev) => !prev)}
                >
                  <Bell size={18} />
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
                      color="red"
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

          <Group gap={6}>
            <UnstyledButton
              onClick={() => setShowImageModal(true)}
              aria-label="View Profile Picture"
            >
              <Avatar
                src={user?.profilePic}
                alt={user?.name || "Profile"}
                radius="xl"
                size="md"
                color="orange"
              >
                {(user?.name || "E").charAt(0).toUpperCase()}
              </Avatar>
            </UnstyledButton>

            <Menu position="bottom-end" shadow="md" radius="md">
              <Menu.Target>
                <ActionIcon
                  variant="subtle"
                  color="gray"
                  size="md"
                  aria-label="Profile Options"
                >
                  <Settings size={18} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item
                  component={Link}
                  href="/dashboard/profilemanagement"
                  leftSection={<User size={15} />}
                >
                  View Profile
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  color="red"
                  leftSection={<LogOut size={15} />}
                  onClick={handleLogout}
                >
                  Log Out
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </Group>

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
            <Avatar size={120} radius="xl" color="orange">
              {(user?.name || "E").charAt(0).toUpperCase()}
            </Avatar>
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
