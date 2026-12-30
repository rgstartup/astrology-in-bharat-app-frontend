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
 * DashVista-inspired pill navigation sidebar on a clean borderless white surface.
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
      <Stack h="100%" gap="md" bg="white">
        <ScrollArea flex={1} offsetScrollbars={false} scrollbarSize={4}>
          <Stack gap={4}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              if (item.onClick) {
                return (
                  <NavLink
                    key={item.label}
                    label={item.label}
                    leftSection={<Icon size={18} strokeWidth={1.9} />}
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
                    leftSection={<Icon size={18} strokeWidth={1.9} />}
                    opened={isOpen}
                    onChange={() =>
                      setOpenSubmenu((prev) =>
                        prev === item.label ? null : item.label,
                      )
                    }
                    className={classes.navItem}
                  >
                    <Stack gap={2} mt={4}>
                      {item.submenu.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <NavLink
                            key={sub.label}
                            component={Link}
                            href={sub.href}
                            label={sub.label}
                            active={isSubActive}
                            variant="subtle"
                            onClick={handleClose}
                            className={classes.subNavItem}
                          />
                        );
                      })}
                    </Stack>
                  </NavLink>
                );
              }

              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname?.startsWith(`${item.href}/`));

              return (
                <NavLink
                  key={item.label}
                  component={Link}
                  href={item.href}
                  label={item.label}
                  leftSection={<Icon size={18} strokeWidth={1.9} />}
                  active={isActive}
                  variant="subtle"
                  onClick={handleClose}
                  className={classes.navItem}
                />
              );
            })}
          </Stack>
        </ScrollArea>

        {kycStatus === "rejected" && (
          <Box>
            <Alert
              color="red"
              variant="light"
              radius="lg"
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
                  href="/dashboard/settings"
                  size="xs"
                  color="red"
                  radius="xl"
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
