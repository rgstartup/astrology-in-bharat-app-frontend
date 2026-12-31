"use client";

import { useEffect, useState } from "react";
import { Menu } from "@mantine/core";
import { useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { PATHS } from "@repo/routes";
import { cx } from "@repo/design/cn";
import { SUPPORTED_LOCALES, TOPBAR_MESSAGES } from "./header-nav.data";
import styles from "./shell-header.module.css";

export function TopBar() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [messageIndex, setMessageIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setIsChanging(true);
      window.setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % TOPBAR_MESSAGES.length);
        setIsChanging(false);
      }, 250);
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

  const currentLocaleLabel =
    SUPPORTED_LOCALES.find((item) => item.code === locale)?.label ?? "English";

  const handleLocaleChange = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className={styles.topbar}>
      <div className={styles.container}>
        <div className={styles.topbarInner}>
          <div className={styles.topbarLeft}>
            <span className={styles.statusDot} aria-hidden="true" />
            <div className={styles.topbarText}>
              <span className={cx(isChanging && styles.topbarMessageChanging)}>
                {TOPBAR_MESSAGES[messageIndex]}
              </span>
            </div>
          </div>

          <div className={styles.topbarRight}>
            <Link href={PATHS.HELP} className={styles.topbarLink}>
              <i className="fa-regular fa-circle-question" aria-hidden="true" />
              <span>Help &amp; Support</span>
            </Link>

            <span className={styles.topDivider} aria-hidden="true" />

            <Menu position="bottom-end" offset={10} withinPortal>
              <Menu.Target>
                <button
                  type="button"
                  className={styles.languageBtn}
                  aria-label="Select language"
                >
                  <i className="fa-solid fa-globe" aria-hidden="true" />
                  <span>{currentLocaleLabel}</span>
                  <i
                    className={cx("fa-solid fa-angle-down", styles.smallIcon)}
                    aria-hidden="true"
                  />
                </button>
              </Menu.Target>

              <Menu.Dropdown className={styles.dropdown}>
                {SUPPORTED_LOCALES.map((item) => (
                  <Menu.Item
                    key={item.code}
                    className={cx(
                      styles.dropdownItem,
                      item.code === locale && styles.dropdownItemActive,
                    )}
                    onClick={() => handleLocaleChange(item.code)}
                  >
                    <span>{item.label}</span>
                  </Menu.Item>
                ))}
              </Menu.Dropdown>
            </Menu>
          </div>
        </div>
      </div>
    </div>
  );
}
