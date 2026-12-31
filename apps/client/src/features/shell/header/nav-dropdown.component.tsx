"use client";

import { useState } from "react";
import { Menu } from "@mantine/core";
import { Link } from "@/i18n/navigation";
import { cx } from "@repo/design/cn";
import type { NavLinkItem } from "./header-nav.data";
import styles from "./shell-header.module.css";

interface NavDropdownProps {
  label: string;
  items: NavLinkItem[];
  heading?: {
    title: string;
    subtitle: string;
    icon: string;
  };
  mega?: boolean;
}

export function NavDropdown({
  label,
  items,
  heading,
  mega = false,
}: NavDropdownProps) {
  const [opened, setOpened] = useState(false);

  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      position="bottom-start"
      offset={12}
      withinPortal
    >
      <Menu.Target>
        <button
          type="button"
          className={cx(styles.navLink, opened && styles.navLinkOpen)}
          aria-expanded={opened}
        >
          <span>{label}</span>
          <i className="fa-solid fa-angle-down" aria-hidden="true" />
        </button>
      </Menu.Target>

      <Menu.Dropdown
        className={cx(styles.dropdown, mega && styles.megaDropdown)}
      >
        {heading && (
          <div className={styles.dropdownHeading}>
            <span className={styles.dropdownIcon} aria-hidden="true">
              <i className={heading.icon} />
            </span>
            <div>
              <strong>{heading.title}</strong>
              <small>{heading.subtitle}</small>
            </div>
          </div>
        )}

        {items.map((item) => {
          const isExternal = item.href.startsWith("http");
          if (isExternal) {
            return (
              <Menu.Item
                key={item.label}
                component="a"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.dropdownItem}
                leftSection={
                  <i
                    className={cx(item.icon, styles.dropdownItemIcon)}
                    aria-hidden="true"
                  />
                }
              >
                {item.label}
              </Menu.Item>
            );
          }

          return (
            <Menu.Item
              key={item.label}
              component={Link}
              href={item.href}
              className={styles.dropdownItem}
              leftSection={
                <i
                  className={cx(item.icon, styles.dropdownItemIcon)}
                  aria-hidden="true"
                />
              }
            >
              {item.label}
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
}
