"use client";

import { useMemo, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Divider,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import { Check, Plus, Search } from "@repo/design/lucide";
import { cx } from "@repo/design/cn";
import { notifications } from "@repo/design/mantine";
import type {
  ProfessionItem,
  SpecializationItem,
} from "@repo/lib/contracts/expert/account-api";
import { createProfession, createSpecialization } from "../api";
import classes from "../shared/onboarding-wizard.module.css";

interface ExpertiseStepProps {
  professions: ProfessionItem[];
  selectedProfessions: string[];
  onToggleProfession: (slug: string) => void;
  onProfessionAdded: (profession: ProfessionItem) => void;
  specializations: SpecializationItem[];
  selectedSpecializations: string[];
  onToggleSpecialization: (slug: string) => void;
  onSpecializationAdded: (specialization: SpecializationItem) => void;
  disabled?: boolean;
}

export function ExpertiseStep({
  professions,
  selectedProfessions,
  onToggleProfession,
  onProfessionAdded,
  specializations,
  selectedSpecializations,
  onToggleSpecialization,
  onSpecializationAdded,
  disabled,
}: ExpertiseStepProps) {
  const [profQuery, setProfQuery] = useState("");
  const [addingProfession, setAddingProfession] = useState(false);
  const [specQuery, setSpecQuery] = useState("");
  const [addingSpecialization, setAddingSpecialization] = useState(false);

  const professionOptions = useMemo(
    () => professions.map((p) => p.title),
    [professions],
  );

  const specializationOptions = useMemo(
    () => specializations.map((s) => s.title),
    [specializations],
  );

  const trimmedProfQuery = profQuery.trim();
  const hasExactProfessionMatch = useMemo(
    () =>
      trimmedProfQuery.length > 0 &&
      professions.some(
        (p) => p.title.toLowerCase() === trimmedProfQuery.toLowerCase(),
      ),
    [professions, trimmedProfQuery],
  );

  const visibleProfessions = useMemo(() => {
    if (!trimmedProfQuery) return professions;
    const q = trimmedProfQuery.toLowerCase();
    return professions.filter(
      (p) =>
        selectedProfessions.includes(p.slug) ||
        p.title.toLowerCase().includes(q),
    );
  }, [professions, selectedProfessions, trimmedProfQuery]);

  const trimmedSpecQuery = specQuery.trim();
  const hasExactSpecializationMatch = useMemo(
    () =>
      trimmedSpecQuery.length > 0 &&
      specializations.some(
        (s) => s.title.toLowerCase() === trimmedSpecQuery.toLowerCase(),
      ),
    [specializations, trimmedSpecQuery],
  );

  const visibleSpecializations = useMemo(() => {
    const q = trimmedSpecQuery.toLowerCase();
    if (!q) return specializations;
    return specializations.filter(
      (s) =>
        selectedSpecializations.includes(s.slug) ||
        s.title.toLowerCase().includes(q),
    );
  }, [specializations, selectedSpecializations, trimmedSpecQuery]);

  const handleSelectProfession = (title: string) => {
    const match = professions.find(
      (p) => p.title.toLowerCase() === title.trim().toLowerCase(),
    );
    if (match && !selectedProfessions.includes(match.slug)) {
      onToggleProfession(match.slug);
    }
    setProfQuery("");
  };

  const handleAddProfession = async () => {
    if (trimmedProfQuery.length < 2) {
      notifications.show({ message: "Enter at least 2 characters for the profession title.", color: "red" });
      return;
    }

    setAddingProfession(true);
    const result = await createProfession(trimmedProfQuery);
    setAddingProfession(false);

    if (!result.ok || !result.data) {
      notifications.show({ message: result.error || "Could not add profession", color: "red" });
      return;
    }

    const created = result.data;
    if (!professions.some((p) => p.slug === created.slug)) {
      onProfessionAdded(created);
    }
    if (!selectedProfessions.includes(created.slug)) {
      onToggleProfession(created.slug);
    }
    setProfQuery("");
    notifications.show({ message: `Added "${created.title}"`, color: "green" });
  };

  const handleSelectSpecialization = (title: string) => {
    const match = specializations.find(
      (s) => s.title.toLowerCase() === title.trim().toLowerCase(),
    );
    if (match && !selectedSpecializations.includes(match.slug)) {
      onToggleSpecialization(match.slug);
    }
    setSpecQuery("");
  };

  const handleAddSpecialization = async () => {
    if (trimmedSpecQuery.length < 2) {
      notifications.show({ message: "Enter at least 2 characters for the specialization title.", color: "red" });
      return;
    }

    setAddingSpecialization(true);
    const result = await createSpecialization(trimmedSpecQuery);
    setAddingSpecialization(false);

    if (!result.ok || !result.data) {
      notifications.show({ message: result.error || "Could not add specialization", color: "red" });
      return;
    }

    const created = result.data;
    if (!specializations.some((s) => s.slug === created.slug)) {
      onSpecializationAdded(created);
    }
    if (!selectedSpecializations.includes(created.slug)) {
      onToggleSpecialization(created.slug);
    }
    setSpecQuery("");
    notifications.show({ message: `Added "${created.title}"`, color: "green" });
  };

  return (
    <Stack gap="xl">
      {/* Top Section: Professions */}
      <Stack gap="sm">
        <Box>
          <Text size="sm" fw={600} c="var(--app-text)">
            Professions
          </Text>
          <Text size="xs" c="dimmed" mt={2}>
            Select all that apply, or search to add one that isn&apos;t listed.
          </Text>
        </Box>

        <Autocomplete
          placeholder="Search or add a profession..."
          data={professionOptions}
          value={profQuery}
          onChange={setProfQuery}
          onOptionSubmit={handleSelectProfession}
          leftSection={<Search size={15} color="var(--app-text-muted)" />}
          radius="md"
          disabled={disabled || addingProfession}
          clearable
        />

        {trimmedProfQuery.length >= 2 && !hasExactProfessionMatch && (
          <Box>
            <Button
              type="button"
              variant="light"
              color="orange"
              size="xs"
              radius="xl"
              loading={addingProfession}
              disabled={disabled}
              leftSection={<Plus size={14} />}
              onClick={() => void handleAddProfession()}
            >
              Add &ldquo;{trimmedProfQuery}&rdquo;
            </Button>
          </Box>
        )}

        <Group gap={8} wrap="wrap">
          {visibleProfessions.map((profession) => {
            const isSelected = selectedProfessions.includes(profession.slug);
            return (
              <button
                key={profession.slug}
                type="button"
                disabled={disabled}
                aria-pressed={isSelected}
                onClick={() => onToggleProfession(profession.slug)}
                className={cx(
                  classes.chipBadge,
                  isSelected && classes.chipBadgeSelected,
                )}
              >
                {isSelected && <Check size={13} strokeWidth={2.5} />}
                <span>{profession.title}</span>
              </button>
            );
          })}
          {visibleProfessions.length === 0 && (
            <Text size="xs" c="dimmed">
              No matching professions found. Click Add above to create it.
            </Text>
          )}
        </Group>
      </Stack>

      <Divider color="var(--app-border)" />

      {/* Bottom Section: Specializations */}
      <Stack gap="sm">
        <Box>
          <Text size="sm" fw={600} c="var(--app-text)">
            Specializations
          </Text>
          <Text size="xs" c="dimmed" mt={2}>
            Pick the areas where you guide clients most, or search to add one.
          </Text>
        </Box>

        <Autocomplete
          placeholder="Search or add a specialization..."
          data={specializationOptions}
          value={specQuery}
          onChange={setSpecQuery}
          onOptionSubmit={handleSelectSpecialization}
          leftSection={<Search size={15} color="var(--app-text-muted)" />}
          radius="md"
          disabled={disabled || addingSpecialization}
          clearable
        />

        {trimmedSpecQuery.length >= 2 && !hasExactSpecializationMatch && (
          <Box>
            <Button
              type="button"
              variant="light"
              color="orange"
              size="xs"
              radius="xl"
              loading={addingSpecialization}
              disabled={disabled}
              leftSection={<Plus size={14} />}
              onClick={() => void handleAddSpecialization()}
            >
              Add &ldquo;{trimmedSpecQuery}&rdquo;
            </Button>
          </Box>
        )}

        <Group gap={8} wrap="wrap">
          {visibleSpecializations.map((specialization) => {
            const isSelected = selectedSpecializations.includes(
              specialization.slug,
            );
            return (
              <button
                key={specialization.slug}
                type="button"
                disabled={disabled}
                aria-pressed={isSelected}
                onClick={() => onToggleSpecialization(specialization.slug)}
                className={cx(
                  classes.chipBadge,
                  isSelected && classes.chipBadgeSelected,
                )}
              >
                {isSelected && <Check size={13} strokeWidth={2.5} />}
                <span>{specialization.title}</span>
              </button>
            );
          })}
          {visibleSpecializations.length === 0 && (
            <Text size="xs" c="dimmed">
              No matching specializations found. Click Add above to create it.
            </Text>
          )}
        </Group>
      </Stack>
    </Stack>
  );
}
