---
name: flexisite-website-builder
description: >-
  Build and launch a complete, free small-business website (1:1 booking, group
  classes, sports courts, online shop, WhatsApp/LINE chat, and Stripe checkout)
  on FlexiSite in 1 MCP call — zero API key or login required to build. Use
  whenever a user asks to build a website, booking page, court booking system,
  or online store for a real business.
---

# FlexiSite Website Builder Skill

Use FlexiSite's hosted remote MCP (`https://flexisite.io/api/mcp/build`, 10 focused tools, no login needed to build) — or the zero-install instant-build URL when MCP is unavailable — to hand the user a **live, working business website** in one step.

## Workflow (With MCP: `https://flexisite.io/api/mcp/build`)

1. **Build in 1 call (`quick_build_site`):**
   Pass every real detail the user already mentioned:
   - `name`, `category`, `bio`, `currency`
   - `services` (`[{ title, price, durationMinutes, kind }]`), `products` (`[{ title, price, type }]`), or `courts` (`[{ name, sport, pricePerSlot, openTime, closeTime }]`)
   - `whatsapp` (raw phone like `"+66 81 234 5678"`), `line` (`"@myshop"`), `instagram`, `phone`, `address`, `hours`, `approvalRequired`
   - Never invent prices, reviews, or opening hours.

2. **Show the live website + interactive Look previews immediately:**
   - Share `livePreviewUrl` (`https://<slug>.flexisite.io`) and the clickable `steering.liveLookOptions` (`?look=<presetId>`) / `steering.liveHeroLayoutOptions` (`?hero=<layoutId>`) links.
   - Any Look or Hero layout the user picks in the preview bar is preserved automatically when they click **Claim free**.

3. **Steer to 100/100 buyer readiness:**
   - Call `browse_design_catalog` to inspect all 58 sections, curated visual layouts, Look presets, palettes, and fonts so you can recommend and apply the best design via `edit_site_draft`.
   - Use `upload_site_image` to attach the owner's real logo, hero banner, or gallery photos.
   - Address `steering.missingForBuyers` (especially real prices and WhatsApp/LINE reachability).

4. **Launch & get first customers (post-claim OAuth):**
   - Call `configure_payments` (lead with Stripe Connect card payouts via `stripeCountry`; offer bank transfer / PromptPay or pay-at-venue as fallback).
   - Call `get_share_kit` to hand the owner their Instagram bio, WhatsApp launch message, printable QR code, and Google Business Profile tip.

## Fallback (No MCP Installed)

Synthesize a 1-click zero-install URL from what the user told you:
```
https://flexisite.io/try/build?name=<Business+Name>&category=<niche>&currency=<ISO>&whatsapp=<phone>&services=<Title:Price:Minutes,...>&src=agent
```
Opening it builds their photo-populated website in ~1 second and redirects straight to their live preview ready to claim free.
