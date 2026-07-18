# AGENTS.md — Context for Antigravity / Codex Coding Agents

## Project Summary
This is a Next.js 15 + React Three Fiber real estate platform. Buyers view a 3D
building model in-browser, click units to see pricing, use an EMI calculator,
and submit their WhatsApp number to receive a project PDF. Every lead also
triggers an internal WhatsApp alert to the client's sales team.

## Golden Rules for the Agent
1. All code must be TypeScript. No plain JavaScript files.
2. Never hardcode API keys — always reference process.env variables.
3. Database access must go through the Drizzle ORM client in packages/db.
4. 3D interactivity logic lives in apps/web/components/viewer/*.
5. Any new Supabase table requires a corresponding migration file in
   supabase/migrations, not manual dashboard edits.
6. WhatsApp API calls must always happen server-side (Edge Functions or
   Next.js Route Handlers), never from client components.
7. Follow the white/blue visual theme (#EFEFEF, #0B2545, #0070F3) and luxury fonts (Plus Jakarta Sans/Cormorant Garamond) — do not introduce new color tokens without approval.

## MCP Servers Available
- supabase-mcp: read/write access to live schema and rows
- github-mcp: can open PRs, read commit history, manage branches
- fetch-mcp: can test live API endpoints (WhatsApp webhook, lead-router)

## Current Milestone
Phase 4 — Building the interactive viewer and wiring unit clicks to
Supabase-backed EMI calculator and lead form.

## Definition of Done (per task)
- TypeScript compiles with no errors (tsc --noEmit)
- Vitest unit tests pass
- Playwright e2e test for the "click unit -> calculate EMI -> submit lead"
  flow passes
- No console errors in browser dev tools on load
