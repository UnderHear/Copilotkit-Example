import { CopilotSidebar, CopilotKitProvider } from "@copilotkit/react-core";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(
  <CopilotKitProvider runtimeUrl="http://127.0.0.1:8200/api/copilotkit">
    <main style={{ height: "100dvh" }}>
      <CopilotSidebar 
        header={{ title: "我的助手" }}
      />
    </main>
  </CopilotKitProvider>,
);