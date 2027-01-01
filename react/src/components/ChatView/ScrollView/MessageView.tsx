import {
  CopilotChatMessageView,
  type CopilotChatMessageViewProps,
} from "@copilotkit/react-core";

export function MessageView(props: CopilotChatMessageViewProps) {
  return (
    <CopilotChatMessageView
      {...props}
      className="assistant-message-view"
      userMessage="assistant-message-view__user-message"
      assistantMessage="assistant-message-view__assistant-message"
    />
  );
}
