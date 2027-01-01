import {
  CopilotChatInput,
  type CopilotChatViewProps,
} from "@copilotkit/react-core";
import "./Input.css";

type InputProps = Pick<
  CopilotChatViewProps,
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

export function Input(props: InputProps) {
  return (
    <CopilotChatInput
      mode={props.inputMode}
      value={props.inputValue}
      onChange={props.onInputChange}
      onAddFile={props.onAddFile}
      onSubmitMessage={props.onSubmitMessage}
      onStop={props.onStop}
      isRunning={props.isRunning}
      onStartTranscribe={props.onStartTranscribe}
      onCancelTranscribe={props.onCancelTranscribe}
      onFinishTranscribe={props.onFinishTranscribe}
      onFinishTranscribeWithAudio={props.onFinishTranscribeWithAudio}
      textArea={{
        className: "assistant-text-area",
        placeholder: "输入消息…",
        rows: 2,
      }}
      audioRecorder="assistant-audio-recorder"
      sendButton="assistant-send-button"
      startTranscribeButton="assistant-start-transcribe-button"
      cancelTranscribeButton="assistant-cancel-transcribe-button"
      finishTranscribeButton="assistant-finish-transcribe-button"
    >
      {(slots) => (
        <div className="assistant-input">
          <div
            className="assistant-input-pill"
            data-testid="copilot-chat-input"
            onClick={(event) => {
              if (event.target instanceof Element && !event.target.closest("button")) {
                event.currentTarget.querySelector("textarea")?.focus();
              }
            }}
          >
            <div className="assistant-input-field">
              {slots.mode === "transcribe" ? (
                slots.audioRecorder
              ) : slots.mode === "processing" ? (
                <span
                  className="assistant-input-spinner"
                  role="status"
                  aria-label="正在转写"
                />
              ) : (
                slots.textArea
              )}
            </div>
            <div className="assistant-input-toolbar">
              {slots.addMenuButton}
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
          </div>
        </div>
      )}
    </CopilotChatInput>
  );
}
