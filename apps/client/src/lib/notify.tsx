"use client";

import type { CSSProperties, ReactNode } from "react";
import { Button, Group } from "@mantine/core";
import { notifications } from "@repo/design/mantine";

/**
 * Semantic notification variant mapped to Mantine theme colors.
 */
export type NotifyVariant = "success" | "error" | "warning" | "info";

/**
 * Configuration for an inline action button rendered inside a notification.
 */
export interface NotifyAction {
  label: ReactNode;
  onClick: () => void;
}

/**
 * Optional configuration accepted by `notify` helper methods.
 */
export interface NotifyOptions {
  id?: string;
  title?: ReactNode;
  autoClose?: number | false;
  action?: NotifyAction;
  onClick?: () => void;
  style?: CSSProperties;
}

const VARIANT_COLOR: Record<NotifyVariant, string> = {
  success: "emerald",
  error: "red",
  warning: "gold",
  info: "gray",
};

/**
 * Builds the notification body, appending an inline action button when provided.
 *
 * @param message - Primary notification text or node.
 * @param action - Optional inline action configuration.
 * @returns Rendered notification message node.
 */
function buildMessage(message: ReactNode, action?: NotifyAction): ReactNode {
  if (!action) {
    return message;
  }

  return (
    <Group gap="xs" justify="space-between" wrap="nowrap">
      <span>{message}</span>
      <Button
        size="compact-xs"
        variant="subtle"
        onClick={(event) => {
          event.stopPropagation();
          action.onClick();
        }}
      >
        {action.label}
      </Button>
    </Group>
  );
}

/**
 * Displays a Mantine notification for the given semantic variant.
 *
 * @param variant - Semantic notification variant (`success` | `error` | `warning` | `info`).
 * @param message - Notification body content.
 * @param options - Optional deduplication ID, title, autoClose, click handler, and action.
 * @returns The notification ID assigned by Mantine.
 */
function show(
  variant: NotifyVariant,
  message: ReactNode,
  options?: NotifyOptions,
): string {
  return notifications.show({
    id: options?.id,
    title: options?.title,
    message: buildMessage(message, options?.action),
    color: VARIANT_COLOR[variant],
    autoClose: options?.autoClose,
    onClick: options?.onClick,
    style: options?.style,
  });
}

/**
 * Dismisses a specific notification by ID, or clears all notifications when omitted.
 *
 * @param id - Optional notification ID to hide.
 */
function dismiss(id?: string): void {
  if (id) {
    notifications.hide(id);
    return;
  }
  notifications.clean();
}

/**
 * Client application notification helper backed by `@mantine/notifications`.
 */
export const notify = {
  success: (message: ReactNode, options?: NotifyOptions): string =>
    show("success", message, options),
  error: (message: ReactNode, options?: NotifyOptions): string =>
    show("error", message, options),
  warning: (message: ReactNode, options?: NotifyOptions): string =>
    show("warning", message, options),
  info: (message: ReactNode, options?: NotifyOptions): string =>
    show("info", message, options),
  dismiss,
};
