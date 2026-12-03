"use client";

import { Table, Text } from "@mantine/core";

export default function UpcomingAppointmentsEmpty() {
  return (
    <Table.Tr>
      <Table.Td colSpan={4} py="xl">
        <Text size="sm" c="dimmed" ta="center">
          No appointments found.
        </Text>
      </Table.Td>
    </Table.Tr>
  );
}
