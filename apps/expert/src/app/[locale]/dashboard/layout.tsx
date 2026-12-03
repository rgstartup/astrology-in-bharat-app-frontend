"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AppShell, Box, Grid, Stack, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { DashboardBanners } from "@/components/dashboard/DashboardBanners";
import { useAuthStore } from "@/store/useAuthStore";
import type { LayoutProps } from "@/types/expert";
import "react-calendar/dist/Calendar.css";

interface DashboardLayoutProps extends LayoutProps {
  stats: React.ReactNode;
  recentActivity: React.ReactNode;
  recentAppointments: React.ReactNode;
  consultationRatings: React.ReactNode;
  manageServices: React.ReactNode;
}

function DashboardMainContent({
  isDashboardHome,
  userName,
  children,
  stats,
  recentActivity,
  recentAppointments,
  consultationRatings,
  manageServices,
}: {
  isDashboardHome: boolean;
  userName: string;
  children: React.ReactNode;
  stats: React.ReactNode;
  recentActivity: React.ReactNode;
  recentAppointments: React.ReactNode;
  consultationRatings: React.ReactNode;
  manageServices: React.ReactNode;
}) {
  if (!isDashboardHome) {
    return <>{children}</>;
  }

  return (
    <Stack gap="lg">
      <Stack gap={4}>
        <Title order={2} fz={{ base: "xl", sm: 24 }} fw={700}>
          Welcome back, {userName}!
        </Title>
        <Text size="sm" c="dimmed">
          Here&apos;s what&apos;s happening with your consultations today.
        </Text>
      </Stack>

      <Box>{stats}</Box>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 4 }}>{recentActivity}</Grid.Col>
        <Grid.Col span={{ base: 12, lg: 8 }}>{recentAppointments}</Grid.Col>
      </Grid>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 6 }}>{consultationRatings}</Grid.Col>
        <Grid.Col span={{ base: 12, lg: 6 }}>{manageServices}</Grid.Col>
      </Grid>
    </Stack>
  );
}

/**
 * Mantine AppShell layout for the Expert Portal dashboard.
 */
const Layout: React.FC<DashboardLayoutProps> = ({
  children,
  stats,
  recentActivity,
  recentAppointments,
  consultationRatings,
  manageServices,
}) => {
  const { user } = useAuthStore();
  const pathname = usePathname() || "";
  const [opened, { toggle, close }] = useDisclosure(false);

  const normalizedPath = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
  const isDashboardHome =
    normalizedPath === "/dashboard" || normalizedPath === "/dashboard/";

  return (
    <AppShell
      header={{ height: 68 }}
      navbar={{
        width: 256,
        breakpoint: "md",
        collapsed: { mobile: !opened },
      }}
      padding={{ base: "md", sm: "lg" }}
      bg="#f8fafc"
    >
      <AppShell.Header bg="white" style={{ borderBottomColor: "#e2e8f0" }}>
        <Header opened={opened} toggleSidebar={toggle} />
      </AppShell.Header>

      <AppShell.Navbar p={0} style={{ borderRightColor: "#301118" }}>
        <Sidebar onNavigate={close} />
      </AppShell.Navbar>

      <AppShell.Main>
        <DashboardBanners />
        <DashboardMainContent
          isDashboardHome={isDashboardHome}
          userName={user?.name || "Expert"}
          stats={stats}
          recentActivity={recentActivity}
          recentAppointments={recentAppointments}
          consultationRatings={consultationRatings}
          manageServices={manageServices}
        >
          {children}
        </DashboardMainContent>
      </AppShell.Main>
    </AppShell>
  );
};

export default Layout;
