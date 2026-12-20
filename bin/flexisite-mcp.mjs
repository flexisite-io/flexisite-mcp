#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for FlexiSite MCP.
 *
 * Lets stdio-only MCP clients (older Claude Desktop, Windsurf, local agent
 * harnesses) talk directly to FlexiSite's hosted remote MCP suites:
 *
 *   npx -y @flexisite/mcp                  # Build & Launch suite (10 tools, default)
 *   npx -y @flexisite/mcp --suite ops      # Daily Business Ops suite (7 tools, OAuth)
 *   npx -y @flexisite/mcp --suite commerce # Local Commerce & Booking suite (9 tools)
 *   npx -y @flexisite/mcp --suite all      # Full platform suite
 */
import { createInterface } from "node:readline";

const args = process.argv.slice(2);
const suiteFlagIdx = args.indexOf("--suite");
const rawSuite = suiteFlagIdx >= 0 ? args[suiteFlagIdx + 1] : process.env.FLEXISITE_MCP_SUITE || "build";
const validSuites = new Set(["build", "ops", "commerce", "all"]);
const suite = validSuites.has(rawSuite) ? rawSuite : "build";

const baseUrl = (process.env.FLEXISITE_MCP_URL || "https://flexisite.io/api/mcp").replace(/\/+$/, "");
const endpoint = suite === "all" ? baseUrl : `${baseUrl}/${suite}`;
const bearer = process.env.FLEXISITE_ACCESS_TOKEN?.trim() || "";

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n",
    );
    return;
  }

  try {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-MCP-Client": "flexisite-mcp-stdio/2.1.0",
    };
    if (bearer) headers.Authorization = `Bearer ${bearer}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });

    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    if (parsed && parsed.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id,
          error: { code: -32603, message: err instanceof Error ? err.message : "Network error reaching FlexiSite MCP" },
        }) + "\n",
      );
    }
  }
});
