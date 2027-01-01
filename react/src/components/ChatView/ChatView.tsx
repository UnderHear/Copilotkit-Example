import { CopilotChatView, type CopilotChatViewProps } from "@copilotkit/react-core";
import { AttachmentQueue } from "./AttachmentQueue";
import { DropOverlay } from "./DropOverlay";
import { Input } from "./Input/Input";
import { MessageView } from "./ScrollView/MessageView";
import { ScrollView } from "./ScrollView/ScrollView";
import { SuggestionView } from "./ScrollView/SuggestionView";
import { useHistoryScroll } from "./ScrollView/useHistoryScroll";
import "./ChatView.css";

export function ChatView(props: CopilotChatViewProps) {
  const { ref } = useHistoryScroll(props);

  return (
    <CopilotChatView
      {...props}
      welcomeScreen={false}
      scrollView={ScrollView}
      messageView={MessageView}
      suggestionView={SuggestionView}
    >
      {({ scrollView }) => (
        <div
          className="assistant-chat-view"
          onDragOver={props.onDragOver}
          onDragLeave={props.onDragLeave}
          onDrop={props.onDrop}
        >
          <div ref={ref} className="assistant-scroll-view-container">
            {scrollView}
          </div>
          <div className="assistant-input-group">
            <AttachmentQueue {...props} />
            <Input {...props} />
          </div>
          {props.dragOver && <DropOverlay />}
        </div>
      )}
    </CopilotChatView>
  );
}
