import {
  CopilotChatSuggestionView,
  type CopilotChatSuggestionViewProps,
} from "@copilotkit/react-core";
import { forwardRef } from "react";

export const SuggestionView = forwardRef<HTMLDivElement, CopilotChatSuggestionViewProps>(
  function SuggestionView(props, ref) {
    return (
      <CopilotChatSuggestionView
        {...props}
        ref={ref}
        className="assistant-suggestion-view"
      />
    );
  },
);
