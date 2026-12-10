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
  return <CopilotChatInput {...props} className="assistant-input" />;
}

export function ChatView(props: CopilotChatViewProps) {
  return (
    <CopilotChatView
      {...props}
      messageView={AssistantMessages}
      scrollView={{
        className: "assistant-scroll-view",
        scrollToBottomButton: "assistant-scroll-button",
      }}
      input={AssistantInput}
      welcomeScreen={false}
    >
      {({ scrollView, input, suggestionView }) => (
        <div className="assistant-view">
          <header>我的助手</header>
          {scrollView}
          <footer>
            {suggestionView}
            {input}
          </footer>
        </div>
      )}
    </CopilotChatView>
  );
}
