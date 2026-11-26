import { Group, Paper, Stack, Text, ThemeIcon, UnstyledButton } from "@mantine/core";
import { Download, FileText } from "@repo/design/lucide";

interface ChatAttachmentViewProps {
  url: string;
  type?: "image" | "document" | string;
  onPreviewImage: (url: string) => void;
}

export function ChatAttachmentView({
  url,
  type,
  onPreviewImage,
}: ChatAttachmentViewProps) {
  const isImage =
    type?.toLowerCase() === "image" ||
    url.match(/\.(jpg|jpeg|png|gif|webp)$|images/i);

  if (isImage) {
    return (
      <UnstyledButton
        type="button"
        onClick={() => onPreviewImage(url)}
        style={{
          overflow: "hidden",
          borderRadius: 4,
          border: "1px solid #E3CDB5",
          display: "block",
        }}
      >
        <img
          src={url}
          alt="Attachment preview"
          className="max-h-60 w-auto max-w-xs object-cover"
          onError={(e) => {
            (e.target as HTMLElement).style.display = "none";
          }}
        />
      </UnstyledButton>
    );
  }

  return (
    <a href={url} target="_blank" rel="noreferrer" className="block no-underline">
      <Paper
        p="xs"
        radius="sm"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E3CDB5",
        }}
      >
        <Group gap="xs" wrap="nowrap">
          <ThemeIcon radius="sm" size="md" variant="light" color="brown">
            <FileText size={16} />
          </ThemeIcon>
          <Stack gap={0} style={{ minWidth: 0, flex: 1 }}>
            <Text size="xs" fw={600} c="#2B1608">
              Attached document
            </Text>
            <Text size="xs" fz={11} c="#6B3F1F">
              Click to view / download
            </Text>
          </Stack>
          <Download size={14} color="#8A5A33" />
        </Group>
      </Paper>
    </a>
  );
}
