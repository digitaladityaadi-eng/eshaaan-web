# Interactive 3D Real Estate Sales Platform

A web-native, interactive 3D property viewer with live inventory, EMI calculator, and automated WhatsApp lead delivery — built to replace a Unity-based sales tool with a fast, mobile-friendly web app.

## Tech Stack
- Frontend: Next.js 15 (App Router), React 19, React Three Fiber, Tailwind CSS 4, Zustand
- Backend: Supabase (PostgreSQL, pgvector, Edge Functions, Auth)
- ORM: Drizzle
- Hosting: Vercel + Cloudflare (CDN/security)
- Messaging: Meta WhatsApp Business Cloud API (via BSP)
- AI Agents: CrewAI / LangGraph, Vercel AI SDK (Generative UI)
- AI Coding Environment: Google Antigravity (or Codex CLI) with MCP servers

## Project Structure
```
/apps
  /web          -> public 3D viewer (buyer-facing)
  /admin        -> internal dashboard (inventory + leads)
/packages
  /ui           -> shared Tailwind components
  /db           -> Drizzle schema + Supabase client
  /config       -> shared eslint/tsconfig
/supabase
  /functions    -> Edge Functions (whatsapp-webhook, lead-router)
  /migrations   -> SQL schema migrations
```

## Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
AGENCY_ALERT_NUMBER=
```

## Local Development
1. `npm install`
2. `npx supabase start`
3. `npx drizzle-kit push`
4. `npm run dev`

## Deployment
- Push to `main` triggers Vercel production deploy
- Push to any branch triggers Vercel preview deploy
- Supabase Edge Functions deploy via `supabase functions deploy`
