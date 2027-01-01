import {
  CopilotChatAttachmentQueue,
  type CopilotChatViewProps,
} from "@copilotkit/react-core";

type AttachmentQueueProps = Pick<
  CopilotChatViewProps,
  "attachments" | "onRemoveAttachment"
>;

export function AttachmentQueue({
  attachments,
  onRemoveAttachment,
}: AttachmentQueueProps) {
  if (!attachments?.length) return null;

  return (
    <CopilotChatAttachmentQueue
      className="assistant-attachment-queue"
      attachments={attachments}
      onRemoveAttachment={(id) => onRemoveAttachment?.(id)}
    />
  );
}
