"use client";

import { Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { BellOff } from "@repo/design/lucide";
import { useTranslations } from "next-intl";

interface EmptyNotificationProps {
  show: boolean;
}

/**
 * Empty state shown when the user has no notifications.
 */
const EmptyNotification = ({ show }: EmptyNotificationProps) => {
  const t = useTranslations("Header");

  if (!show) return null;

  return (
    <Stack align="center" justify="center" px="md" py="xl" ta="center" gap="xs">
      <ThemeIcon size={56} radius="xl" color="aibMaroon" variant="light" mb={4}>
        <BellOff size={24} />
      </ThemeIcon>
      <Title order={5} fz="md" fw={700} c="var(--app-text)">
        {t("noNotificationsYet")}
      </Title>
      <Text fz="sm" c="var(--app-text-secondary)" maw={250} lh={1.5}>
        {t("noNotificationsDesc")}
      </Text>
    </Stack>
  );
};

export default EmptyNotification;
