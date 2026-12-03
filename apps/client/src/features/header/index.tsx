"use client";

import React, { useEffect } from "react";
import { AppShell } from "@mantine/core";
import { useDisclosure, useHeadroom, useWindowScroll } from "@mantine/hooks";
import ProfileImagePreviewModal from "./profile-image-preview.modal";
import BottomHeader from "./bottom";
import AskExpertCTA from "./bottom/ask-expert.cta";
import { MobileNavbar } from "./bottom/navigation/mobile/mobile-navbar.root";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@repo/design/lib/utils";
import styles from "./shell.module.css";

interface HeaderProps {
  /** Whether to render the global header and mobile navbar shell. */
  show: boolean;
  /** Page content and footer rendered inside AppShell.Main. */
  children?: React.ReactNode;
}

/**
 * Global application shell wrapping single-row AppShell.Header, collapsible mobile
 * AppShell.Navbar, AppShell.Main page content, and floating AskExpertCTA.
 * @param props.show Controls header/navbar visibility; when false, renders children directly.
 * @param props.children Page content rendered inside AppShell.Main.
 */
const Header: React.FC<HeaderProps> = ({ show, children }) => {
  const pathname = usePathname();
  const pinned = useHeadroom({ fixedAt: 120 });
  const [{ y }] = useWindowScroll();
  const [opened, { toggle, close }] = useDisclosure(false);
  const isScrolled = y > 10;

  useEffect(() => {
    close();
  }, [pathname, close]);

  if (!show) {
    return <>{children}</>;
  }

  return (
    <AppShell
      header={{ height: { base: 64, lg: 96 }, collapsed: !pinned }}
      navbar={{
        width: 300,
        breakpoint: "lg",
        collapsed: { mobile: !opened, desktop: true },
      }}
      padding={0}
    >
      <AppShell.Header
        withBorder={false}
        className={cn(styles.header, isScrolled && styles.scrolled)}
      >
        <BottomHeader isMobileMenuOpen={opened} onToggleMobileMenu={toggle} />
      </AppShell.Header>

      <MobileNavbar onClose={close} />

      <AppShell.Main className={styles.main}>{children}</AppShell.Main>

      <AskExpertCTA />
      <ProfileImagePreviewModal />
    </AppShell>
  );
};

export default Header;
