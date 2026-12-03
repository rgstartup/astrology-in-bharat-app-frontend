"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  AppShell,
  Badge,
  CloseButton,
  Divider,
  Group,
  NavLink,
  ScrollArea,
  Stack,
  ThemeIcon,
} from "@mantine/core";
import { ShoppingBag } from "@repo/design/lucide";
import { Link, usePathname } from "@/i18n/navigation";
import {
  NAV_ITEMS_CONFIG,
  type NavMenuSectionConfig,
  type NavSubItemConfig,
} from "../nav-config";
import ProfileCTA from "../profile.cta";
import LanguageSwitcherDropdown from "../../../top/language-switcher.button";
import styles from "./mobile-navbar.module.css";

interface MobileNavbarProps {
  /** Callback to close the mobile navbar when a link or close button is pressed. */
  onClose: () => void;
}

/**
 * Renders an optional status badge (e.g. Live / Popular) for a sub-navigation item.
 * @param item Sub-navigation configuration item.
 */
function SubNavBadge({ item }: { item: NavSubItemConfig }) {
  const t = useTranslations("Navigation");
  if (!item.badgeKey) return null;

  const badgeLabel = t(item.badgeKey as Parameters<typeof t>[0]);
  const badgeColor = item.id === "live" ? "red" : "gold";
  const badgeVariant = item.id === "live" ? "filled" : "light";

  return (
    <Badge size="xs" color={badgeColor} variant={badgeVariant} radius="xl">
      {badgeLabel}
    </Badge>
  );
}

/**
 * Renders a single nested navigation link inside an expandable mobile section.
 */
function SubNavItem({
  item,
  pathname,
  onClose,
}: {
  item: NavSubItemConfig;
  pathname: string;
  onClose: () => void;
}) {
  const t = useTranslations("Navigation");
  const Icon = item.icon;
  const title = t(item.titleKey as Parameters<typeof t>[0]);
  const isActive = pathname === item.href;

  return (
    <NavLink
      component={Link}
      href={item.href}
      label={title}
      active={isActive}
      color="aibMaroon"
      onClick={onClose}
      className={styles.subNavLink}
      leftSection={
        <ThemeIcon variant="light" color="gray" size="sm" radius="md">
          <Icon size={15} />
        </ThemeIcon>
      }
      rightSection={<SubNavBadge item={item} />}
    />
  );
}

/**
 * Renders a top-level mobile navigation section (either a direct link or collapsible group).
 */
function MobileNavSection({
  section,
  pathname,
  onClose,
}: {
  section: NavMenuSectionConfig;
  pathname: string;
  onClose: () => void;
}) {
  const t = useTranslations("Navigation");
  const title = t(section.titleKey as Parameters<typeof t>[0]);
  const SectionIcon = section.icon ?? ShoppingBag;
  const hasSubMenu = Boolean(section.items && section.items.length > 0);

  if (!hasSubMenu && section.href) {
    return (
      <NavLink
        component={Link}
        href={section.href}
        label={title}
        active={pathname === section.href}
        color="aibMaroon"
        onClick={onClose}
        className={styles.navLink}
        leftSection={
          <ThemeIcon variant="light" color="gray" size="md" radius="md">
            <SectionIcon size={16} />
          </ThemeIcon>
        }
      />
    );
  }

  const hasActiveChild = Boolean(
    section.items?.some((item) => pathname === item.href),
  );

  return (
    <NavLink
      label={title}
      defaultOpened={hasActiveChild}
      childrenOffset={16}
      color="aibMaroon"
      className={styles.navLink}
      leftSection={
        <ThemeIcon variant="light" color="gray" size="md" radius="md">
          <SectionIcon size={16} />
        </ThemeIcon>
      }
    >
      {section.items?.map((item) => (
        <SubNavItem
          key={item.id}
          item={item}
          pathname={pathname}
          onClose={onClose}
        />
      ))}
    </NavLink>
  );
}

/**
 * Mantine AppShell.Navbar mobile navigation drawer menu.
 * Displays brand header, scrollable NavLink hierarchy, and Mantine-first ProfileCTA footer.
 * @param props.onClose Callback invoked to collapse the mobile navbar.
 */
export function MobileNavbar({ onClose }: MobileNavbarProps) {
  const pathname = usePathname();

  return (
    <AppShell.Navbar p="md" className={styles.navbarRoot}>
      <AppShell.Section grow component={ScrollArea} scrollbarSize={6}>
        <Stack gap={4} py={4}>
          {NAV_ITEMS_CONFIG.map((section) => (
            <MobileNavSection
              key={section.id}
              section={section}
              pathname={pathname}
              onClose={onClose}
            />
          ))}
        </Stack>
      </AppShell.Section>

      <AppShell.Section>
        <Divider color="gray.2" my="sm" />
        <ProfileCTA onClose={onClose} />
      </AppShell.Section>
    </AppShell.Navbar>
  );
}
