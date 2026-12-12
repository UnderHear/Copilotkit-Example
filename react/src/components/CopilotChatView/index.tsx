import {
  CopilotChatInput,
  CopilotChatMessageView,
  CopilotChatView,
  type CopilotChatInputProps,
  type CopilotChatMessageViewProps,
  type CopilotChatViewProps,
} from "@copilotkit/react-core";
import { useHistoryScroll } from "./useHistoryScroll";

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
  const scrollProps = useHistoryScroll(props);

  return (
    <CopilotChatView
      {...props}
      {...scrollProps}
      className="assistant-chat-layout"
      messageView={AssistantMessages}
      scrollView={{
        className: "assistant-scroll-view",
        scrollToBottomButton: "assistant-scroll-button",
      }}
      input={AssistantInput}
      welcomeScreen={false}
    />
  );
}
