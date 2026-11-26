import { CloseButton, Group, Paper, Progress, Stack, Text, ThemeIcon } from "@mantine/core";
import { FileText } from "@repo/design/lucide";
import type { PendingAttachment } from "../../types";

interface ChatAttachmentPreviewProps {
  pendingAttachment: PendingAttachment | null;
  uploadProgress?: number | null;
  onRemove: () => void;
}

export function ChatAttachmentPreview({
  pendingAttachment,
  uploadProgress,
  onRemove,
}: ChatAttachmentPreviewProps) {
  if (!pendingAttachment) return null;

  const uploading = uploadProgress != null;

  return (
    <Paper
      mb="xs"
      px="xs"
      py={6}
      radius="sm"
      maw={384}
      w="fit-content"
      style={{
        backgroundColor: "#FBF6F1",
        border: "1px solid #E3CDB5",
      }}
    >
      <Group gap="xs" wrap="nowrap">
        {pendingAttachment.type === "image" ? (
          <img
            src={pendingAttachment.url}
            alt="Pending upload"
            className="size-8 shrink-0 rounded border border-[#E3CDB5] object-cover"
          />
        ) : (
          <ThemeIcon radius="sm" size="md" color="brown" variant="filled">
            <FileText size={15} />
          </ThemeIcon>
        )}

        <Stack gap={2} style={{ minWidth: 0, flex: 1 }}>
          <Text size="xs" fw={600} c="#2B1608" truncate>
            {pendingAttachment.name}
          </Text>
          <Text size="xs" fz={11} c="#7A5A40">
            {uploading ? `Uploading ${uploadProgress ?? 0}%` : "Ready to send"}
          </Text>
          {uploading && (
            <Progress
              value={Math.min(100, Math.max(0, uploadProgress ?? 0))}
              size="xs"
              color="orange"
              radius="xl"
              aria-label="Attachment upload progress"
            />
          )}
        </Stack>

        <CloseButton
          size="sm"
          radius="xl"
          onClick={onRemove}
          disabled={uploading}
          aria-label="Remove attachment"
        />
      </Group>
    </Paper>
  );
}
