import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage } from "@langchain/core/messages";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { MemorySaver } from "@langchain/langgraph";
import dotenv from "dotenv";
import { getStdin } from "./src/get-stdin.ts";
import { tools } from "./src/tools.ts";

dotenv.config({ quiet: true });

const ollamaModel = new ChatOllama({
  model: "llama3.2:latest",
});

const openaiModel = new ChatOpenAI({
  model: "o4-mini",
});

// Initialize memory to persist state between graph runs
const checkpointSaver = new MemorySaver();

// input from std input
const input = await getStdin();
const messages = [new HumanMessage(input)];

const agent = createReactAgent({
  llm: openaiModel || ollamaModel,
  tools,
  checkpointSaver,
});

const result = await agent.stream(
  {
    messages,
  },
  { configurable: { thread_id: "42" }, streamMode: ["values"] }
);

for await (const values of result) {
  console.dir(values, {
    depth: null,
  });
}


