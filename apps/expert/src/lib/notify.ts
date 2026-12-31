import { notifications, type NotificationData } from "@repo/design/mantine";

export type NotifyInput = string | Omit<NotificationData, "color">;

function toProps(input: NotifyInput): Omit<NotificationData, "color"> {
  return typeof input === "string" ? { message: input } : input;
}

export const notify = {
  success: (input: NotifyInput) =>
    notifications.show({
      ...toProps(input),
      color: "emerald",
    }),

  error: (input: NotifyInput) =>
    notifications.show({
      ...toProps(input),
      color: "danger",
    }),

  warning: (input: NotifyInput) =>
    notifications.show({
      ...toProps(input),
      color: "amber",
    }),

  info: (input: NotifyInput) =>
    notifications.show({
      ...toProps(input),
      color: "info",
    }),
};
