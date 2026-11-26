import { Avatar, Badge, Box, Group, Stack, Text } from "@mantine/core";
import { AlertCircle } from "@repo/design/lucide";
import { isAttachmentFallbackText } from "@repo/chat";
import { ChatIntroCard } from "./chat-intro-card.component";
import { ChatAttachmentView } from "./chat-attachment-view.component";
import { workspaceStyles } from "../workspace";
import type { ChatMessage } from "../../types";

interface ChatMessageRowProps {
  message: ChatMessage;
  clientName: string;
  clientAvatar: string | null;
  expertAvatar?: string | null;
  expertName?: string;
  onPreviewImage: (url: string) => void;
}

export function ChatMessageRow({
  message,
  clientName,
  clientAvatar,
  expertAvatar,
  expertName = "Expert",
  onPreviewImage,
}: ChatMessageRowProps) {
  const isExpert = message.senderType === "expert";
  const isAdmin = message.senderType === "admin";
  const hasAttachment = Boolean(
    message.attachmentUrl || message.attachment_url || message.imageUrl || message.mediaUrl,
  );
  const attachmentUrl =
    message.attachmentUrl || message.attachment_url || message.imageUrl || message.mediaUrl;
  const attachmentType = message.attachmentType || message.attachment_type;
  const isIntroCard = message.content?.startsWith("[INTRO_CARD]");
  const timeStr = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "Just now";

  if (isAdmin) {
    return (
      <Stack align="center" gap={6} my="xs">
        <Badge
          variant="outline"
          radius="xl"
          size="xs"
          leftSection={<AlertCircle size={12} />}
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
          System intervention
        </Badge>
        <Box className={workspaceStyles.systemMessageBox} maw="100%">
          <Text size="sm" c="#2B1608">
            {message.content}
          </Text>
        </Box>
        <Text fz={12} c="var(--session-muted)">
          {timeStr}
        </Text>
      </Stack>
    );
  }

  const avatarSrc = isExpert ? expertAvatar || undefined : clientAvatar || undefined;
  const senderLabel = isExpert ? expertName : clientName;

  return (
    <Group
      align="flex-end"
      justify={isExpert ? "flex-end" : "flex-start"}
      gap="xs"
      my={6}
      wrap="nowrap"
      style={{ flexDirection: isExpert ? "row-reverse" : "row" }}
    >
      <Avatar
        src={avatarSrc}
        alt={senderLabel}
        radius="100%"
        size="md"
        styles={{
          root: { border: "1px solid var(--session-brown-200)", flexShrink: 0 },
          placeholder: {
            backgroundColor: "var(--session-orange-100)",
            color: "var(--session-orange-900)",
            fontSize: 14,
            fontWeight: 600,
          },
        }}
      >
        {senderLabel.slice(0, 2).toUpperCase()}
      </Avatar>

      <Stack
        gap={4}
        align={isExpert ? "flex-end" : "flex-start"}
        maw="80%"
        style={{ minWidth: 0 }}
      >
        {isIntroCard ? (
          <ChatIntroCard content={message.content} />
        ) : (
          <Box
            className={
              isExpert
                ? workspaceStyles.messageBubbleExpert
                : workspaceStyles.messageBubbleClient
            }
          >
            {hasAttachment && attachmentUrl && (
              <Box mb={message.content && !isAttachmentFallbackText(message.content) ? 8 : 0}>
                <ChatAttachmentView
                  url={attachmentUrl}
                  type={attachmentType}
                  onPreviewImage={onPreviewImage}
                />
              </Box>
            )}
            {message.content && !isAttachmentFallbackText(message.content) && (
              <Text
                size="sm"
                lh={1.5}
                c={isExpert ? "#FFFFFF" : "#2B1608"}
                style={{ whiteSpace: "pre-wrap" }}
              >
                {message.content}
              </Text>
            )}
          </Box>
        )}

        <Text fz={12} c="var(--session-muted)">
          {timeStr}
        </Text>
      </Stack>
    </Group>
  );
}
