"use client";

import React from "react";
import Link from "next/link";
import {
  Avatar,
  Box,
  Menu,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { ChevronDown, Image as ImageIcon, LogOut, User } from "@repo/design/lucide";
import classes from "./header.module.css";

interface HeaderProfileUser {
  name?: string | null;
  email?: string | null;
  profilePic?: string | null;
  avatar?: string | null;
  specialization?: string | null;
  profession?: { title?: string | null } | null;
  professions?: Array<{
    is_primary?: boolean;
    profession?: { title?: string | null } | null;
  }> | null;
}

export interface HeaderProfileMenuProps {
  user: HeaderProfileUser | null | undefined;
  onLogout: () => void;
  onViewPhoto: () => void;
}

function getProfessionLabel(user: HeaderProfileUser | null | undefined): string {
  return (
    user?.professions?.find((p) => p?.is_primary)?.profession?.title ||
    user?.professions?.[0]?.profession?.title ||
    user?.profession?.title ||
    user?.specialization ||
    "Astrologer"
  );
}

/**
 * Header account trigger using UnstyledButton + Mantine Avatar (`name` + `src`)
 * showing expert name and profession, opening the account menu on click.
 */
export const HeaderProfileMenu: React.FC<HeaderProfileMenuProps> = ({
  user,
  onLogout,
  onViewPhoto,
}) => {
  const name = user?.name || "Expert";
  const src = user?.profilePic || user?.avatar || undefined;
  const profession = getProfessionLabel(user);

  return (
    <Menu position="bottom-end" shadow="md" radius="md" width={220}>
      <Menu.Target>
        <UnstyledButton
          className={classes.profileTrigger}
          aria-label="Open account menu"
        >
          <Avatar
            src={src}
            name={name}
            color="initials"
            radius="xl"
            size={36}
          />
          <Box visibleFrom="sm" className={classes.profileMeta}>
            <Text size="sm" fw={600} c="var(--app-text)" truncate>
              {name}
            </Text>
            <Text size="xs" c="dimmed" truncate>
              {profession}
            </Text>
          </Box>
          <Box visibleFrom="sm" className={classes.chevron}>
            <ChevronDown size={15} strokeWidth={2} />
          </Box>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>
          <Text size="xs" fw={600} c="var(--app-text)" truncate>
            {name}
          </Text>
          {user?.email && (
            <Text size="xs" c="dimmed" truncate>
              {user.email}
            </Text>
          )}
        </Menu.Label>
        <Menu.Divider />
        <Menu.Item
          component={Link}
          href="/dashboard/settings"
          leftSection={<User size={15} />}
        >
          View Profile
        </Menu.Item>
        <Menu.Item
          leftSection={<ImageIcon size={15} />}
          onClick={onViewPhoto}
        >
          View Photo
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          color="danger"
          leftSection={<LogOut size={15} />}
          onClick={onLogout}
        >
          Log Out
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
