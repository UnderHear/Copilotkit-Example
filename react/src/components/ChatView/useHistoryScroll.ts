import type { CopilotChatViewProps } from "@copilotkit/react-core";
import { useLayoutEffect, useRef } from "react";

export function useHistoryScroll({
  messages,
  isConnecting,
}: Pick<CopilotChatViewProps, "messages" | "isConnecting">) {
  const viewRef = useRef<HTMLDivElement>(null);
  const hasMessages = !!messages?.length;

  useLayoutEffect(() => {
    if (!hasMessages) return;

    // CopilotKit's viewport holds the content; its parent owns the scrollbar.
    const content = viewRef.current?.querySelector(
      ".assistant-scroll-view .cpk-chat-view-scroll-viewport",
    );
    const scroller = content?.parentElement;
    if (!content || !scroller) return;

    // Position the virtual list before paint and follow replay batches.
    const alignToBottom = () => {
      scroller.scrollTop = scroller.scrollHeight;
    };
    alignToBottom();

    // A smaller window or a taller composer can shrink the scroll area
    // without changing the messages. Preserve the bottom only for readers there.
    let previousHeight = scroller.clientHeight;
    const viewportObserver = new ResizeObserver(() => {
      const height = scroller.clientHeight;
      const wasAtBottom =
        scroller.scrollHeight - scroller.scrollTop <= previousHeight + 2;
      if (height < previousHeight && wasAtBottom) alignToBottom();
      previousHeight = height;
    });
    viewportObserver.observe(scroller);

    let frame = 0;
    const observer = new ResizeObserver(() => {
      alignToBottom();
      if (isConnecting) return;

      // Allow one full frame without remeasurement before handing back to CopilotKit.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => observer.disconnect());
      });
    });
    observer.observe(content);
    return () => {
      cancelAnimationFrame(frame);
      viewportObserver.disconnect();
      observer.disconnect();
    };
  }, [hasMessages, isConnecting]);

  return { ref: viewRef };
}
