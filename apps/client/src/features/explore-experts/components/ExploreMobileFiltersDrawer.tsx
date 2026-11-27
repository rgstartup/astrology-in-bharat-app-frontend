"use client";

import React, { useEffect } from "react";
import { X, SlidersHorizontal, RotateCcw } from "@repo/design/lucide";
import {
  Badge,
  Box,
  Button,
  Drawer,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useExploreExpertsContext } from "../context/ExploreExpertsContext";
import { ExploreSidebarFilters } from "./sidebar-filters";

export interface ExploreMobileFiltersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  [key: string]: any;
}

export function ExploreMobileFiltersDrawer({
  isOpen,
  onClose,
}: ExploreMobileFiltersDrawerProps) {
  const { activeFiltersCount, totalCount, resetFilters } =
    useExploreExpertsContext();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Drawer
      opened={isOpen}
      onClose={onClose}
      position="right"
      size="400px"
      withCloseButton
      padding="xl"
      className="rounded-lg border-2 border-[#d3cec6] shadow-none"
    >
      <Box className="border-b border-[#ebe7e1] pb-4">
        <Group>
          <Group gap="xs">
            <Box
              className="w-8 h-8 rounded-lg bg-saffron/10 flex items-center justify-center text-saffron"
            >
              <SlidersHorizontal className="size-4" />
            </Box>
            <Stack gap={0}>
              <Title
                order={5}
                className="text-md font-black font-family-inter line-height-1.3 text-black"
              >
                Filters
              </Title>
              <Text size="xs" className="text-dimmed font-medium">
                {totalCount} {totalCount === 1 ? "astrologer" : "astrologers"} found
              </Text>
            </Stack>
          </Group>

          <Group gap="xs">
            {activeFiltersCount > 0 && (
              <Button
                size="xs"
                variant="outline"
                color="saffron"
                onClick={resetFilters}
                leftSection={<RotateCcw className="size-3" />}
              >
                Reset ({activeFiltersCount})
              </Button>
            )}
            <Button
              size="xs"
              variant="outline"
              color="gray"
              onClick={onClose}
              rightSection={<X className="size-4" />}
            >
              Close
            </Button>
          </Group>
        </Group>
      </Box>

      <Box className="flex-1 overflow-y-auto">
        <ExploreSidebarFilters
          className="border-0 shadow-none sticky-none rounded-none p-0"
        />
      </Box>

      <Box className="border-t border-[#ebe7e1] pt-4">
        <Button
          fullWidth
          size="md"
          color="saffron"
          onClick={onClose}
          className="font-bold text-sm"
        >
          Show Results ({totalCount})
        </Button>
      </Box>
    </Drawer>
  );
}

export default ExploreMobileFiltersDrawer;
