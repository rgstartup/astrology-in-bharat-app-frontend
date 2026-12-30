"use client";

import React, { useEffect, useState } from "react";
import {
  Badge,
  Group,
  Paper,
  Stack,
  Table,
  Text,
  TextInput,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { CalendarDays, Search } from "@repo/design/lucide";
import { format } from "date-fns";
import { useRecentAppointmentsStore } from "@/features/dashboard/store/recent-appointments.store";
import { TableSkeleton } from "@/components/dashboard/DashboardSkeletons";
import UpcomingAppointmentsEmpty from "@/app/[locale]/dashboard/(root)/@recent-appointments/UpcomingAppointmentsEmpty";

interface RecentAppointment {
  id: string | number;
  name: string;
  service: string;
  date: string;
  status: string;
  terminatedBy?: string | null | undefined;
}

const STATUS_COLORS: Record<string, string> = {
  pending: "yellow",
  active: "blue",
  completed: "green",
  expired: "orange",
  cancelled: "red",
  confirmed: "green",
};

function getStatusLabel(appt: RecentAppointment): string {
  if (appt.terminatedBy === "admin") return "Terminated";
  switch (appt.status) {
    case "pending":
      return "Waiting";
    case "active":
      return "Live";
    case "completed":
      return "Completed";
    case "expired":
      return "Expired";
    case "cancelled":
      return "Cancelled";
    case "confirmed":
      return "Confirmed";
    default:
      return appt.status;
  }
}

interface UpcomingAppointmentsClientProps {
  initialData: any[];
}

/**
 * Mantine-based recent appointments table card with live search.
 */
export function UpcomingAppointmentsClient({
  initialData,
}: UpcomingAppointmentsClientProps) {
  const { data, search, loading, fetch } = useRecentAppointmentsStore();
  const [searchTerm, setSearchTerm] = useState(search);

  useEffect(() => {
    if (initialData && initialData.length > 0) {
      useRecentAppointmentsStore.setState({ data: initialData });
    } else {
      fetch("");
    }
  }, [initialData, fetch]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    fetch(val);
  };

  if (loading && !data.length) return <TableSkeleton />;

  const filtered = (data || []).filter(
    (appt) =>
      appt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appt.service.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Paper withBorder p="lg" radius="md" bg="white" h="100%">
      <Stack gap="md">
        <Group justify="space-between" wrap="wrap" gap="sm">
          <Group gap="xs">
            <ThemeIcon variant="light" color="orange" size="md" radius="md">
              <CalendarDays size={16} />
            </ThemeIcon>
            <Title order={3} size="h5">
              Recent Appointments
            </Title>
            <Badge variant="light" color="gray" size="sm">
              Recent
            </Badge>
          </Group>

          <TextInput
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
            leftSection={<Search size={15} />}
            size="sm"
            w={{ base: "100%", sm: 220 }}
          />
        </Group>

        <Table.ScrollContainer minWidth={540}>
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th>Service</Table.Th>
                <Table.Th>Consultation Time</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filtered.length === 0 ? (
                <UpcomingAppointmentsEmpty />
              ) : (
                filtered.map((appt) => {
                  const badgeColor =
                    appt.terminatedBy === "admin"
                      ? "red"
                      : STATUS_COLORS[appt.status] || "gray";
                  return (
                    <Table.Tr key={appt.id}>
                      <Table.Td fw={500}>{appt.name}</Table.Td>
                      <Table.Td tt="capitalize">{appt.service}</Table.Td>
                      <Table.Td>
                        <Text size="sm" style={{ whiteSpace: "nowrap" }}>
                          {format(new Date(appt.date), "dd MMM yyyy, hh:mm a")}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge variant="light" color={badgeColor} size="sm">
                          {getStatusLabel(appt)}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  );
                })
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Stack>
    </Paper>
  );
}
