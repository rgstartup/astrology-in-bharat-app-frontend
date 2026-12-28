"use client";

import React, { useEffect, useState } from "react";
import { AppShell } from "@mantine/core";
import { useDisclosure, useHeadroom } from "@mantine/hooks";
import ProfileImagePreviewModal from "./profile-image-preview.modal";
import TopHeader from "./top";
import BottomHeader from "./bottom";
import AskExpertCTA from "./bottom/ask-expert.cta";
import { MobileNavbar } from "./bottom/navigation/mobile/mobile-navbar.root";
import { usePathname } from "@/i18n/navigation";
import { cx } from "@repo/design/cn";
import styles from "./shell.module.css";

const TOP_HEADER_SCROLL_DISTANCE = 60;
const SHADOW_SCROLL_THRESHOLD = 10;

interface HeaderProps {
  /** Whether to render the global header and mobile navbar shell. */
  show: boolean;
  /** Page content and footer rendered inside AppShell.Main. */
  children?: React.ReactNode;
}

/**
 * Global application shell wrapping two-row AppShell.Header (TopHeader + BottomHeader),
 * collapsible mobile AppShell.Navbar, AppShell.Main page content, and floating AskExpertCTA.
 * @param props.show Controls header/navbar visibility; when false, renders children directly.
 * @param props.children Page content rendered inside AppShell.Main.
 */
const Header: React.FC<HeaderProps> = ({ show, children }) => {
  const pathname = usePathname();
  const { pinned } = useHeadroom({
    fixedAt: 0,
    scrollDistance: TOP_HEADER_SCROLL_DISTANCE,
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [opened, { toggle, close }] = useDisclosure(false);

  useEffect(() => {
    const updateScrolled = () => {
      const next = window.scrollY > SHADOW_SCROLL_THRESHOLD;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  if (!show) {
    return <>{children}</>;
  }

  return (
    <AppShell
      header={{ height: { base: 112, lg: 128 }, collapsed: false }}
      navbar={{
        width: 300,
        breakpoint: "lg",
        collapsed: { mobile: !opened, desktop: true },
      }}
      padding={0}
    >
      <AppShell.Header withBorder={false} className={styles.header}>
        <div
          className={cx(styles.headerStack, !pinned && styles.headerStackHidden)}
        >
          <TopHeader />
          <BottomHeader
            isMobileMenuOpen={opened}
            onToggleMobileMenu={toggle}
            isScrolled={isScrolled || !pinned}
          />
        </div>
      </AppShell.Header>

      <MobileNavbar onClose={close} />

      <AppShell.Main className={styles.main}>{children}</AppShell.Main>

      <AskExpertCTA />
      <ProfileImagePreviewModal />
    </AppShell>
  );
};

export default Header;
