import {
  CopilotChatAttachmentQueue,
  CopilotChatInput,
  type CopilotChatViewProps,
} from "@copilotkit/react-core";

type ChatComposerProps = Pick<
  CopilotChatViewProps,
  | "attachments"
  | "onRemoveAttachment"
  | "onAddFile"
  | "inputMode"
  | "inputValue"
  | "onInputChange"
  | "onSubmitMessage"
  | "onStop"
  | "isRunning"
  | "onStartTranscribe"
  | "onCancelTranscribe"
  | "onFinishTranscribe"
  | "onFinishTranscribeWithAudio"
>;

export function ChatComposer(props: ChatComposerProps) {
  return (
    <div className="assistant-composer">
      <CopilotChatAttachmentQueue
        attachments={props.attachments ?? []}
        onRemoveAttachment={(id) => props.onRemoveAttachment?.(id)}
        className="assistant-attachments"
      />
      <CopilotChatInput
        className="assistant-input"
        mode={props.inputMode}
        value={props.inputValue}
        onChange={props.onInputChange}
        onSubmitMessage={props.onSubmitMessage}
        onStop={props.onStop}
        isRunning={props.isRunning}
        onAddFile={props.onAddFile}
        onStartTranscribe={props.onStartTranscribe}
        onCancelTranscribe={props.onCancelTranscribe}
        onFinishTranscribe={props.onFinishTranscribe}
        onFinishTranscribeWithAudio={props.onFinishTranscribeWithAudio}
        positioning="static"
        bottomAnchored
        showDisclaimer={false}
        textArea={{
          className: "assistant-textarea",
          placeholder: "输入消息…",
        }}
        addMenuButton="assistant-add-button"
        sendButton="assistant-send-button"
      />
    </div>
  );
}
