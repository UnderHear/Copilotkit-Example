import type { CopilotChatInputProps } from "@copilotkit/react-core";
import "./Toolbar.css";

type InputSlots = Parameters<NonNullable<CopilotChatInputProps["children"]>>[0];

type ToolbarProps = Pick<
  InputSlots,
  | "mode"
  | "addMenuButton"
  | "sendButton"
  | "startTranscribeButton"
  | "cancelTranscribeButton"
  | "finishTranscribeButton"
  | "onStartTranscribe"
  | "onCancelTranscribe"
  | "onFinishTranscribe"
>;

export function Toolbar(slots: ToolbarProps) {
  return (
    <div className="assistant-input-toolbar">
      <div className="assistant-input-start">{slots.addMenuButton}</div>
      <div className="assistant-input-actions">
        {slots.mode === "transcribe" ? (
          <>
            {slots.onCancelTranscribe && slots.cancelTranscribeButton}
            {slots.onFinishTranscribe && slots.finishTranscribeButton}
          </>
        ) : (
          <>
            {slots.onStartTranscribe && slots.startTranscribeButton}
            {slots.sendButton}
          </>
        )}
      </div>
    </div>
  );
}
