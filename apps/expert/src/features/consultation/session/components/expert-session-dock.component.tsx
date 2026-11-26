"use client";

import React, { useState } from "react";
import { ActionIcon, Avatar, Badge, Group, Paper, Text, ThemeIcon } from "@mantine/core";
import {
  ChevronDown,
  ChevronUp,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
} from "@repo/design/lucide";
import type {
  ClientIntakeProfile,
  ExpertConsultationMetrics,
  ExpertSessionKind,
  ExpertSessionPhase,
} from "../types";
import { formatDuration, getExpertPhaseLabel } from "../types";

export interface ExpertSessionDockProps {
  client: ClientIntakeProfile;
  kind: ExpertSessionKind;
  phase: ExpertSessionPhase;
  metrics: ExpertConsultationMetrics;
  expanded?: boolean;
  onToggleExpand?: () => void;
  muted?: boolean;
  onToggleMute?: () => void;
  cameraOff?: boolean;
  onToggleCamera?: () => void;
  speakerMuted?: boolean;
  onToggleSpeaker?: () => void;
  onEndCall: () => void;
  className?: string;
}

function DockStatusDot({ phase }: { phase: ExpertSessionPhase }) {
  if (phase === "live") {
    return (
      <span aria-label="Consultation live" className="size-2 shrink-0 rounded-full bg-emerald-600" />
    );
  }
  if (phase === "reconnecting") {
    return (
      <span
        aria-label="Reconnecting"
        className="size-2 shrink-0 animate-pulse rounded-full bg-[#C2410C]"
      />
    );
  }
  return (
    <span
      aria-label="Connecting"
      className="size-2 shrink-0 animate-pulse rounded-full bg-[#8A5A33]"
    />
  );
}

function DockModeIcon({ kind }: { kind: ExpertSessionKind }) {
  if (kind === "video") return <Video size={15} />;
  return <Phone size={15} />;
}

function MicButtonIcon({ isMuted }: { isMuted: boolean }) {
  if (isMuted) return <MicOff size={15} />;
  return <Mic size={15} />;
}

function CamButtonIcon({ isCamOff }: { isCamOff: boolean }) {
  if (isCamOff) return <VideoOff size={15} />;
  return <Video size={15} />;
}

function SpeakerButtonIcon({ isSpeakerOff }: { isSpeakerOff: boolean }) {
  if (isSpeakerOff) return <VolumeX size={15} />;
  return <Volume2 size={15} />;
}

function ExpandButtonIcon({ expanded }: { expanded: boolean }) {
  if (expanded) return <ChevronUp size={16} />;
  return <ChevronDown size={16} />;
}

/**
 * Expert Session Dock (Voice & Video).
 * Migrated to Mantine 9 with orange primary mode badge, brown surfaces,
 * rectangular earnings badge, and pill ActionIcon controls.
 */
export function ExpertSessionDock({
  client,
  kind,
  phase,
  metrics,
  expanded = false,
  onToggleExpand,
  muted = false,
  onToggleMute,
  cameraOff = false,
  onToggleCamera,
  speakerMuted = false,
  onToggleSpeaker,
  onEndCall,
  className,
}: ExpertSessionDockProps) {
  const [localMuted, setLocalMuted] = useState(muted);
  const [localCameraOff, setLocalCameraOff] = useState(cameraOff);
  const [localSpeakerMuted, setLocalSpeakerMuted] = useState(speakerMuted);

  const isMuted = onToggleMute ? muted : localMuted;
  const isCamOff = onToggleCamera ? cameraOff : localCameraOff;
  const isSpeakerOff = onToggleSpeaker ? speakerMuted : localSpeakerMuted;

  function toggleMic() {
    if (onToggleMute) onToggleMute();
    else setLocalMuted((prev) => !prev);
  }

  function toggleCamera() {
    if (onToggleCamera) onToggleCamera();
    else setLocalCameraOff((prev) => !prev);
  }

  function toggleSpeaker() {
    if (onToggleSpeaker) onToggleSpeaker();
    else setLocalSpeakerMuted((prev) => !prev);
  }

  const elapsedText = formatDuration(metrics.elapsedSeconds);
  const accruedEarnings =
    metrics.totalEarned ?? Math.round((metrics.elapsedSeconds / 60) * metrics.ratePerMinute);

  const initials = client.name ? client.name.slice(0, 2).toUpperCase() : "DV";

  return (
    <Paper
      radius={0}
      px={{ base: "sm", sm: "md" }}
      py="xs"
      className={className}
      style={{
        backgroundColor: "#FFFEFB",
        borderBottom: "1px solid #C5C0B1",
        flexShrink: 0,
      }}
    >
      <Group justify="space-between" align="center" gap="xs" wrap="nowrap">
        <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
          <ThemeIcon radius="xl" size="md" color="orange" variant="filled">
            <DockModeIcon kind={kind} />
          </ThemeIcon>

          <Avatar
            src={client.avatar || undefined}
            alt={client.name}
            radius="100%"
            size="sm"
            color="brown"
            styles={{
              root: { border: "1px solid #C5C0B1" },
              placeholder: {
                backgroundColor: "#FFE4D6",
                color: "#7A2500",
                fontSize: 12,
                fontWeight: 600,
              },
            }}
          >
            {initials}
          </Avatar>

          <Text size="xs" fw={600} c="#201515" truncate maw={{ base: 100, sm: 140 }}>
            {client.name}
          </Text>

          <Group gap={6} visibleFrom="sm" wrap="nowrap">
            <DockStatusDot phase={phase} />
            <Text size="xs" fw={500} c="#605D52">
              {getExpertPhaseLabel(phase, kind)}
            </Text>
          </Group>

          <Text size="xs" fw={700} ff="monospace" c="#201515">
            {elapsedText}
          </Text>

          <Badge
            visibleFrom="md"
            variant="light"
            color="emerald"
            radius="sm"
            size="sm"
            styles={{
              root: {
                backgroundColor: "#E6F4EA",
                color: "#17612E",
                textTransform: "none",
              },
            }}
          >
            ₹{accruedEarnings} earned
          </Badge>
        </Group>

        <Group gap={6} wrap="nowrap" style={{ flexShrink: 0 }}>
          <ActionIcon
            radius="xl"
            size="md"
            variant={isMuted ? "filled" : "default"}
            color={isMuted ? "brown" : undefined}
            aria-label={isMuted ? "Unmute mic" : "Mute mic"}
            onClick={toggleMic}
            styles={
              isMuted
                ? undefined
                : { root: { borderColor: "#E3CDB5", color: "#2B1608", backgroundColor: "#FFFFFF" } }
            }
          >
            <MicButtonIcon isMuted={isMuted} />
          </ActionIcon>

          {kind === "video" && (
            <ActionIcon
              radius="xl"
              size="md"
              variant={isCamOff ? "filled" : "default"}
              color={isCamOff ? "brown" : undefined}
              aria-label={isCamOff ? "Turn camera on" : "Turn camera off"}
              onClick={toggleCamera}
              styles={
                isCamOff
                  ? undefined
                  : { root: { borderColor: "#E3CDB5", color: "#2B1608", backgroundColor: "#FFFFFF" } }
              }
            >
              <CamButtonIcon isCamOff={isCamOff} />
            </ActionIcon>
          )}

          <ActionIcon
            radius="xl"
            size="md"
            variant={isSpeakerOff ? "filled" : "default"}
            color={isSpeakerOff ? "brown" : undefined}
            aria-label={isSpeakerOff ? "Turn devotee audio on" : "Mute devotee audio"}
            onClick={toggleSpeaker}
            styles={
              isSpeakerOff
                ? undefined
                : { root: { borderColor: "#E3CDB5", color: "#2B1608", backgroundColor: "#FFFFFF" } }
            }
          >
            <SpeakerButtonIcon isSpeakerOff={isSpeakerOff} />
          </ActionIcon>

          {onToggleExpand && (
            <ActionIcon
              radius="xl"
              size="md"
              variant="subtle"
              color="brown"
              aria-label={expanded ? "Collapse stage" : "Expand stage"}
              onClick={onToggleExpand}
            >
              <ExpandButtonIcon expanded={expanded} />
            </ActionIcon>
          )}

          <ActionIcon
            radius="xl"
            size="md"
            variant="filled"
            color="red"
            aria-label="End consultation"
            onClick={onEndCall}
          >
            <PhoneOff size={15} />
          </ActionIcon>
        </Group>
      </Group>
    </Paper>
  );
}

export default ExpertSessionDock;
