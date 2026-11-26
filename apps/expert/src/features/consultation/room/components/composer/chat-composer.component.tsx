import { ActionIcon, Box, Group, Text } from "@mantine/core";
import { Paperclip, Send } from "@repo/design/lucide";
import { ChatAttachmentPreview } from "./chat-attachment-preview.component";
import { workspaceStyles } from "../workspace";
import type { ChatSessionStatus, PendingAttachment } from "../../types";

interface ChatComposerProps {
  inputValue: string;
  onInputChange: (val: string) => void;
  onInputTyping: () => void;
  onSendMessage: () => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  uploading: boolean;
  uploadProgress?: number | null;
  pendingAttachment: PendingAttachment | null;
  onRemoveAttachment: () => void;
  sessionStatus?: ChatSessionStatus;
}

/**
 * Expert chat composer: disables input/attach/send when ended,
 * uses 44x44px orange (#F97316) Send button with dark brown icon.
 */
export function ChatComposer({
  inputValue,
  onInputChange,
  onInputTyping,
  onSendMessage,
  onFileUpload,
  fileInputRef,
  uploading,
  uploadProgress,
  pendingAttachment,
  onRemoveAttachment,
  sessionStatus = "active",
}: ChatComposerProps) {
  const isEnded = sessionStatus === "completed";
  const canSend = !isEnded && Boolean(inputValue.trim() || pendingAttachment);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) onSendMessage();
    }
  };

  return (
    <Box className={workspaceStyles.composerSurface} p={{ base: "sm", sm: "md" }}>
      <Box maw={896} mx="auto">
        <ChatAttachmentPreview
          pendingAttachment={pendingAttachment}
          uploadProgress={uploadProgress}
          onRemove={onRemoveAttachment}
        />

        <Group
          gap="xs"
          align="flex-end"
          wrap="nowrap"
          p={6}
          className={workspaceStyles.composerInputBox}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            disabled={isEnded}
            onChange={onFileUpload}
            accept="image/jpeg,image/png,image/webp,image/avif,application/pdf"
          />

          <ActionIcon
            type="button"
            variant="subtle"
            color="brown"
            radius="md"
            size={44}
            loading={uploading}
            disabled={isEnded || uploading}
            aria-label="Attach file"
            onClick={() => fileInputRef.current?.click()}
            styles={{
              root: {
                minWidth: 44,
                minHeight: 44,
                color: isEnded ? "var(--session-muted)" : "var(--session-brown-600)",
              },
            }}
          >
            <Paperclip size={18} />
          </ActionIcon>

          <textarea
            rows={1}
            value={inputValue}
            disabled={isEnded}
            aria-label="Message input"
            placeholder={isEnded ? "This session has ended" : "Type your message..."}
            onChange={(e) => {
              onInputChange(e.target.value);
              onInputTyping();
            }}
            onKeyDown={handleKeyDown}
            className={workspaceStyles.composerTextarea}
          />

          <button
            type="button"
            disabled={!canSend}
            aria-label="Send message"
            onClick={onSendMessage}
            className={workspaceStyles.sendButton}
          >
            <Send size={18} />
          </button>
        </Group>

        {isEnded && (
          <Text fz={12} fw={500} c="var(--session-brown-600)" mt={6} px={4}>
            This session has ended
          </Text>
        )}
      </Box>
    </Box>
  );
}
