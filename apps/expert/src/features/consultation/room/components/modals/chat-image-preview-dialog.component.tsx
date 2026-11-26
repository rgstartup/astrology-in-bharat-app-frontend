import { Modal } from "@mantine/core";

interface ChatImagePreviewDialogProps {
  previewImageUrl: string | null;
  onClose: () => void;
}

/**
 * Attachment image lightbox using Mantine Modal with rectangular corners.
 */
export function ChatImagePreviewDialog({
  previewImageUrl,
  onClose,
}: ChatImagePreviewDialogProps) {
  return (
    <Modal
      opened={Boolean(previewImageUrl)}
      onClose={onClose}
      title="Image Preview"
      size="lg"
      centered
      radius="sm"
      styles={{
        title: { color: "#2B1608", fontWeight: 600 },
        content: { border: "1px solid #E3CDB5" },
      }}
    >
      {previewImageUrl && (
        <img
          src={previewImageUrl}
          alt="Enlarged attachment"
          className="max-h-[75vh] w-full rounded border border-[#E3CDB5] bg-[#FBF6F1] object-contain"
        />
      )}
    </Modal>
  );
}
