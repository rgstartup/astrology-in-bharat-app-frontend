"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { NAV_ITEMS_CONFIG } from "./nav-config";
import { ChevronDown, ShoppingBag } from "@repo/design/lucide";
import { cn } from "@repo/design/lib/utils";
import { Menu, Box, Button, Badge, Stack } from "@mantine/core";
import styles from "./navigation.module.css";

/**
 * Desktop horizontal navigation menu using Mantine Menu dropdowns and subtle Button links.
 * Mobile navigation is handled by AppShell.Navbar (MobileNavbar).
 */
const NavigationMenuComponent: React.FC = () => {
  const t = useTranslations("Navigation");

  return (
    <Box component="nav" className={styles.desktopNav} data-lenis-prevent>
      {NAV_ITEMS_CONFIG.map((section) => {
        const hasSubMenu = Boolean(section.items && section.items.length > 0);
        const title = t(section.titleKey as Parameters<typeof t>[0]);
        const SectionIcon = section.icon || ShoppingBag;

        if (!hasSubMenu && section.href) {
          return (
            <Button
              key={section.id}
              component="a"
              href={section.href}
              variant="subtle"
              className={cn(styles.desktopItem, section.iconColor || "")}
              leftSection={<SectionIcon className="size-4" />}
            >
              {title}
            </Button>
          );
        }

        return (
          <Menu key={section.id} closeOnItemClick={true}>
            <Menu.Target>
              <Button
                type="button"
                className={styles.desktopTrigger}
                leftSection={<SectionIcon className="size-4" />}
                rightSection={<ChevronDown className="size-3" />}
              >
                {title}
              </Button>
            </Menu.Target>
            <Menu.Dropdown className={styles.dropdown}>
              <Stack gap="xs">
                {section.items?.map((item) => {
                  const Icon = item.icon;
                  const itemTitle = t(item.titleKey as Parameters<typeof t>[0]);
                  const itemBadge = item.badgeKey
                    ? t(item.badgeKey as Parameters<typeof t>[0])
                    : null;

                  return (
                    <Menu.Item
                      key={item.id}
                      component="a"
                      href={item.href}
                      className={styles.dropdownItem}
                      leftSection={<Icon className="size-5" />}
                      rightSection={
                        itemBadge ? (
                          <Badge
                            variant={item.id === "live" ? "red" : "amber"}
                            className={cn(
                              styles.dropdownBadge,
                              item.id === "live" && styles.dropdownBadgeLive,
                              item.id === "live" && "animate-pulse",
                            )}
                          >
                            {itemBadge}
                          </Badge>
                        ) : null
                      }
                    >
                      {itemTitle}
                    </Menu.Item>
                  );
                })}
              </Stack>
            </Menu.Dropdown>
          </Menu>
        );
      })}
    </Box>
  );
};

export default NavigationMenuComponent;
