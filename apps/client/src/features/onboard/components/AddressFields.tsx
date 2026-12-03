"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Accordion, Group, SimpleGrid, Text, TextInput } from "@mantine/core";
import { MapPin } from "@repo/design/lucide";
import { useTranslations } from "next-intl";
import type { OnboardingFormData } from "@/lib/types";

/**
 * Collapsible optional shipping address fields using Mantine Accordion and TextInput.
 */
export const AddressFields: React.FC = () => {
  const t = useTranslations("Auth.onboard.fields");
  const { control } = useFormContext<OnboardingFormData>();

  return (
    <Accordion variant="separated" radius="md">
      <Accordion.Item value="address">
        <Accordion.Control
          icon={<MapPin size={16} aria-hidden />}
        >
          <Group gap="xs">
            <Text fw={600} size="sm">
              {t("addressSection")}
            </Text>
          </Group>
        </Accordion.Control>
        <Accordion.Panel>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <Controller
              control={control}
              name="address.line1"
              render={({ field, fieldState }) => (
                <TextInput
                  label={t("addressLine")}
                  placeholder={t("addressLinePlaceholder")}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  style={{ gridColumn: "1 / -1" }}
                />
              )}
            />
            <Controller
              control={control}
              name="address.city"
              render={({ field, fieldState }) => (
                <TextInput
                  label={t("city")}
                  placeholder={t("cityPlaceholder")}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="address.state"
              render={({ field, fieldState }) => (
                <TextInput
                  label={t("state")}
                  placeholder={t("statePlaceholder")}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="address.pincode"
              render={({ field, fieldState }) => (
                <TextInput
                  label={t("pincode")}
                  placeholder={t("pincodePlaceholder")}
                  maxLength={6}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
          </SimpleGrid>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
};
