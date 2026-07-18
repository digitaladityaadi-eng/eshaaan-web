# AGENTS.md — Context for Antigravity / Codex Coding Agents

## Project Summary
This is a Next.js 15 + React Three Fiber real estate platform. Buyers view a 3D
building model in-browser, click units to see pricing, use an EMI calculator,
and submit their WhatsApp number to receive a project PDF. Every lead also
triggers an internal WhatsApp alert to the client's sales team.

## App Architecture
The app uses a **3-layer glassmorphism SPA** architecture:
- **Layer 0** (`z-0`): Dynamic background (aerial renders, videos, maps)
- **Layer 1** (`z-50`): Fixed vertical left menu rail (`src/components/shell/LeftMenu.tsx`)
- **Layer 2** (`z-40`): Module-specific glass overlay panels (`src/components/modules/`)

Navigation is state-based via Zustand (`activeModule` in `src/store/unitStore.ts`).
The master shell lives in `src/components/shell/DashboardLayout.tsx`.

## Golden Rules for the Agent
1. All code must be TypeScript. No plain JavaScript files.
2. Never hardcode API keys — always reference process.env variables.
3. Database access must go through the Drizzle ORM client in packages/db.
4. 3D interactivity logic lives in apps/web/components/viewer/*.
5. Any new Supabase table requires a corresponding migration file in
   supabase/migrations, not manual dashboard edits.
6. WhatsApp API calls must always happen server-side (Edge Functions or
   Next.js Route Handlers), never from client components.
7. Follow the dark navy/gold visual theme (#0A1128, #D4AF37) and luxury fonts
   (Plus Jakarta Sans/Cormorant Garamond) — do not introduce new color tokens
   without approval. **No solid grey or white boxes** — use glassmorphism.
8. Module components live in `src/components/modules/`. Shell components in
   `src/components/shell/`. Shared UI primitives in `src/components/ui/`.

## Key Directories
- `src/components/shell/` — DashboardLayout, LeftMenu (app shell)
- `src/components/modules/` — 10 module overlays (Home, Towers, Gallery, etc.)
- `src/components/ui/` — Shared UI primitives (DynamicBackground, FilterPanel, etc.)
- `src/components/views/` — Legacy view components (TowerExplorer, Walkthrough360, etc.)
- `src/components/viewer/` — R3F 3D viewer components
- `src/store/` — Zustand global state (unitStore.ts)

## MCP Servers Available
- supabase-mcp: read/write access to live schema and rows
- github-mcp: can open PRs, read commit history, manage branches
- fetch-mcp: can test live API endpoints (WhatsApp webhook, lead-router)

## Current Milestone
Phase 5 — Shell rebuild complete. Wiring modules with real interactivity
(Towers drill-down, EMI calculator Supabase integration, Lead form submission).

## Definition of Done (per task)
- TypeScript compiles with no errors (tsc --noEmit)
- Vitest unit tests pass
- Playwright e2e test for the "click unit -> calculate EMI -> submit lead"
  flow passes
- No console errors in browser dev tools on load
