"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PATHS } from "@repo/routes";
import { NAV_ITEMS_CONFIG } from "./nav-config";
import MobileSubMenu from "./mobile/sub-menu";
import ProfileCTA from "./profile.cta";
import { ChevronDown, ShoppingBag } from "@repo/design/lucide";
import { cn } from "@repo/design/lib/utils";
import { Drawer, Menu, Box, Button, Badge, Stack } from "@mantine/core";
import styles from "./navigation.module.css";

interface INavigationMenuProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NavigationMenuComponent: React.FC<INavigationMenuProps> = ({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  const t = useTranslations("Navigation");

  const [openMobileSections, setOpenMobileSections] = useState<Record<string, boolean>>({
    astrology: true,
  });

  const toggleMobileSection = (id: string) => {
    setOpenMobileSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* -------------------------------------------------------------
          MOBILE NAVIGATION DRAWER
          ------------------------------------------------------------- */}
      <Drawer
        opened={isMobileMenuOpen}
        onClose={closeMobileMenu}
        position="left"
        size="380px"
        withCloseButton={false}
        className={styles.drawerRoot}
        data-lenis-prevent
      >
        <Box component="div" className={styles.drawerHeader}>
          <Box component="div" className={styles.drawerLogoWrap}>
            <Image
              src="/images/web-logo.png"
              alt="Astrology in Bharat"
              width={160}
              height={50}
              loading="eager"
              style={{ width: "auto", maxHeight: "42px" }}
            />
          </Box>
        </Box>

        <Box component="div" className={styles.drawerBody}>
          {NAV_ITEMS_CONFIG.map((section) => {
            const hasSubMenu = section.items && section.items.length > 0;
            const isSectionOpen = !!openMobileSections[section.id];
            const title = t(section.titleKey as any);
            const SectionIcon = section.icon || ShoppingBag;

            if (!hasSubMenu && section.href) {
              return (
                <Box component="div" key={section.id} className={styles.mobileItem}>
                  <Link
                    href={section.href}
                    onClick={closeMobileMenu}
                    className={cn(
                      styles.mobileLink,
                      section.iconBg || "",
                      section.iconColor || ""
                    )}
                  >
                    <Box component="div" className={styles.mobileItemIcon}>
                      <SectionIcon className="size-4" />
                    </Box>
                    <span className={styles.mobileItemTitle}>{title}</span>
                  </Link>
                </Box>
              );
            }

            return (
              <Box component="div" key={section.id} className={styles.mobileItem}>
                <Button
                  type="button"
                  onClick={() => toggleMobileSection(section.id)}
                  className={styles.mobileSectionBtn}
                  leftSection={<SectionIcon className="size-4" />}
                  rightSection={
                    <ChevronDown
                      className={cn(
                        styles.mobileChevron,
                        isSectionOpen && styles.mobileChevronOpen
                      )}
                    />
                  }
                  fullWidth
                  variant="subtle"
                >
                  {title}
                </Button>

                {section.items && isSectionOpen && (
                  <MobileSubMenu
                    items={section.items}
                    isOpen={isSectionOpen}
                    onItemClick={closeMobileMenu}
                  />
                )}
              </Box>
            );
          })}
        </Box>

        <Box component="div" className={styles.drawerFooter}>
          <ProfileCTA setIsMenuOpen={setIsMobileMenuOpen} />
        </Box>
      </Drawer>

      {/* -------------------------------------------------------------
          DESKTOP NAVIGATION (MANTINE MENU)
          ------------------------------------------------------------- */}
      <Box component="nav" className={styles.desktopNav} data-lenis-prevent>
        {NAV_ITEMS_CONFIG.map((section) => {
          const hasSubMenu = section.items && section.items.length > 0;
          const title = t(section.titleKey as any);
          const SectionIcon = section.icon || ShoppingBag;

          // Section without sub-menu -> direct link (e.g. Products)
          if (!hasSubMenu && section.href) {
            return (
              <Button
                key={section.id}
                component="a"
                href={section.href}
                className={cn(styles.desktopItem, section.iconColor || "")}
                leftSection={<SectionIcon className="size-4" />}
              >
                {title}
              </Button>
            );
          }

          // Section with sub-menu -> Mantine Menu with dropdown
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
                    const itemTitle = t(item.titleKey as any);
                    const itemBadge = item.badgeKey
                      ? t(item.badgeKey as any)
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
                                item.id === "live" && "animate-pulse"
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
    </>
  );
};

export default NavigationMenuComponent;
