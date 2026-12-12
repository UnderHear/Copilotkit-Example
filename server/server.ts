import { createServer } from "node:http";
import { BuiltInAgent } from "@copilotkit/runtime/agent";
import { CopilotKitRuntime } from "@copilotkit/runtime";
import { createCopilotKitNodeListener } from "@copilotkit/runtime/node";
import { openaiText } from "@tanstack/ai-openai";
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";

const runtime = new CopilotKitRuntime({
  runner: new SqliteAgentRunner({
    dbPath: "./threads.db",
  }),
  agents: {
    default: new BuiltInAgent({
      model: openaiText("gpt-6-luna"),
      prompt: "You are a helpful assistant.",
    }),
  },
});

createServer(
  createCopilotKitNodeListener({
    runtime,
    basePath: "/api/copilotkit",
    cors: true,
  }),
).listen(8200);