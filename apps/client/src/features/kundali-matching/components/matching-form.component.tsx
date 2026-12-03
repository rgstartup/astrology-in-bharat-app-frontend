"use client";

import { useState } from "react";
import {
  ActionIcon,
  Alert,
  Box,
  Button,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { cx } from "@repo/design/cn";
import {
  AlertCircle,
  ArrowUpDown,
  Lock,
  Sparkles,
  User,
} from "@repo/design/lucide";
import { useForm } from "@repo/design/mantine";
import { useTranslations } from "next-intl";
import LocationAutocomplete from "@/components/calculators-charts/LocationAutocomplete";
import type { ConsultPersonDetails } from "@/lib/types";
import styles from "./kundali-matching.module.css";

export interface MatchingFormValues {
  boy: ConsultPersonDetails;
  girl: ConsultPersonDetails;
}

interface MatchingFormProps {
  loading: boolean;
  submitError: string | null;
  onSubmit: (values: MatchingFormValues) => Promise<void> | void;
}

const EMPTY_PERSON: ConsultPersonDetails = {
  name: "",
  date: "",
  time: "",
  lat: "",
  lon: "",
  locationName: "",
};

const INPUT_STYLES = {
  input: { minHeight: 44 },
};

/**
 * Mantine uncontrolled form for Boy & Girl birth details.
 * Uses `@repo/design/mantine` `useForm` with `mode: "uncontrolled"`.
 */
export function MatchingForm({
  loading,
  submitError,
  onSubmit,
}: MatchingFormProps) {
  const t = useTranslations("Matching");
  const [swapVersion, setSwapVersion] = useState(0);

  const form = useForm<MatchingFormValues>({
    mode: "uncontrolled",
    initialValues: {
      boy: { ...EMPTY_PERSON },
      girl: { ...EMPTY_PERSON },
    },
    validate: {
      boy: {
        date: (value) => (value ? null : t("form.errorFillAll")),
        time: (value) => (value ? null : t("form.errorFillAll")),
        lat: (value) => (value ? null : t("form.errorFillAll")),
      },
      girl: {
        date: (value) => (value ? null : t("form.errorFillAll")),
        time: (value) => (value ? null : t("form.errorFillAll")),
        lat: (value) => (value ? null : t("form.errorFillAll")),
      },
    },
  });

  const handleSwap = () => {
    const current = form.getValues();
    form.setValues({
      boy: { ...current.girl },
      girl: { ...current.boy },
    });
    setSwapVersion((prev) => prev + 1);
  };

  const currentValues = form.getValues();
  const boyLocationError = form.errors["boy.lat"];
  const girlLocationError = form.errors["girl.lat"];

  return (
    <Paper
      withBorder
      radius={20}
      p={{ base: "md", sm: "xl" }}
      className={styles.formCard}
    >
      <form onSubmit={form.onSubmit(onSubmit)} noValidate>
        <Box className={styles.partnerGrid}>
          {/* Person 1 (You) */}
          <Box className={styles.partnerPanel}>
            <Group gap="xs" mb="md">
              <User size={16} color="var(--app-primary)" aria-hidden="true" />
              <Title order={3} fz="md" fw={600} c="aibInk.7">
                {t("form.boyTitle")}
              </Title>
            </Group>

            <Stack gap="md">
              <TextInput
                label={t("form.labels.name")}
                placeholder={t("form.placeholders.boyName")}
                styles={INPUT_STYLES}
                key={form.key("boy.name")}
                {...form.getInputProps("boy.name")}
              />

              <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="sm">
                <TextInput
                  type="date"
                  withAsterisk
                  label={t("form.labels.date")}
                  styles={INPUT_STYLES}
                  key={form.key("boy.date")}
                  {...form.getInputProps("boy.date")}
                />
                <TextInput
                  type="time"
                  withAsterisk
                  label={t("form.labels.time")}
                  styles={INPUT_STYLES}
                  key={form.key("boy.time")}
                  {...form.getInputProps("boy.time")}
                />
              </SimpleGrid>

              <div>
                <Text
                  component="label"
                  fz="sm"
                  fw={500}
                  c="aibInk.7"
                  mb={4}
                  display="block"
                >
                  {t("form.labels.place")}{" "}
                  <Text component="span" c="red">
                    *
                  </Text>
                </Text>
                <LocationAutocomplete
                  key={`boy-loc-${swapVersion}`}
                  initialValue={currentValues.boy.locationName}
                  placeholder="Search city or location"
                  inputClassName={cx(
                    styles.locationInput,
                    Boolean(boyLocationError) && styles.locationInputError,
                  )}
                  onSelect={(loc) => {
                    form.setFieldValue("boy.locationName", loc.name);
                    form.setFieldValue("boy.lat", loc.lat);
                    form.setFieldValue("boy.lon", loc.lon);
                    form.clearFieldError("boy.lat");
                  }}
                />
                {boyLocationError && (
                  <Text fz="xs" c="red" mt={4}>
                    {boyLocationError}
                  </Text>
                )}
              </div>
            </Stack>
          </Box>

          {/* Swap Control */}
          <Box className={styles.swapColumn}>
            <ActionIcon
              type="button"
              variant="default"
              radius="xl"
              w={44}
              h={44}
              onClick={handleSwap}
              aria-label={t("form.swapDetails")}
              title={t("form.swap")}
            >
              <ArrowUpDown size={18} aria-hidden="true" />
            </ActionIcon>
          </Box>

          {/* Person 2 (Partner) */}
          <Box className={styles.partnerPanel}>
            <Group gap="xs" mb="md">
              <User size={16} color="var(--app-primary)" aria-hidden="true" />
              <Title order={3} fz="md" fw={600} c="aibInk.7">
                {t("form.girlTitle")}
              </Title>
            </Group>

            <Stack gap="md">
              <TextInput
                label={t("form.labels.name")}
                placeholder={t("form.placeholders.girlName")}
                styles={INPUT_STYLES}
                key={form.key("girl.name")}
                {...form.getInputProps("girl.name")}
              />

              <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="sm">
                <TextInput
                  type="date"
                  withAsterisk
                  label={t("form.labels.date")}
                  styles={INPUT_STYLES}
                  key={form.key("girl.date")}
                  {...form.getInputProps("girl.date")}
                />
                <TextInput
                  type="time"
                  withAsterisk
                  label={t("form.labels.time")}
                  styles={INPUT_STYLES}
                  key={form.key("girl.time")}
                  {...form.getInputProps("girl.time")}
                />
              </SimpleGrid>

              <div>
                <Text
                  component="label"
                  fz="sm"
                  fw={500}
                  c="aibInk.7"
                  mb={4}
                  display="block"
                >
                  {t("form.labels.place")}{" "}
                  <Text component="span" c="red">
                    *
                  </Text>
                </Text>
                <LocationAutocomplete
                  key={`girl-loc-${swapVersion}`}
                  initialValue={currentValues.girl.locationName}
                  placeholder="Search city or location"
                  inputClassName={cx(
                    styles.locationInput,
                    Boolean(girlLocationError) && styles.locationInputError,
                  )}
                  onSelect={(loc) => {
                    form.setFieldValue("girl.locationName", loc.name);
                    form.setFieldValue("girl.lat", loc.lat);
                    form.setFieldValue("girl.lon", loc.lon);
                    form.clearFieldError("girl.lat");
                  }}
                />
                {girlLocationError && (
                  <Text fz="xs" c="red" mt={4}>
                    {girlLocationError}
                  </Text>
                )}
              </div>
            </Stack>
          </Box>
        </Box>

        {submitError && (
          <Alert
            color="red"
            variant="light"
            mt="md"
            icon={<AlertCircle size={16} />}
          >
            {submitError}
          </Alert>
        )}

        <Stack align="center" gap="xs" mt="xl">
          <Button
            type="submit"
            color="aibMaroon"
            radius="xl"
            size="lg"
            mih={48}
            px="xl"
            loading={loading}
            leftSection={<Sparkles size={17} aria-hidden="true" />}
          >
            {t("form.matchKundlis")}
          </Button>
          <Group gap={6}>
            <Lock size={12} color="var(--app-success)" aria-hidden="true" />
            <Text fz="xs" c="aibInk.6">
              {t("form.securityNote")}
            </Text>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}
