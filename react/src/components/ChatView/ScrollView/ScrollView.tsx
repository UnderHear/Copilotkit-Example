import { CopilotChatView } from "@copilotkit/react-core";
import type { ComponentProps } from "react";
import "./ScrollView.css";

type ScrollViewProps = ComponentProps<typeof CopilotChatView.ScrollView>;

export function ScrollView(props: ScrollViewProps) {
  return (
    <CopilotChatView.ScrollView
      {...props}
      className="assistant-scroll-view"
      feather="assistant-scroll-feather"
      scrollToBottomButton="assistant-scroll-to-bottom-button"
    />
  );
}
