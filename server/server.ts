import { createServer } from "node:http";
import { BuiltInAgent } from "@copilotkit/runtime/agent";
import { CopilotKitRuntime } from "@copilotkit/runtime";
import { createCopilotKitNodeListener } from "@copilotkit/runtime/node";
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";
import { generateTranscription } from "@tanstack/ai";
import { openaiText, openaiTranscription } from "@tanstack/ai-openai";
import type { OpenAIChatModel } from "@tanstack/ai-openai";

const runtime = new CopilotKitRuntime({
  runner: new SqliteAgentRunner({
    dbPath: "./threads.db",
  }),
  agents: {
    default: new BuiltInAgent({
      model: openaiText("doubao-seed-evolving" as OpenAIChatModel),
      prompt: "You are a helpful assistant.",
    }),
  },
  transcriptionService: {
    async transcribeFile({ audioFile }) {
      const result = await generateTranscription({
        adapter: openaiTranscription("gpt-transcribe"),
        audio: audioFile,
        threadId: "default",
      });

      return result.text;
    },
  },
});

createServer(
  createCopilotKitNodeListener({
    runtime,
    basePath: "/api/copilotkit",
    cors: true,
  }),
).listen(8200);
