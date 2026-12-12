import {
  CopilotChatInput,
  CopilotChatMessageView,
  CopilotChatView,
  type CopilotChatInputProps,
  type CopilotChatMessageViewProps,
  type CopilotChatViewProps,
} from "@copilotkit/react-core";

function AssistantMessages(props: CopilotChatMessageViewProps) {
  return (
    <CopilotChatMessageView
      {...props}
      className="assistant-messages"
      userMessage="assistant-message"
      assistantMessage="assistant-message"
    />
  );
}

function AssistantInput(props: CopilotChatInputProps) {
  return (
    <CopilotChatInput
      {...props}
      className="assistant-input"
      showDisclaimer={false}
      textArea={{
        className: "assistant-textarea",
        placeholder: "输入消息…",
      }}
      addMenuButton="assistant-add-button"
      sendButton="assistant-send-button"
    />
  );
}

export function ChatView(props: CopilotChatViewProps) {
  return (
    <div className="assistant-view">
      <header className="assistant-header">我的助手</header>
      <CopilotChatView
        {...props}
        className={["assistant-chat-layout", props.className].filter(Boolean).join(" ")}
        messageView={AssistantMessages}
        scrollView={{
          className: "assistant-scroll-view",
          scrollToBottomButton: "assistant-scroll-button",
        }}
        input={AssistantInput}
        welcomeScreen={false}
      />
    </div>
  );
}
