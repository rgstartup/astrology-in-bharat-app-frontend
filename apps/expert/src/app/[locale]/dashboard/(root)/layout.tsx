import React from "react";
import { Box, Grid, GridCol, Stack } from "@mantine/core";
import { DashboardWelcome } from "@/features/dashboard/components/DashboardWelcome";

interface DashboardRootLayoutProps {
  children: React.ReactNode;
  stats: React.ReactNode;
  "recent-activity": React.ReactNode;
  "recent-appointments": React.ReactNode;
  "consultation-ratings": React.ReactNode;
  "manage-services": React.ReactNode;
}

/**
 * Server Component layout for dashboard home rendering parallel route slots in `(root)/`.
 */
export default function DashboardRootLayout({
  children,
  stats,
  "recent-activity": recentActivity,
  "recent-appointments": recentAppointments,
  "consultation-ratings": consultationRatings,
  "manage-services": manageServices,
}: DashboardRootLayoutProps) {
  return (
    <Stack gap="lg">
      <DashboardWelcome />

      <Box>{stats}</Box>

      <Grid gap="lg">
        <GridCol span={{ base: 12, lg: 4 }}>{recentActivity}</GridCol>
        <GridCol span={{ base: 12, lg: 8 }}>{recentAppointments}</GridCol>
      </Grid>

      <Grid gap="lg">
        <GridCol span={{ base: 12, lg: 6 }}>{consultationRatings}</GridCol>
        <GridCol span={{ base: 12, lg: 6 }}>{manageServices}</GridCol>
      </Grid>

      {children}
    </Stack>
  );
}
