import { Badge, Group } from "@mantine/core";

/**
 * Centered date divider: white hairline pill on the light brown canvas.
 */
export function ChatDateMarker({ label }: { label: string }) {
  return (
    <Group justify="center" py={4}>
      <Badge
        variant="outline"
        radius="xl"
        size="sm"
        styles={{
          root: {
            borderColor: "#E3CDB5",
            backgroundColor: "#FFFFFF",
            color: "#6B3F1F",
            textTransform: "none",
            fontWeight: 500,
          },
        }}
      >
        {label}
      </Badge>
    </Group>
  );
}
