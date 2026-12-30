"use client";

import React, { useEffect } from "react";
import {
  Avatar,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { Clock, User } from "@repo/design/lucide";
import { format, formatDistanceToNow } from "date-fns";
import { useRecentActivityStore } from "@/features/dashboard/store/recent-activity.store";
import { ActivitySkeleton } from "@/components/dashboard/DashboardSkeletons";
import RecentActivityEmpty from "@/app/[locale]/dashboard/(root)/@recent-activity/RecentActivityEmpty";

interface Activity {
  name: string;
  time: string;
  relativeTime: string;
  avatar?: string;
}

interface ActivityFeedClientProps {
  initialData: any[];
}

/**
 * Mantine-based recent consultation activity feed card.
 */
export function ActivityFeedClient({ initialData }: ActivityFeedClientProps) {
  const { data, loading, fetch } = useRecentActivityStore();

  useEffect(() => {
    if (initialData && initialData.length > 0) {
      useRecentActivityStore.setState({ data: initialData });
    } else {
      fetch();
    }
  }, [initialData, fetch]);

  if (loading && !data.length) return <ActivitySkeleton />;

  const activities: Activity[] = (data || []).slice(0, 5).map((session) => {
    const date = new Date(
      session.created_at || session.createdAt || Date.now(),
    );
    return {
      name:
        session.user?.name ||
        session.client?.user?.name ||
        session.client?.name ||
        "Client",
      time: format(date, "h:mm a"),
      relativeTime: formatDistanceToNow(date, { addSuffix: true }),
      avatar:
        session.client?.profile_picture ||
        session.client?.avatar ||
        session.user?.profile_picture ||
        session.user?.avatar ||
        undefined,
    };
  });

  return (
    <Paper withBorder p="lg" radius="md" bg="white" h="100%">
      <Stack gap="md">
        <Group gap="xs">
          <ThemeIcon variant="light" color="orange" size="md" radius="md">
            <Clock size={16} />
          </ThemeIcon>
          <Title order={3} size="h5">
            Recent Activity
          </Title>
        </Group>

        {activities.length === 0 ? (
          <RecentActivityEmpty />
        ) : (
          <Stack gap="xs">
            {activities.map((activity, index) => (
              <Group key={index} gap="sm" wrap="nowrap" py={4}>
                <Avatar
                  src={activity.avatar}
                  alt={activity.name}
                  radius="xl"
                  color="orange"
                >
                  <User size={16} />
                </Avatar>
                <Stack gap={2} style={{ minWidth: 0 }}>
                  <Text size="sm" lineClamp={1}>
                    <Text span fw={700} c="orange.7">
                      {activity.time}
                    </Text>{" "}
                    consult to{" "}
                    <Text span fw={600}>
                      {activity.name}
                    </Text>
                  </Text>
                  <Text size="xs" c="dimmed">
                    {activity.relativeTime}
                  </Text>
                </Stack>
              </Group>
            ))}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
