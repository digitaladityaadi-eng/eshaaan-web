# Step-by-Step Setup Guide

## Step 1 — Accounts & Tools
- Create accounts: GitHub, Vercel, Supabase, Meta Business (WhatsApp), BSP (AiSensy/Interakt)
- Install: Node.js 20+, pnpm, Antigravity (or Codex CLI), Unity (for asset export only)

## Step 2 — Repository Setup
1. `pnpm create turbo@latest real-estate-3d`
2. Choose Next.js template for apps/web
3. `cd real-estate-3d && git init && git remote add origin <your-repo-url>`
4. Push initial commit

## Step 3 — Supabase Project
1. Create project at supabase.com
2. Enable pgvector extension: Database -> Extensions -> vector
3. Run migrations: `npx supabase db push`
4. Copy project URL and anon/service keys into .env.local

## Step 4 — 3D Asset Export
1. In Unity, install glTFast or UnityGLTF package
2. Bake lighting into textures (Window -> Rendering -> Lighting -> Generate Lighting)
3. Export scene as .glb
4. Upload .glb to Cloudflare R2 or Vercel Blob storage
5. Run `npx gltfjsx model.glb -o components/Model.tsx` to generate typed component

## Step 5 — Antigravity / MCP Configuration
1. Open Antigravity, go to Settings -> MCP Servers
2. Add supabase-mcp with your project's connection string (read-only role recommended)
3. Add github-mcp with a scoped personal access token
4. Point Antigravity's project root to your repo and load AGENTS.md as context

## Step 6 — Build Core Features
1. Build 3D viewer page with Canvas + Model component
2. Wire Zustand store for selectedUnit state
3. Build EMI calculator overlay component
4. Build lead capture form component

## Step 7 — WhatsApp Integration
1. Register WhatsApp Business number with Meta or BSP
2. Get pre-approved template for "project_pdf_delivery" and "new_lead_alert"
3. Write Supabase Edge Function `lead-router` to send both messages
4. Deploy: `supabase functions deploy lead-router`

## Step 8 — Testing
1. Write Playwright test for full user journey
2. Test WhatsApp delivery in Meta's test number sandbox before going live
3. Verify RLS policies block unauthorized reads on leads table

## Step 9 — Deployment
1. Connect GitHub repo to Vercel
2. Set all environment variables in Vercel dashboard
3. Push to main -> production deploy
4. Set up Cloudflare in front of the Vercel domain for CDN/security

## Step 10 — Post-Launch
1. Monitor Supabase logs for Edge Function errors
2. Track UTM-tagged leads in a simple dashboard view
3. Iterate on CrewAI/LangGraph agents for automated inventory sync
