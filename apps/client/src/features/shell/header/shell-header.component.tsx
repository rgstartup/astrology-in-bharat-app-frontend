"use client";

import { useEffect, useState } from "react";
import { useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Link, usePathname } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import { cx } from "@repo/design/cn";
import {
  FREE_TOOLS_LINKS,
  MORE_LINKS,
  PRIMARY_LINKS,
} from "./header-nav.data";
import { TopBar } from "./top-bar.component";
import { BrandLogo } from "./brand-logo.component";
import { NavDropdown } from "./nav-dropdown.component";
import { MobileMenu } from "./mobile-menu.component";
import styles from "./shell-header.module.css";

export function ShellHeader() {
  const pathname = usePathname();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });
  const [mobileOpened, { open: openMobile, close: closeMobile }] =
    useDisclosure(false);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isAnimatingTheme, setIsAnimatingTheme] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = computedColorScheme === "dark";

  const handleToggleTheme = () => {
    setColorScheme(isDark ? "light" : "dark");
    setIsAnimatingTheme(false);
    window.requestAnimationFrame(() => setIsAnimatingTheme(true));
  };

  return (
    <header className={cx(styles.header, isScrolled && styles.scrolled)}>
      <TopBar />

      <nav className={styles.navbar} aria-label="Main navigation">
        <div className={styles.container}>
          <div className={styles.navbarInner}>
            {/* Brand Logo */}
            <BrandLogo />

            {/* Desktop Navigation */}
            <div className={styles.desktopNav}>
              {PRIMARY_LINKS.map((item) => {
                const isActive =
                  item.href === PATHS.HOME
                    ? pathname === "/"
                    : pathname.startsWith(item.href.split("?")[0] ?? item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cx(
                      styles.navLink,
                      isActive && styles.navLinkActive,
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <NavDropdown
                label="Free Tools"
                items={FREE_TOOLS_LINKS}
                mega
                heading={{
                  title: "Explore Free Tools",
                  subtitle: "Discover more about astrology",
                  icon: "fa-solid fa-wand-magic-sparkles",
                }}
              />

              <NavDropdown label="More" items={MORE_LINKS} />
            </div>

            {/* Header Actions */}
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.themeToggle}
                onClick={handleToggleTheme}
                aria-label={
                  isDark ? "Switch to light mode" : "Switch to dark mode"
                }
                aria-pressed={isDark}
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                <span
                  className={cx(
                    styles.themeIcon,
                    isAnimatingTheme && styles.themeIconAnimating,
                  )}
                >
                  <i
                    className={cx(
                      "fa-regular",
                      styles.iconLight,
                      "fa-moon",
                    )}
                    aria-hidden="true"
                  />
                  <i
                    className={cx(
                      "fa-regular",
                      styles.iconDark,
                      "fa-sun",
                    )}
                    aria-hidden="true"
                  />
                </span>
              </button>

              <Link
                href={PATHS.LOGIN}
                className={cx(styles.loginBtn, styles.desktopOnly)}
              >
                <i className="fa-regular fa-user" aria-hidden="true" />
                <span>Login</span>
              </Link>

              <Link
                href={PATHS.CONSULTANTS.ROOT}
                className={cx(styles.primaryBtn, styles.desktopOnly)}
              >
                <span className={styles.btnShine} aria-hidden="true" />
                <i className="fa-solid fa-star-of-life" aria-hidden="true" />
                <span>Find Astrologer</span>
                <i
                  className={cx("fa-solid fa-arrow-right", styles.btnArrow)}
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                className={styles.mobileToggle}
                onClick={openMobile}
                aria-label="Open navigation"
                aria-expanded={mobileOpened}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <MobileMenu opened={mobileOpened} onClose={closeMobile} />
    </header>
  );
}
