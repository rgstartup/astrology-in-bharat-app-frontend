"use client";

import {
  Box,
  Button,
  Drawer,
  Group,
  Indicator,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { RotateCcw, SlidersHorizontal, X } from "@repo/design/lucide";
import { useExploreExpertsContext } from "../../context/ExploreExpertsContext";
import { ExploreSidebarFilters } from "../sidebar-filters";
import classes from "../sidebar-filters/SidebarFilters.module.css";

export interface ExploreMobileFiltersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Mobile filter drawer for `/consultants` using `maroonTheme` tokens
 * and a sticky bottom action bar.
 */
export function ExploreMobileFiltersDrawer({
  isOpen,
  onClose,
}: ExploreMobileFiltersDrawerProps) {
  const { activeFiltersCount, totalCount, resetFilters } =
    useExploreExpertsContext();

  const countLabel = totalCount === 1 ? "astrologer" : "astrologers";

  return (
    <Drawer
      opened={isOpen}
      onClose={onClose}
      position="right"
      size="400px"
      radius={0}
      withCloseButton={false}
      padding="lg"
      styles={{
        content: {
          display: "flex",
          flexDirection: "column",
        },
        body: {
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        },
      }}
    >
      <Box className={classes.drawerHeader}>
        <Group justify="space-between" align="center" wrap="nowrap">
          <Group gap="xs" wrap="nowrap">
            <Indicator
              inline
              label={activeFiltersCount}
              showZero={false}
              maxValue={9}
              color="aibMaroon"
              size={18}
              offset={2}
            >
              <Box className={classes.filterIconBadge}>
                <SlidersHorizontal className="w-4 h-4" />
              </Box>
            </Indicator>
            <Stack gap={0}>
              <Title order={5} fz="md" fw={700} c="aibInk.7">
                Filters
              </Title>
              <Text fz="xs" c="aibInk.4" fw={500}>
                {totalCount} {countLabel} found
              </Text>
            </Stack>
          </Group>

          <Group gap="xs">
            <Button
              size="xs"
              variant="light"
              color="aibMaroon"
              radius="xl"
              disabled={activeFiltersCount === 0}
              onClick={resetFilters}
              leftSection={<RotateCcw className="w-3 h-3" />}
            >
              Reset
            </Button>
            <Button
              size="xs"
              variant="default"
              radius="xl"
              onClick={onClose}
              aria-label="Close filters"
            >
              <X className="w-4 h-4" />
            </Button>
          </Group>
        </Group>
      </Box>

      <Box flex={1} py="md" style={{ overflowY: "auto" }}>
        <ExploreSidebarFilters />
      </Box>

      <Box className={classes.drawerFooter}>
        <Button
          fullWidth
          size="md"
          color="aibMaroon"
          radius="xl"
          onClick={onClose}
        >
          Show Results ({totalCount})
        </Button>
      </Box>
    </Drawer>
  );
}

export default ExploreMobileFiltersDrawer;
