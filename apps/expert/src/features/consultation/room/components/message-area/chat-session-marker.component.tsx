import { Badge, Divider, Group } from "@mantine/core";
import { MessageCircle, Phone, RefreshCw, Video } from "@repo/design/lucide";

function badgeIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("video")) return Video;
  if (lower.includes("audio")) return Phone;
  if (lower.includes("chat")) return MessageCircle;
  return RefreshCw;
}

/**
 * Session boundary rule rendered as a Mantine Divider with centered pill Badge.
 */
export function ChatSessionBadge({ label }: { label: string }) {
  const Icon = badgeIcon(label);
  return (
    <Divider
      my="xs"
      color="#E3CDB5"
      label={
        <Badge
          variant="outline"
          radius="xl"
          size="xs"
          leftSection={<Icon size={11} />}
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
      }
      labelPosition="center"
    />
  );
}
