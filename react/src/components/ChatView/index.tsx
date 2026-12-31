import type { CopilotChatViewProps } from "@copilotkit/react-core";
import { ChatComposer } from "./ChatComposer";
import { MessageList } from "./MessageList";
import "./ChatView.css";

export function ChatView(props: CopilotChatViewProps) {
  return (
    <div
      data-copilotkit
      className="assistant-chat-layout"
      onDragOver={props.onDragOver}
      onDragLeave={props.onDragLeave}
      onDrop={props.onDrop}
    >
      <MessageList {...props} />
      <ChatComposer {...props} />
      {props.dragOver && (
        <div className="assistant-drop-overlay">松开以添加附件</div>
      )}
    </div>
  );
}
