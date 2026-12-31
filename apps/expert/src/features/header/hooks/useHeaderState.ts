"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { notify } from "@/lib/notify";
import { useUnreadCount, useNotifications, useNotificationActions } from "@/features/notifications";
import { useAuthStore } from "@/store/auth.store";
import { getErrorMessage } from "@repo/lib";

export const useHeaderState = () => {
  const { user, isAuthenticated } = useAuthStore();
  const notifications = useNotifications();
  const unreadCount = useUnreadCount();
  const { deleteAllNotifications } = useNotificationActions();

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showKycNotice, setShowKycNotice] = useState(true);

  const isHoveringIcon = useRef(false);
  const isHoveringPopup = useRef(false);

  const loadNotifications = useCallback(async () => {
    // Data is hydrated by NotificationProvider on auth change; nothing to fetch here.
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleClearNotifications = async () => {
    const dismissedStatus = typeof window !== "undefined" ? localStorage.getItem("dismissed-kyc-status") : null;
    const currentStatus = (user?.kycStatus || "").toLowerCase();

    await deleteAllNotifications();

    if (user?.kycStatus) {
      localStorage.setItem("dismissed-kyc-status", user.kycStatus.toLowerCase());
    }

    setShowKycNotice(false);
    setIsNotificationOpen(false);
    notify.success("Notifications cleared");
  };

  const checkClosePopup = () => {
    if (!isHoveringIcon.current && !isHoveringPopup.current) {
      setIsNotificationOpen(false);
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    notifications,
    unreadCount,
    isNotificationOpen,
    setIsNotificationOpen,
    isHoveringIcon,
    isHoveringPopup,
    handleClearNotifications,
    checkClosePopup,
    user,
  };
};

export default useHeaderState;
