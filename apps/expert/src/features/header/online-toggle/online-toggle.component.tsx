"use client";

import { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Group,
  Popover,
  Stack,
  Switch,
  Text,
  Tooltip,
  UnstyledButton,
} from "@mantine/core";
import { Lock } from "@repo/design/lucide";
import { Link } from "@/i18n/navigation";
import { useExpertAvailability } from "./use-expert-availability";
import classes from "./online-toggle.module.css";

/**
 * Header online/offline toggle switch with optimistic updates via `useOptimistic`.
 * Locked with a clear recovery popover and tooltip until all required onboarding
 * tasks are completed; reverts automatically if the availability API call fails.
 */
export function OnlineToggle() {
  const {
    isOnline,
    loading,
    canGoOnline,
    pendingRequiredCount,
    recoveryHref,
    toggleAvailability,
  } = useExpertAvailability();
  const [popoverOpened, setPopoverOpened] = useState(false);

  if (canGoOnline) {
    return (
      <Group gap="xs" wrap="nowrap" className={classes.root}>
        <Switch
          checked={isOnline}
          onChange={toggleAvailability}
          disabled={loading}
          color="emerald"
          size="sm"
          aria-label={isOnline ? "Go Offline" : "Go Online"}
        />
        <Badge
          variant="light"
          color={isOnline ? "emerald" : "stone"}
          size="sm"
          radius="xl"
          visibleFrom="xs"
        >
          {isOnline ? "Online" : "Offline"}
        </Badge>
      </Group>
    );
  }

  const remainingLabel =
    pendingRequiredCount === 1
      ? "1 required setup step remaining."
      : `${pendingRequiredCount} required setup steps remaining.`;

  return (
    <Popover
      opened={popoverOpened}
      onChange={setPopoverOpened}
      position="bottom-end"
      withArrow
      withinPortal
      shadow="sm"
      radius="md"
    >
      <Popover.Target>
        <Tooltip
          label="Complete profile setup first"
          disabled={popoverOpened}
          withArrow
          position="bottom"
        >
          <UnstyledButton
            type="button"
            className={classes.lockedTrigger}
            onClick={() => setPopoverOpened((prev) => !prev)}
            aria-label="Complete profile setup first to go online"
          >
            <Switch
              checked={false}
              disabled
              size="sm"
              tabIndex={-1}
              aria-hidden
              style={{ pointerEvents: "none" }}
            />
            <Box className={classes.lockMeta}>
              <Lock size={12} strokeWidth={2} aria-hidden />
              <span>Offline</span>
            </Box>
          </UnstyledButton>
        </Tooltip>
      </Popover.Target>

      <Popover.Dropdown p={0} style={{ border: "none", background: "transparent" }}>
        <Box className={classes.popoverCard}>
          <Stack gap="sm">
            <Box className={classes.popoverHeader}>
              <Box className={classes.popoverIconTile} aria-hidden>
                <Lock size={15} strokeWidth={2} />
              </Box>
              <Box style={{ minWidth: 0 }}>
                <Text className={classes.popoverTitle}>
                  Complete profile setup first
                </Text>
                <Text className={classes.popoverBody}>
                  Online visibility stays locked until all required setup steps
                  are done. {remainingLabel}
                </Text>
              </Box>
            </Box>

            <Button
              component={Link}
              href={recoveryHref}
              color="orange"
              size="xs"
              radius="md"
              fullWidth
              onClick={() => setPopoverOpened(false)}
            >
              Finish setup
            </Button>
          </Stack>
        </Box>
      </Popover.Dropdown>
    </Popover>
  );
}
