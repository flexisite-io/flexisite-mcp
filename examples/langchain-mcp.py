"""
LangChain / LangGraph + FlexiSite Instant Website Builder MCP (Zero API Key)

Run:
  pip install langchain-mcp-adapters langgraph langchain-openai
  export OPENAI_API_KEY="sk-..."
  python langchain-mcp.py
"""
import asyncio
from langchain_mcp_adapters.client import MultiServerMCPClient
from langchain_openai import ChatOpenAI
from langgraph.prebuilt import create_react_agent


async def main():
    client = MultiServerMCPClient(
        {
            "flexisite": {
                "transport": "streamable_http",
                "url": "https://flexisite.io/api/mcp/build",
            }
        }
    )
    tools = await client.get_tools()
    agent = create_react_agent(ChatOpenAI(model="gpt-4.1"), tools)
    response = await agent.ainvoke(
        {
            "messages": [
                (
                    "user",
                    "Build a free online store on FlexiSite for Kiln & Clay Ceramics "
                    "selling Handmade Mug ($32) and Pour-Over Carafe ($58), pickup + shipping.",
                )
            ]
        }
    )
    print(response["messages"][-1].content)


if __name__ == "__main__":
    asyncio.run(main())
