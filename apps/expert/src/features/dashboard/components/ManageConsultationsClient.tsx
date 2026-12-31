"use client";

import React, { useEffect, useState } from "react";
import {
  ActionIcon,
  Badge,
  Button,
  Center,
  Group,
  Loader,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  Edit3,
  MessageSquare,
  Phone,
  Plus,
  Sparkles,
  Trash2,
  Video,
} from "@repo/design/lucide";
import { notifications } from "@repo/design/mantine";
import { toPricingProfile } from "@/lib/profile";
import { useManageServicesStore } from "@/features/dashboard/store/manage-services.store";
import {
  ServiceModal,
  type ServiceModalService,
} from "@/components/shared/ServiceModal";
import ManageServicesEmpty from "@/app/[locale]/dashboard/(root)/@manage-services/ManageServicesEmpty";

const STANDARD_SERVICES = (profile: any | null) => [
  {
    key: "chat_price",
    name: "Chat Consultation",
    price: profile?.chat_price ?? 0,
    unit: "/ min",
    description: "Quick answers through text chat.",
    icon: MessageSquare,
    color: "orange",
    isCustom: false,
  },
  {
    key: "call_price",
    name: "Voice Call",
    price: profile?.call_price ?? 0,
    unit: "/ min",
    description: "Direct voice consultation.",
    icon: Phone,
    color: "emerald",
    isCustom: false,
  },
  {
    key: "video_call_price",
    name: "Video Call",
    price: profile?.video_call_price ?? 0,
    unit: "/ min",
    description: "Face-to-face video guidance.",
    icon: Video,
    color: "gold",
    isCustom: false,
  },
];

interface ManageConsultationsClientProps {
  initialProfile: any | null;
}

/**
 * Mantine-based consultation services & pricing management card.
 */
export function ManageConsultationsClient({
  initialProfile,
}: ManageConsultationsClientProps) {
  const { profile, loading, fetch, updateService } = useManageServicesStore();
  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<
    ServiceModalService | undefined
  >();

  useEffect(() => {
    if (initialProfile) {
      useManageServicesStore.setState({ profile: initialProfile });
    } else {
      fetch();
    }
  }, [initialProfile, fetch]);

  const openAdd = () => {
    setEditTarget(undefined);
    setModalMode("add");
  };

  const openEdit = (svc: ServiceModalService) => {
    setEditTarget(svc);
    setModalMode("edit");
  };

  const handleSaved = async (updated: any) => {
    const result = await updateService(updated);
    if (result) {
      setModalMode(null);
      notifications.show({ message: "Service updated.", color: "green" });
    } else {
      notifications.show({ message: "Failed to update service.", color: "red" });
    }
  };

  const handleDeleteCustom = async (id: string) => {
    if (!profile) return;
    if (!window.confirm("Remove this service?")) return;
    try {
      const updated = (profile.custom_services || []).filter(
        (s: any) => s.id !== id,
      );
      await updateService({ custom_services: updated });
      useManageServicesStore.setState({
        profile: { ...profile, custom_services: updated },
      });
      notifications.show({ message: "Service removed.", color: "green" });
    } catch {
      notifications.show({ message: "Failed to remove service.", color: "red" });
    }
  };

  const standardServices = STANDARD_SERVICES(profile);
  const customServices = (profile?.custom_services || []).map((s: any) => ({
    key: `custom-${s.id}`,
    name: s.name,
    price: s.price,
    unit: s.unit,
    description: s.description || "",
    icon: Sparkles,
    color: "gold",
    isCustom: true,
    id: s.id,
  }));

  const allServices = [...standardServices, ...customServices];

  return (
    <Paper withBorder p="lg" radius="md" bg="white" h="100%">
      <Stack gap="md">
        <Group justify="space-between" wrap="wrap" gap="sm">
          <Stack gap={2}>
            <Title order={3} size="h5">
              Manage Services
            </Title>
            <Text size="xs" c="dimmed">
              Chat &middot; Call &middot; Video &middot; Custom
            </Text>
          </Stack>

          <Button size="sm" onClick={openAdd} leftSection={<Plus size={16} />}>
            Add Service
          </Button>
        </Group>

        {loading && !profile ? (
          <Center py="xl">
            <Loader size="sm" />
          </Center>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            {allServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <Paper key={svc.key} withBorder p="md" radius="md" bg="white">
                  <Stack gap="sm" h="100%" justify="space-between">
                    <Group align="flex-start" gap="sm" wrap="nowrap">
                      <ThemeIcon
                        variant="light"
                        color={svc.color}
                        size={36}
                        radius="md"
                      >
                        <Icon size={16} />
                      </ThemeIcon>
                      <Stack gap={2} style={{ minWidth: 0 }}>
                        <Text fw={600} size="sm" truncate="end">
                          {svc.name}
                        </Text>
                        {svc.description && (
                          <Text size="xs" c="dimmed" lineClamp={1}>
                            {svc.description}
                          </Text>
                        )}
                      </Stack>
                    </Group>

                    <Group gap={4} align="baseline">
                      <Text fz="xl" fw={700}>
                        ₹{svc.price}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {svc.unit}
                      </Text>
                    </Group>

                    <Group justify="space-between" align="center">
                      <Badge
                        variant="light"
                        color={svc.price > 0 ? "green" : "gray"}
                        size="xs"
                      >
                        {svc.price > 0 ? "Active" : "Not Set"}
                      </Badge>

                      <Group gap={4}>
                        <Button
                          variant="subtle"
                          size="xs"
                          color="orange"
                          leftSection={<Edit3 size={13} />}
                          onClick={() =>
                            openEdit({
                              key: svc.key,
                              name: svc.name,
                              price: svc.price,
                              unit: svc.unit,
                              description: svc.description,
                              isCustom: svc.isCustom,
                              id: (svc as any).id,
                            })
                          }
                        >
                          Edit
                        </Button>
                        {svc.isCustom && (
                          <ActionIcon
                            variant="subtle"
                            color="red"
                            size="sm"
                            aria-label="Delete service"
                            onClick={() => handleDeleteCustom((svc as any).id)}
                          >
                            <Trash2 size={14} />
                          </ActionIcon>
                        )}
                      </Group>
                    </Group>
                  </Stack>
                </Paper>
              );
            })}

            {customServices.length === 0 && (
              <ManageServicesEmpty onAdd={openAdd} />
            )}
          </SimpleGrid>
        )}
      </Stack>

      {modalMode && (
        <ServiceModal
          mode={modalMode}
          service={editTarget}
          profile={toPricingProfile(profile)}
          onClose={() => setModalMode(null)}
          onSaved={handleSaved}
        />
      )}
    </Paper>
  );
}
