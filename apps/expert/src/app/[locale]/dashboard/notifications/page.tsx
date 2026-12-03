"use client";

import React, { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Center,
  Container,
  Divider,
  Group,
  Modal,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { Bell, BellOff, Trash2 } from "@repo/design/lucide";
import { isToday } from "date-fns";
import {
  type ExpertNotification,
  useNotifications,
  useUnreadCount,
  useNotificationActions,
} from "@/features/notifications";
import { NotificationItem } from "@/components/notifications/NotificationItem";

/**
 * Mantine-based Expert Dashboard notifications page.
 */
export default function NotificationPage() {
  const notifications = useNotifications();
  const unreadCount = useUnreadCount();
  const { markAsRead, deleteNotification, deleteAllNotifications } =
    useNotificationActions();

  const [isMounted, setIsMounted] = useState(false);
  const [openDialog, setOpenDialog] = useState<"none" | "clear-all" | "delete">(
    "none",
  );
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onClearAll = () => {
    if (notifications.length === 0) return;
    setOpenDialog("clear-all");
  };

  const onDeleteItem = (id: number) => {
    setDeleteTargetId(id);
    setOpenDialog("delete");
  };

  const onConfirmDialog = () => {
    if (openDialog === "clear-all") {
      deleteAllNotifications();
    } else if (openDialog === "delete" && deleteTargetId !== null) {
      deleteNotification(deleteTargetId);
    }
    setOpenDialog("none");
    setDeleteTargetId(null);
  };

  if (!isMounted) return null;

  const grouped = notifications.reduce(
    (
      acc: { today: ExpertNotification[]; earlier: ExpertNotification[] },
      n,
    ) => {
      if (isToday(new Date(n.createdAt))) {
        acc.today.push(n);
      } else {
        acc.earlier.push(n);
      }
      return acc;
    },
    { today: [], earlier: [] },
  );

  return (
    <Container size="lg" py={{ base: "sm", sm: "lg" }}>
      <Paper withBorder radius="md" bg="white">
        <Group
          justify="space-between"
          p={{ base: "md", sm: "xl" }}
          style={{ borderBottom: "1px solid var(--mantine-color-default-border)" }}
        >
          <Group gap="sm">
            <ThemeIcon variant="light" color="orange" size={40} radius="xl">
              <Bell size={20} />
            </ThemeIcon>
            <Title order={2} size="h4">
              Notifications
            </Title>
            {unreadCount > 0 && (
              <Badge variant="light" color="orange" size="sm">
                {unreadCount} unread
              </Badge>
            )}
          </Group>

          {notifications.length > 0 && (
            <Button
              variant="light"
              color="red"
              size="xs"
              leftSection={<Trash2 size={14} />}
              onClick={onClearAll}
            >
              Clear All
            </Button>
          )}
        </Group>

        <Stack p={{ base: "md", sm: "xl" }} gap="lg">
          {notifications.length === 0 ? (
            <Center py={64}>
              <Stack align="center" gap="sm" ta="center">
                <ThemeIcon variant="light" color="gray" size={64} radius="xl">
                  <BellOff size={28} />
                </ThemeIcon>
                <Title order={3} size="h4">
                  Inbox Zero!
                </Title>
                <Text size="sm" c="dimmed" maw={280}>
                  We&apos;ll notify you when something important happens.
                </Text>
              </Stack>
            </Center>
          ) : (
            <Stack gap="xl">
              {grouped.today.length > 0 && (
                <Stack gap="sm">
                  <Divider label="Today" labelPosition="left" />
                  <Stack gap="xs">
                    {grouped.today.map((n) => (
                      <NotificationItem
                        key={n.id}
                        notification={n}
                        onMarkRead={markAsRead}
                        onDelete={onDeleteItem}
                      />
                    ))}
                  </Stack>
                </Stack>
              )}

              {grouped.earlier.length > 0 && (
                <Stack gap="sm">
                  <Divider label="Earlier" labelPosition="left" />
                  <Stack gap="xs">
                    {grouped.earlier.map((n) => (
                      <NotificationItem
                        key={n.id}
                        notification={n}
                        onMarkRead={markAsRead}
                        onDelete={onDeleteItem}
                      />
                    ))}
                  </Stack>
                </Stack>
              )}
            </Stack>
          )}
        </Stack>
      </Paper>

      <Modal
        opened={openDialog !== "none"}
        onClose={() => {
          setOpenDialog("none");
          setDeleteTargetId(null);
        }}
        title={
          openDialog === "clear-all"
            ? "Clear all notifications"
            : "Delete notification"
        }
        centered
        size="sm"
        radius="md"
      >
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            {openDialog === "clear-all"
              ? "This will permanently remove all notifications from your inbox."
              : "This notification will be permanently removed."}
          </Text>
          <Group justify="flex-end" gap="sm">
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                setOpenDialog("none");
                setDeleteTargetId(null);
              }}
            >
              Cancel
            </Button>
            <Button color="red" size="sm" onClick={onConfirmDialog}>
              Confirm
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
}
