import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core";
import { createRoot } from "react-dom/client";
import { ChatView } from "./components/ChatView/ChatView";
import { PixelCanvas } from "./components/PixelCanvas/PixelCanvas";

createRoot(document.getElementById("root")!).render(
  <CopilotKitProvider runtimeUrl="http://127.0.0.1:8200/api/copilotkit">
    <div className="page">
      <main className="left-panel">
        <PixelCanvas />
      </main>
      <aside className="right-panel dark">
        <header className="assistant-header">我的助手</header>
        <CopilotChat
          threadId="default"
          chatView={ChatView}
          attachments={{ enabled: true }}
        />
      </aside>
    </div>
  </CopilotKitProvider>,
);
