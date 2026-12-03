"use client";

import type { ReactNode } from "react";
import { Anchor, Button, Group, Menu, ScrollArea, Title } from "@mantine/core";
import { Trash2 } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { Link } from "@/i18n/navigation";
import type { INotification } from "@/lib/types/notification.type";
import { useTranslations } from "next-intl";
import styles from "./notification.module.css";

interface NotificationDropDownProps {
  closeDropdown: () => void;
  notifications: INotification[];
  handleClearAll: () => void;
  children: ReactNode;
}

function ClearAllButton({
  show,
  handleClearAll,
  text,
}: {
  show: boolean;
  handleClearAll: () => void;
  text: string;
}) {
  if (!show) return null;

  return (
    <Button
      type="button"
      variant="subtle"
      color="red"
      size="xs"
      leftSection={<Trash2 size={13} />}
      onClick={handleClearAll}
    >
      {text}
    </Button>
  );
}

/**
 * Mantine Menu.Dropdown body for header notifications.
 */
const NotificationDropDown = ({
  closeDropdown,
  notifications,
  handleClearAll,
  children,
}: NotificationDropDownProps) => {
  const t = useTranslations("Header");

  return (
    <Menu.Dropdown p={0} style={{ overflow: "hidden" }} data-lenis-prevent>
      <Group justify="space-between" className={styles.dropdownHeader}>
        <Title order={4} fz="md" fw={700} c="var(--app-text)">
          {t("notifications")}
        </Title>
        <ClearAllButton
          show={notifications.length > 0}
          text={t("clearAll")}
          handleClearAll={handleClearAll}
        />
      </Group>

      <ScrollArea.Autosize mah={380} type="auto">
        {children}
      </ScrollArea.Autosize>

      <div className={styles.dropdownFooter}>
        <Anchor
          component={Link}
          href={`${PATHS.PROFILE}?tab=notifications`}
          fw={700}
          fz="sm"
          c="aibMaroon.7"
          underline="hover"
          onClick={closeDropdown}
        >
          {t("viewAll")}
        </Anchor>
      </div>
    </Menu.Dropdown>
  );
};

export default NotificationDropDown;
