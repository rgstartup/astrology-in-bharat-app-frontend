"use client";

import React from "react";
import { AppShell, Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import {
  TopStatusBar,
  useAccountStatusBanner,
} from "@/components/layout/TopStatusBar";
import { DashboardBanners } from "@/components/dashboard/DashboardBanners";
import type { LayoutProps } from "@/types/expert";
import "react-calendar/dist/Calendar.css";
import classes from "./dashboard-shell.module.css";

/**
 * Mantine AppShell for the Expert Portal dashboard.
 * Borderless white header + navbar frame with a soft neutral main canvas.
 */
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [opened, { toggle, close }] = useDisclosure(false);
  const statusBanner = useAccountStatusBanner();

  return (
    <AppShell
      header={{ height: statusBanner ? 96 : 60 }}
      navbar={{
        width: 260,
        breakpoint: "md",
        collapsed: { mobile: !opened },
      }}
      padding="lg"
      withBorder={false}
      classNames={{
        header: classes.header,
        navbar: classes.navbar,
        main: classes.main,
      }}
    >
      <AppShell.Header>
        <TopStatusBar banner={statusBanner} />
        <Box className={classes.headerInner}>
          <Header opened={opened} toggleSidebar={toggle} />
        </Box>
      </AppShell.Header>

      <AppShell.Navbar>
        <Sidebar onNavigate={close} />
      </AppShell.Navbar>

      <AppShell.Main>
        <DashboardBanners />
        {children}
      </AppShell.Main>
    </AppShell>
  );
};

export default Layout;
