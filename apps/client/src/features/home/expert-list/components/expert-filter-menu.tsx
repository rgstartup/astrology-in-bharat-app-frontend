"use client";

import { Box, Button, Group, Indicator, Menu, Text } from "@mantine/core";
import {
  ArrowDownUp,
  Check,
  Globe,
  RotateCcw,
  SlidersHorizontal,
  Star,
  Zap,
} from "@repo/design/lucide";
import { useExpertListStore } from "@/store/expertListStore";

const LANGUAGES = [
  "Hindi",
  "English",
  "Sanskrit",
  "Gujarati",
  "Marathi",
  "Bengali",
  "Punjabi",
  "Tamil",
  "Telugu",
];

const SORT_OPTIONS = [
  { value: "newest", label: "Recommended" },
  { value: "rating", label: "Highest Rated" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "experience", label: "Most Experienced" },
];

const RATING_OPTIONS = [
  { value: 0, label: "All Ratings" },
  { value: 4.5, label: "4.5+ ★" },
  { value: 4.0, label: "4.0+ ★" },
  { value: 3.5, label: "3.5+ ★" },
];

function renderActiveCheck(active: boolean) {
  if (!active) {
    return null;
  }
  return <Check className="w-3.5 h-3.5" color="var(--mantine-color-aibMaroon-7)" />;
}

/**
 * Mantine Menu replacing legacy shadcn DropdownMenu for home Featured Experts filtering.
 */
export function ExpertFilterMenu({ activeCount }: { activeCount: number }) {
  const { filterState, setFilterState, resetState } = useExpertListStore();

  const toggleOnline = () => {
    setFilterState({ ...filterState, onlyOnline: !filterState.onlyOnline });
  };

  return (
    <Menu shadow="lg" width={260} position="bottom-end" closeOnItemClick={false}>
      <Menu.Target>
        <Indicator
          inline
          label={activeCount}
          showZero={false}
          maxValue={9}
          color="aibOrange"
          size={18}
          offset={4}
        >
          <Button
            variant="white"
            color="aibInk"
            radius="xl"
            size="sm"
            leftSection={<SlidersHorizontal className="w-4 h-4" />}
          >
            Filters
          </Button>
        </Indicator>
      </Menu.Target>

      <Menu.Dropdown p={0} style={{ overflow: "hidden" }}>
        <Box mah={360} p={4} style={{ overflowY: "auto" }}>
          <Menu.Label>Availability</Menu.Label>
          <Menu.Item
            leftSection={<Zap className="w-4 h-4" color="var(--app-primary)" />}
            rightSection={renderActiveCheck(filterState.onlyOnline)}
            onClick={toggleOnline}
          >
            Online Now
          </Menu.Item>

          <Menu.Divider />
          <Menu.Label>
            <Group gap={6}>
              <ArrowDownUp className="w-3.5 h-3.5" />
              <Text fz="xs" fw={600}>
                Sort By
              </Text>
            </Group>
          </Menu.Label>
          {SORT_OPTIONS.map((option) => (
            <Menu.Item
              key={option.value}
              rightSection={renderActiveCheck(
                (filterState.sortBy || "newest") === option.value,
              )}
              onClick={() =>
                setFilterState({ ...filterState, sortBy: option.value })
              }
            >
              {option.label}
            </Menu.Item>
          ))}

          <Menu.Divider />
          <Menu.Label>
            <Group gap={6}>
              <Star className="w-3.5 h-3.5" />
              <Text fz="xs" fw={600}>
                Minimum Rating
              </Text>
            </Group>
          </Menu.Label>
          {RATING_OPTIONS.map((option) => (
            <Menu.Item
              key={option.value}
              rightSection={renderActiveCheck(
                filterState.minRating === option.value,
              )}
              onClick={() =>
                setFilterState({ ...filterState, minRating: option.value })
              }
            >
              {option.label}
            </Menu.Item>
          ))}

          <Menu.Divider />
          <Menu.Label>
            <Group gap={6}>
              <Globe className="w-3.5 h-3.5" />
              <Text fz="xs" fw={600}>
                Language
              </Text>
            </Group>
          </Menu.Label>
          <Menu.Item
            rightSection={renderActiveCheck(filterState.language === "")}
            onClick={() => setFilterState({ ...filterState, language: "" })}
          >
            All Languages
          </Menu.Item>
          {LANGUAGES.map((lang) => (
            <Menu.Item
              key={lang}
              rightSection={renderActiveCheck(filterState.language === lang)}
              onClick={() => setFilterState({ ...filterState, language: lang })}
            >
              {lang}
            </Menu.Item>
          ))}
        </Box>

        <Box
          p={4}
          style={{
            borderTop: "1px solid var(--app-border)",
            backgroundColor: "var(--app-surface)",
          }}
        >
          <Menu.Item
            color="red"
            leftSection={<RotateCcw className="w-4 h-4" />}
            onClick={() => resetState()}
          >
            Reset Filters
          </Menu.Item>
        </Box>
      </Menu.Dropdown>
    </Menu>
  );
}
