import { Badge, Divider, Group, Paper, SimpleGrid, Stack, Text, ThemeIcon } from "@mantine/core";
import { Calendar, Clock, MapPin, User } from "@repo/design/lucide";
import type { IntroCardData } from "@/types/chat";

interface ChatIntroCardProps {
  content: string;
}

export function ChatIntroCard({ content }: ChatIntroCardProps) {
  let data: IntroCardData | null = null;
  try {
    const raw = content.replace("[INTRO_CARD]", "").trim();
    data = JSON.parse(raw);
  } catch {
    return (
      <Paper
        p="md"
        radius="sm"
        maw={448}
        w="100%"
        style={{ backgroundColor: "#FFFFFF", border: "1px solid #E3CDB5" }}
      >
        <Text size="xs" c="#6B3F1F">
          Invalid birth profile card data.
        </Text>
      </Paper>
    );
  }

  if (!data) return null;

  const formattedDob =
    data.dob && data.dob !== "N/A"
      ? !isNaN(new Date(data.dob).getTime())
        ? new Date(data.dob).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : data.dob
      : "N/A";

  return (
    <Paper
      p="md"
      radius="sm"
      maw={448}
      w="100%"
      style={{ backgroundColor: "#FFFFFF", border: "1px solid #E3CDB5" }}
    >
      <Stack gap="sm">
        <Group justify="space-between" align="center" wrap="nowrap">
          <Group gap="xs" wrap="nowrap">
            <ThemeIcon radius="xl" size="md" color="orange" variant="filled">
              <User size={15} />
            </ThemeIcon>
            <Stack gap={0}>
              <Text size="sm" fw={600} c="#2B1608">
                Birth details
              </Text>
              <Text size="xs" c="#7A5A40">
                Shared profile info
              </Text>
            </Stack>
          </Group>

          <Badge
            variant="light"
            color="brown"
            radius="sm"
            size="sm"
            styles={{
              root: {
                backgroundColor: "#F3E7DB",
                color: "#6B3F1F",
                border: "1px solid #E3CDB5",
                textTransform: "none",
              },
            }}
          >
            Client kundli
          </Badge>
        </Group>

        <Divider color="#E3CDB5" />

        <SimpleGrid cols={2} spacing="sm">
          <Stack gap={2}>
            <Text size="xs" c="#7A5A40">
              Name
            </Text>
            <Text size="xs" fw={600} c="#2B1608" truncate>
              {data.name || "N/A"}
            </Text>
          </Stack>

          <Stack gap={2}>
            <Text size="xs" c="#7A5A40">
              Gender
            </Text>
            <Text size="xs" fw={600} c="#2B1608" tt="capitalize">
              {data.gender || "N/A"}
            </Text>
          </Stack>

          <Stack gap={2}>
            <Group gap={4}>
              <Calendar size={11} color="#8A5A33" />
              <Text size="xs" c="#7A5A40">
                Date of birth
              </Text>
            </Group>
            <Text size="xs" fw={600} c="#2B1608">
              {formattedDob}
            </Text>
          </Stack>

          <Stack gap={2}>
            <Group gap={4}>
              <Clock size={11} color="#8A5A33" />
              <Text size="xs" c="#7A5A40">
                Time of birth
              </Text>
            </Group>
            <Text size="xs" fw={600} c="#2B1608">
              {data.tob || "N/A"}
            </Text>
          </Stack>
        </SimpleGrid>

        <Divider color="#E3CDB5" />

        <Stack gap={2}>
          <Group gap={4}>
            <MapPin size={11} color="#8A5A33" />
            <Text size="xs" c="#7A5A40">
              Place of birth
            </Text>
          </Group>
          <Text size="xs" fw={600} c="#2B1608" truncate>
            {data.pob || "N/A"}
          </Text>
        </Stack>
      </Stack>
    </Paper>
  );
}
