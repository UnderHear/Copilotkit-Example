import {
  CopilotChatMessageView,
  CopilotChatSuggestionView,
  CopilotChatView,
  useCopilotChatConfiguration,
  type CopilotChatViewProps,
} from "@copilotkit/react-core";
import { useHistoryScroll } from "./useHistoryScroll";

type MessageListProps = Pick<
  CopilotChatViewProps,
  | "messages"
  | "isConnecting"
  | "isRunning"
  | "autoScroll"
  | "intelligenceIndicator"
  | "suggestions"
  | "suggestionLoadingIndexes"
  | "onSelectSuggestion"
>;

export function MessageList({
  messages = [],
  isConnecting,
  isRunning,
  autoScroll,
  intelligenceIndicator,
  suggestions = [],
  suggestionLoadingIndexes,
  onSelectSuggestion,
}: MessageListProps) {
  const threadId = useCopilotChatConfiguration()?.threadId;
  const { ref } = useHistoryScroll({ messages, isConnecting });
  const showSuggestions = !isConnecting && !isRunning && suggestions.length > 0;

  return (
    <div ref={ref} className="assistant-message-list">
      <CopilotChatView.ScrollView
        className="assistant-scroll-view"
        autoScroll={autoScroll}
        scrollThreadId={threadId}
        scrollToBottomButton="assistant-scroll-button"
      >
        {isConnecting && messages.length === 0 && (
          <CopilotChatView.ConnectingIndicator />
        )}
        <CopilotChatMessageView
          messages={messages}
          isRunning={isRunning}
          intelligenceIndicator={intelligenceIndicator}
          className="assistant-messages"
          userMessage="assistant-message"
          assistantMessage="assistant-message"
        />
        {showSuggestions && (
          <CopilotChatSuggestionView
            className="assistant-suggestions"
            suggestions={suggestions}
            loadingIndexes={suggestionLoadingIndexes}
            onSelectSuggestion={onSelectSuggestion}
          />
        )}
      </CopilotChatView.ScrollView>
    </div>
  );
}
