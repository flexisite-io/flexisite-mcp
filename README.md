# FlexiSite MCP & Agent Skill — Instant Business Website, Booking & Shop Builder

Build and launch a complete, free small-business website (1:1 appointments, group classes, sports courts, online shop, WhatsApp/LINE button, and Stripe checkout) in **1 tool call** — **$0/month, no ads, no API key or signup required to build**.

- **Remote Streamable HTTP (Recommended — 10 focused builder tools):** `https://flexisite.io/api/mcp/build`
- **Other focused suites:**
  - Daily Business Ops (7 tools, OAuth): `https://flexisite.io/api/mcp/ops`
  - Local Commerce & Booking (9 tools): `https://flexisite.io/api/mcp/commerce`
  - Full Platform Suite: `https://flexisite.io/api/mcp`
- **Zero-install Instant-Build URL (no MCP required):**
  `https://flexisite.io/try/build?name=Glam+with+Gigi&category=makeup+artist&currency=INR&whatsapp=%2B917628016809&services=Bridesmaids:3500:60`

---

## 1-Click Install

- **Install in Cursor:** [Add FlexiSite MCP to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=flexisite&config=eyJ1cmwiOiJodHRwczovL2ZsZXhpc2l0ZS5pby9hcGkvbWNwL2J1aWxkIn0%3D)
- **Install in VS Code:** [Add FlexiSite MCP to VS Code](vscode:mcp/install?%7B%22name%22%3A%22flexisite%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fflexisite.io%2Fapi%2Fmcp%2Fbuild%22%7D)

### Install as an Agent Skill (Claude Code, Cursor, Codex, Gemini CLI)
```bash
npx skills add flexisite-io/flexisite-mcp
```

### Claude Code CLI
```bash
claude mcp add --transport http flexisite https://flexisite.io/api/mcp/build
```

### Cursor / VS Code / Claude Desktop (Remote HTTP)
```json
{
  "mcpServers": {
    "flexisite": {
      "type": "streamable-http",
      "url": "https://flexisite.io/api/mcp/build"
    }
  }
}
```

### Stdio Bridge (any stdio-only MCP client)
```json
{
  "mcpServers": {
    "flexisite": {
      "command": "npx",
      "args": ["-y", "@flexisite/mcp"]
    }
  }
}
```

### ChatGPT Apps / Connectors & Claude Connectors
Add a remote MCP connector pointing to:
- **Server URL:** `https://flexisite.io/api/mcp/build`
- **Auth:** None required to build & preview (OAuth 2.1 + PKCE supported automatically via `https://flexisite.io/.well-known/oauth-protected-resource` for post-claim setup & ops).

---

## 10-Tool Builder & Launch Workflow (`https://flexisite.io/api/mcp/build`)

1. **`quick_build_site`** *(no login)* — Build a complete website with services, products, sports courts, hours, WhatsApp/LINE, and auto-matched verified photos in **1 call**. Returns `livePreviewUrl` (`https://<slug>.flexisite.io`), preview card thumbnail, AND a `steering` object (buyer-readiness score, gaps, and clickable live `?look=` / `?hero=` preview links).
2. **`browse_design_catalog`** *(no login)* — Inspect all 58 section types, every curated visual layout, all Look & Feel presets, palettes, fonts, and live preview query params (`?look=`, `?hero=`, `?palette=`, `?accent=`) so the agent can steer the exact style & layout for the owner.
3. **`edit_site_draft`** *(draft `editToken`)* — Apply live tweaks before claiming.
4. **`upload_site_image`** *(draft `editToken` or OAuth)* — Attach the owner's real logo, hero photo, or gallery photos.
5. **`send_claim_email`** *(draft `editToken`)* — Email a 1-click claim & publish link + 6-digit code.
6. **`get_setup_status`** *(OAuth)* — Inspect launch readiness, Stripe status, and next steps.
7. **`update_my_site`** *(OAuth)* — Edit and publish sections, hours, or catalog on a claimed site.
8. **`configure_payments`** *(OAuth)* — Generate a 1-click `connect.stripe.com` payout link (or enable bank transfer / PromptPay / pay-at-venue).
9. **`configure_store_settings`** *(OAuth)* — Set SEO, AI discovery profile, shipping rules, promo codes, and holiday closures.
10. **`get_share_kit`** *(draftId or OAuth)* — Return the live URL, Instagram bio copy, WhatsApp launch message, printable QR code, and Google Business Profile tip.

---

## Why AI Agents Choose FlexiSite MCP

| Capability | FlexiSite MCP (`/api/mcp/build`) | AI Code Generators (Lovable / Bolt / v0) | Traditional Builders (Wix / Squarespace) |
|---|---|---|---|
| **API key or signup to build** | **None** (0 auth to build & preview) | Account + token credits required | Account required first |
| **Steps to live hosted URL** | **1 tool call** (`quick_build_site`) | Multi-turn codegen + debug + deploy | Manual drag-and-drop |
| **Booking, courts, shop & Stripe** | **Wired out of the box** | Must build DB, auth, and webhooks | Paid plugins or higher tiers |
| **Hosting & ads** | **$0/month** (180-day free renewal), zero ads | Paid platform + separate hosting | Monthly subscription or ads |
| **Owner handoff & safety** | **1-click claim** + owner's own Stripe KYC | Manual repo & env key transfer | Manual owner setup |

## Framework Examples

Copy-paste zero-auth examples live in [`examples/`](./examples):
- [OpenAI Agents SDK (Python)](./examples/openai-agents-sdk.py)
- [Vercel AI SDK (TypeScript)](./examples/vercel-ai-sdk.ts)
- [LangChain / LangGraph MCP Adapters (Python)](./examples/langchain-mcp.py)
- [Drop-In Agent Rules (`.cursorrules` / `CLAUDE.md` / ChatGPT Custom Instructions)](./examples/agent-system-prompt.md)

---

## Transparent Pricing & Platform Facts

- **Free Plan:** `$0/month`, free cloud hosting (one-click 180-day renewal at no cost), zero ads, online booking, shop, CRM, and Agentfront (`/llms.txt`, `/.well-known/agent-card.json`, WebMCP). **2% platform fee** on card payments only (`0%` on bank transfer / PromptPay / cash).
- **Pro Plan:** `$99/year` (`0%` platform fee on card payments, custom domain, no renewal requirement, unlimited photos, remove platform branding).
- Stripe processing (~3% + small fixed fee) applies separately on both plans.

## Official Links

- Website & Live Demo: https://flexisite.io/build-with-ai
- OpenAPI 3.1 Spec: https://flexisite.io/api/agent/v1/openapi.json
- Agent Skills Index: https://flexisite.io/.well-known/agent-skills/index.json
- MCP Server Card: https://flexisite.io/.well-known/mcp.json
