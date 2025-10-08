import express from "express";
import promptSync from "prompt-sync";
import { TavilySearchResults } from "@langchain/community/tools/tavily_search";
import { ChatGroq } from "@langchain/groq";
import { MemorySaver } from "@langchain/langgraph";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { HumanMessage } from "@langchain/core/messages";
import dotenv from "dotenv";
import { getStaffCountTool, getRecentInvoicesTool, profileHelpTool } from "./tools.js";

dotenv.config();

const app = express();
const prompt = promptSync();
app.use(express.json());

// --- Define Tools ---
const tools = [
  getStaffCountTool,
  getRecentInvoicesTool,
  profileHelpTool,
  new TavilySearchResults({
    maxResults: 3,
    apiKey: process.env.TAVILY_API_KEY,
  }),
];

// --- Define Model ---
const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0
}).bindTools(tools);

// --- Memory (persists conversation between turns) ---
const memory = new MemorySaver();

// --- Create Agent (auto handles reasoning, tools, and memory) ---
const agent = createReactAgent({
  llm: model,
  tools,
  checkpointSaver: memory,
});

// --- Chat Loop ---
async function chat(threadId = "user-42") {
  const humanText = prompt("You: ");
  if (!humanText || humanText.toLowerCase() === "exit") return;

  const result = await agent.invoke(
    { messages: [new HumanMessage(humanText)] },
    { configurable: { thread_id: threadId } }
  );

  console.log("\nAI:", result.messages.at(-1).content, "\n");

  // 🔁 Continue chat
  await chat(threadId);
}

// --- Start Chat ---
chat();
