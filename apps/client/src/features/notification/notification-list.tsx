"use client";

import { Group, Text, UnstyledButton } from "@mantine/core";
import type { INotification } from "@/lib/types/notification.type";
import { useTranslations } from "next-intl";
import styles from "./notification.module.css";

interface NotificationListProps {
  show: boolean;
  notifications: INotification[];
  markNotificationAsRead: (notificationId: string) => void;
}

/**
 * Renders unread and read notification items inside the header dropdown.
 */
const NotificationList = ({
  show,
  notifications,
  markNotificationAsRead,
}: NotificationListProps) => {
  const t = useTranslations("Header");

  if (!show) return null;

  return (
    <>
      {notifications.map((notif, idx) => {
        const itemClass = notif.is_read
          ? `${styles.item} ${styles.itemRead}`
          : `${styles.item} ${styles.itemUnread}`;

        return (
          <UnstyledButton
            key={`${notif.id}-${idx}`}
            className={itemClass}
            onClick={() => !notif.is_read && markNotificationAsRead(notif.id)}
          >
            <Group justify="space-between" align="flex-start" wrap="nowrap" mb={4}>
              <Text fz="sm" fw={700} c="var(--app-text)">
                {notif.title || "Notification"}
              </Text>
              {!notif.is_read && <span className={styles.unreadDot} />}
            </Group>
            <Text fz={13} lh={1.5} c="var(--app-text-secondary)">
              {notif.message}
            </Text>
            <Text fz={11} fw={600} c="aibMaroon.7" mt={6}>
              {notif.created_at
                ? new Date(notif.created_at).toLocaleString()
                : t("justNow")}
            </Text>
          </UnstyledButton>
        );
      })}
    </>
  );
};

export default NotificationList;
