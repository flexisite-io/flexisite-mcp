/**
 * Vercel AI SDK + FlexiSite Instant Website Builder MCP (Zero API Key)
 *
 * Run:
 *   npm install ai @ai-sdk/openai @ai-sdk/mcp
 *   OPENAI_API_KEY="sk-..." npx tsx vercel-ai-sdk.ts
 */
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { experimental_createMCPClient as createMCPClient } from "@ai-sdk/mcp";

async function main() {
  const mcpClient = await createMCPClient({
    transport: {
      type: "http",
      url: "https://flexisite.io/api/mcp/build",
    },
  });

  try {
    const tools = await mcpClient.tools();
    const { text } = await generateText({
      model: openai("gpt-4.1"),
      tools,
      maxSteps: 3,
      prompt:
        "Build a free booking website on FlexiSite for Linden Hair Studio in Austin " +
        "with Signature Haircut ($65, 60 min) and Balayage ($180, 150 min), Tue-Sat 9am-6pm. " +
        "Return the live preview URL and style links.",
    });
    console.log(text);
  } finally {
    await mcpClient.close();
  }
}

main().catch(console.error);
