"use client";

import { useCallback, useEffect, useState } from "react";
import { ActionIcon, Indicator, Menu } from "@mantine/core";
import { Bell } from "@repo/design/lucide";
import { useNotification } from "@/store/notificationStore";
import { useAuthStore } from "@/store/authStore";
import {
  clearNotifications,
  getNotifications,
  getUnreadNotificationsCount,
  markNotificationAsRead as markNotificationAsReadApi,
} from "./api/notification-api";
import NotificationDropDown from "./notification-dropdown";
import EmptyNotification from "./notification-empty";
import NotificationList from "./notification-list";
import NotificationSkeleton from "./notification-skeleton";
import styles from "./notification.module.css";

/**
 * Header notification bell trigger and Mantine Menu dropdown.
 */
const NotificationComponent = () => {
  const { isAuthenticated } = useAuthStore();
  const {
    unread_count,
    notifications,
    isLoading,
    reset,
    setNotifications,
    setUnreadCount,
    markNotificationAsRead,
    setLoading,
  } = useNotification();

  const [opened, setOpened] = useState(false);

  const fetchNotificationsFn = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getNotifications();
      if (!res.ok) throw res.error;
      setNotifications(res.data?.data ?? []);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setNotifications]);

  const handleClearAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await clearNotifications();
      if (!res.ok) throw res.error;
      reset();
    } catch (err) {
      console.error("Failed to clear notifications in header", err);
    } finally {
      setLoading(false);
    }
  }, [reset, setLoading]);

  const markNotificationReadFn = useCallback(
    async (id: string) => {
      setLoading(true);
      try {
        const res = await markNotificationAsReadApi(id);
        if (!res.ok) throw res.error;
        markNotificationAsRead(id);
      } catch (err) {
        console.error("Failed to mark as read", err);
      } finally {
        setLoading(false);
      }
    },
    [markNotificationAsRead, setLoading],
  );

  const fetchUnreadCountFn = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUnreadNotificationsCount();
      if (!res.ok) throw res.error;
      setUnreadCount(res.data?.count ?? 0);
    } catch (error) {
      console.error("Failed to fetch unread notifications count", error);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setUnreadCount]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUnreadCountFn();
    }
  }, [isAuthenticated, fetchUnreadCountFn]);

  useEffect(() => {
    if (opened && isAuthenticated) {
      fetchNotificationsFn();
    }
  }, [opened, isAuthenticated, fetchNotificationsFn]);

  if (!isAuthenticated) return null;

  const unreadLabel = unread_count > 99 ? "99+" : String(unread_count);

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      position="bottom-end"
      width={360}
      radius="lg"
      shadow="md"
      offset={10}
      withinPortal
    >
      <Menu.Target>
        <Indicator
          color="aibMaroon"
          size={18}
          offset={4}
          label={unreadLabel}
          disabled={unread_count < 1}
        >
          <ActionIcon
            variant="default"
            size={36}
            radius="xl"
            className={styles.trigger}
            aria-label="Notifications"
          >
            <Bell size={16} />
          </ActionIcon>
        </Indicator>
      </Menu.Target>

      <NotificationDropDown
        closeDropdown={() => setOpened(false)}
        handleClearAll={handleClearAll}
        notifications={notifications}
      >
        <NotificationSkeleton show={isLoading} />
        <EmptyNotification show={!isLoading && notifications.length === 0} />
        <NotificationList
          notifications={notifications}
          show={!isLoading && notifications.length > 0}
          markNotificationAsRead={markNotificationReadFn}
        />
      </NotificationDropDown>
    </Menu>
  );
};

export default NotificationComponent;
