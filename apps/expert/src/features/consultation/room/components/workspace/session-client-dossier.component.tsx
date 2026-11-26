"use client";

import { useFormatter, useNow } from "next-intl";
import {
  Avatar,
  Divider,
  Group,
  Paper,
  Pill,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { Calendar, Clock, MapPin } from "@repo/design/lucide";
import type {
  DossierFavTopic,
  ExpertSessionDossier,
} from "../../api/session-workspace.api";
import styles from "./session-workspace.module.css";

interface SessionClientDossierProps {
  dossier: ExpertSessionDossier | null;
  loading: boolean;
  fallbackName: string;
  fallbackAvatar: string | null;
}

function AstroPills({
  rashi,
  nakshatra,
  lagna,
}: {
  rashi: string | null | undefined;
  nakshatra: string | null | undefined;
  lagna: string | null | undefined;
}) {
  const pills = [
    rashi
      ? { key: "rashi", label: `☉ ${rashi}`, tone: "orange" as const }
      : null,
    nakshatra
      ? { key: "nakshatra", label: `☽ ${nakshatra}`, tone: "orange" as const }
      : null,
    lagna
      ? { key: "lagna", label: `↑ ${lagna}`, tone: "brown" as const }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    tone: "orange" | "brown";
  }>;

  if (pills.length === 0) return null;

  return (
    <Group gap={6} wrap="wrap">
      {pills.map((item) => (
        <Pill
          key={item.key}
          size="sm"
          styles={{
            root: {
              backgroundColor:
                item.tone === "orange"
                  ? "var(--session-orange-50)"
                  : "var(--session-brown-100)",
              border: `1px solid ${
                item.tone === "orange" ? "#FFC999" : "var(--session-brown-200)"
              }`,
              color: "var(--session-brown-900)",
              fontSize: 13,
              fontWeight: 600,
            },
          }}
        >
          {item.label}
        </Pill>
      ))}
    </Group>
  );
}

function VedicField({
  icon,
  label,
  value,
  spanAll = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null | undefined;
  spanAll?: boolean;
}) {
  return (
    <div
      className={
        spanAll
          ? `${styles.vedicFieldTile} ${styles.vedicGridSpanAll}`
          : styles.vedicFieldTile
      }
    >
      <Group gap={6} wrap="nowrap" mb={4}>
        {icon}
        <Text fz={12} fw={500} c="var(--session-brown-600)">
          {label}
        </Text>
      </Group>
      <Text fz={14} fw={600} c="var(--session-brown-900)" truncate>
        {value || "Not provided"}
      </Text>
    </div>
  );
}

function BirthDetailsSection({
  dateOfBirth,
  timeOfBirth,
  placeOfBirth,
  hasAnyBirthData,
}: {
  dateOfBirth: string | null | undefined;
  timeOfBirth: string | null | undefined;
  placeOfBirth: string | null | undefined;
  hasAnyBirthData: boolean;
}) {
  if (!hasAnyBirthData) {
    return (
      <Paper p="md" className={styles.panelCard}>
        <Stack gap={4}>
          <Text fz={16} fw={600} c="var(--session-brown-900)">
            Birth details missing
          </Text>
          <Text fz={14} c="var(--session-brown-600)">
            Client has not shared birth chart details for this session yet.
          </Text>
        </Stack>
      </Paper>
    );
  }

  return (
    <div className={styles.vedicGrid}>
      <VedicField
        icon={<Calendar size={14} color="var(--session-brown-600)" />}
        label="Date of Birth"
        value={dateOfBirth}
      />
      <VedicField
        icon={<Clock size={14} color="var(--session-brown-600)" />}
        label="Time of Birth"
        value={timeOfBirth}
      />
      <VedicField
        icon={<MapPin size={14} color="var(--session-brown-600)" />}
        label="Place of Birth"
        value={placeOfBirth}
        spanAll
      />
    </div>
  );
}

function FavTopicsSection({ topics }: { topics: DossierFavTopic[] }) {
  if (topics.length === 0) {
    return (
      <Text fz={14} c="var(--session-brown-600)">
        No favorite topics selected.
      </Text>
    );
  }

  return (
    <Group gap={6}>
      {topics.map((topic) => (
        <Pill
          key={topic.id}
          size="md"
          px="sm"
          styles={{
            root: {
              backgroundColor: "var(--session-surface)",
              border: "1px solid var(--session-brown-200)",
              color: "var(--session-brown-900)",
              fontSize: 13,
              fontWeight: 500,
            },
          }}
        >
          {topic.title}
        </Pill>
      ))}
    </Group>
  );
}

/**
 * Left column of `/session/[id]` workspace:
 * Plain date caption row, client profile card, collapsed/grid Vedic details, and favorite topics.
 */
export function SessionClientDossier({
  dossier,
  loading,
  fallbackName,
  fallbackAvatar,
}: SessionClientDossierProps) {
  const format = useFormatter();
  const now = useNow({ updateInterval: 1000 * 30 });

  const formattedDate = format.dateTime(now, { dateStyle: "medium" });
  const formattedTime = format.dateTime(now, { timeStyle: "short" });

  if (loading && !dossier) {
    return (
      <Stack p="md" gap="md">
        <Skeleton height={24} radius="sm" />
        <Skeleton height={96} radius="lg" />
        <Skeleton height={150} radius="lg" />
      </Stack>
    );
  }

  const client = dossier?.client;
  const displayName = client?.name || fallbackName || "Client";
  const avatarSrc = client?.avatar || fallbackAvatar || undefined;
  const genderLabel = client?.gender ? `${client.gender} · Devotee` : "Devotee";

  const hasAnyBirthData = Boolean(
    client?.rashi ||
    client?.nakshatra ||
    client?.lagna ||
    client?.dateOfBirth ||
    client?.timeOfBirth ||
    client?.placeOfBirth,
  );

  return (
    <Stack p="md" gap="md">
      <Group justify="space-between" align="center" wrap="nowrap" px={4}>
        <Text fz={12} fw={600} c="var(--session-brown-600)">
          {formattedDate}
        </Text>
        <Text fz={12} fw={600} c="var(--session-brown-600)">
          {formattedTime}
        </Text>
      </Group>

      <Paper p="md" className={styles.panelCard}>
        <Stack gap="xs">
          <Group gap="sm" wrap="nowrap">
            <Avatar
              src={avatarSrc}
              alt={displayName}
              radius="100%"
              size="md"
              styles={{
                root: { border: "1px solid var(--session-brown-200)" },
                placeholder: {
                  backgroundColor: "var(--session-orange-100)",
                  color: "var(--session-orange-900)",
                  fontSize: 14,
                  fontWeight: 600,
                },
              }}
            >
              {displayName.slice(0, 2).toUpperCase()}
            </Avatar>
            <div style={{ minWidth: 0 }}>
              <Text
                fz={16}
                fw={600}
                className={styles.editorialHeading}
                truncate
              >
                {displayName}
              </Text>
              <Text fz={14} c="var(--session-brown-600)" tt="capitalize">
                {genderLabel}
              </Text>
            </div>
          </Group>

          <AstroPills
            rashi={client?.rashi}
            nakshatra={client?.nakshatra}
            lagna={client?.lagna}
          />
        </Stack>
      </Paper>

      <Divider
        label={
          <Text fz={12} fw={600} c="var(--session-brown-600)">
            Birth Details
          </Text>
        }
        labelPosition="left"
        color="var(--session-brown-200)"
      />

      <BirthDetailsSection
        dateOfBirth={client?.dateOfBirth}
        timeOfBirth={client?.timeOfBirth}
        placeOfBirth={client?.placeOfBirth}
        hasAnyBirthData={hasAnyBirthData}
      />

      <Divider
        label={
          <Text fz={12} fw={600} c="var(--session-brown-600)">
            Favorite Topics
          </Text>
        }
        labelPosition="left"
        color="var(--session-brown-200)"
      />

      <FavTopicsSection topics={client?.favTopics ?? []} />
    </Stack>
  );
}
