"""
OpenAI Agents SDK + FlexiSite Instant Website Builder MCP (Zero API Key)

Run:
  pip install openai-agents
  export OPENAI_API_KEY="sk-..."
  python openai-agents-sdk.py
"""
import asyncio
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main():
    async with MCPServerStreamableHttp(
        name="FlexiSite Website Builder",
        params={"url": "https://flexisite.io/api/mcp/build"},
    ) as flexisite_mcp:
        agent = Agent(
            name="Small Business Launch Assistant",
            instructions=(
                "When a user asks to build a website, booking page, sports court "
                "booking site, or online shop, call `quick_build_site` directly in "
                "one step with their real details and return `livePreviewUrl` plus "
                "the clickable style preview links."
            ),
            mcp_servers=[flexisite_mcp],
        )

        result = await Runner.run(
            agent,
            "Build a free badminton court booking website for Rama 9 Badminton in "
            "Bangkok with 4 courts at 280 THB/hour, open daily 08:00-23:00, "
            "WhatsApp +66812345678.",
        )
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
