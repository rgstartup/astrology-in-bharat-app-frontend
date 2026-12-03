"use client";

import React, { memo, useCallback, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Alert,
  Box,
  Button,
  NavLink,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";
import {
  Bell,
  CalendarCheck,
  Coins,
  CreditCard,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  Wallet,
  X,
} from "@repo/design/lucide";
import { useAuthStore } from "@/store/useAuthStore";
import expertMenu from "../../../public/data/expert_menu.json";
import classes from "./sidebar.module.css";

const IconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  CalendarCheck,
  Coins,
  History,
  User,
  Settings,
  LogOut,
  Wallet,
  CreditCard,
  Bell,
};

interface MenuItem {
  label: string;
  href: string;
  icon: React.ElementType;
  submenu?: Omit<MenuItem, "submenu">[];
  onClick?: () => void;
}

export interface SidebarProps {
  isOpen?: boolean;
  toggleSidebar?: () => void;
  onNavigate?: () => void;
}

/**
 * Mantine-based Expert Dashboard navigation sidebar.
 *
 * @param props - Navigation callback handlers
 * @returns Sidebar navigation stack
 */
export const Sidebar: React.FC<SidebarProps> = memo(
  ({ toggleSidebar, onNavigate }) => {
    const pathname = usePathname();
    const router = useRouter();
    const { logout, user } = useAuthStore();

    const handleClose = useCallback(() => {
      onNavigate?.();
      if (!onNavigate && toggleSidebar) toggleSidebar();
    }, [onNavigate, toggleSidebar]);

    const handleLogout = useCallback(async () => {
      await logout();
      handleClose();
      router.push("/");
    }, [logout, handleClose, router]);

    const menuItems = useMemo((): MenuItem[] => {
      return expertMenu.menuItems.map((item: any) => ({
        ...item,
        icon: IconMap[item.icon] || User,
        onClick: item.isLogout ? handleLogout : undefined,
        submenu: item.submenu?.map((sub: any) => ({
          ...sub,
          icon: IconMap[sub.icon] || User,
          onClick: sub.isLogout ? handleLogout : undefined,
        })),
      }));
    }, [handleLogout]);

    const initialOpenSubmenu = useMemo(() => {
      return (
        menuItems.find(
          (item) =>
            item.submenu && item.submenu.some((sub) => sub.href === pathname),
        )?.label || null
      );
    }, [menuItems, pathname]);

    const [openSubmenu, setOpenSubmenu] = useState<string | null>(
      initialOpenSubmenu,
    );

    const kycStatus = (user?.kycStatus || "").toLowerCase();

    return (
      <Stack h="100%" gap={0} bg="#301118" c="white">
        <Box p="md" bg="white" style={{ borderBottom: "1px solid #e2e8f0" }}>
          <img
            src="/images/web-logo.png"
            alt="Astrology in Bharat"
            style={{ display: "block", maxHeight: 40, borderRadius: 8 }}
          />
        </Box>

        <ScrollArea flex={1} p="sm">
          <Stack gap={4}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              if (item.onClick) {
                return (
                  <NavLink
                    key={item.label}
                    label={item.label}
                    leftSection={<Icon size={18} />}
                    onClick={item.onClick}
                    className={classes.navItem}
                  />
                );
              }

              if (item.submenu && item.submenu.length > 0) {
                const isOpen = openSubmenu === item.label;
                return (
                  <NavLink
                    key={item.label}
                    label={item.label}
                    leftSection={<Icon size={18} />}
                    opened={isOpen}
                    onChange={() =>
                      setOpenSubmenu((prev) =>
                        prev === item.label ? null : item.label,
                      )
                    }
                    className={classes.navItem}
                  >
                    {item.submenu.map((sub) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <NavLink
                          key={sub.label}
                          component={Link}
                          href={sub.href}
                          label={sub.label}
                          active={isSubActive}
                          variant="filled"
                          color="orange"
                          onClick={handleClose}
                          className={classes.navItem}
                        />
                      );
                    })}
                  </NavLink>
                );
              }

              const isActive = pathname === item.href;
              return (
                <NavLink
                  key={item.label}
                  component={Link}
                  href={item.href}
                  label={item.label}
                  leftSection={<Icon size={18} />}
                  active={isActive}
                  variant="filled"
                  color="orange"
                  onClick={handleClose}
                  className={classes.navItem}
                />
              );
            })}
          </Stack>
        </ScrollArea>

        {kycStatus === "rejected" && (
          <Box p="sm">
            <Alert
              color="red"
              variant="filled"
              radius="md"
              icon={<X size={16} />}
              title="Profile Rejected"
            >
              <Stack gap="xs">
                <Text size="xs" lineClamp={2}>
                  {user?.rejectionReason ||
                    user?.profile_expert?.rejectionReason ||
                    "Check profile"}
                </Text>
                <Button
                  component={Link}
                  href="/dashboard/profilemanagement"
                  size="xs"
                  variant="white"
                  color="red"
                  onClick={handleClose}
                >
                  Edit profile
                </Button>
              </Stack>
            </Alert>
          </Box>
        )}
      </Stack>
    );
  },
);

Sidebar.displayName = "Sidebar";
