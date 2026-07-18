# FEATURES_ROADMAP.md

## Phase 1 — Core MVP ✅
- 3D building viewer with unit click interaction
- Live pricing/availability from Supabase
- EMI calculator overlay
- Lead capture form with dual WhatsApp delivery (buyer + agency)

## Phase 2 — Frontend UX Enhancements ✅
- Hover highlight + tooltip on units
- Floor filter/isolation slider
- Camera presets (front/top/reset)
- Search/filter panel (BHK, budget, floor)
- Status color coding on 3D meshes
- Persistent selected-unit sticky card
- LOD (low-poly first, high-detail swap) loading

## Phase 3 — Sales Intelligence ✅
- Comparison mode for shortlisted units
- AI chat concierge (Vercel AI SDK Generative UI)
- Admin dashboard with real-time lead feed
- CRM webhook routing (HubSpot/Zoho/Salesforce)

## Phase 4 — Immersive & Reach Expansion ✅
- 360-degree room walkthrough mode
- QR code deep-linking to specific units
- WebXR/VR headset support
- Digital twin construction progress sync

## Phase 5 — Premium Shell Rebuild (Current) ✅
- 3-layer glassmorphism SPA architecture
- Fixed vertical left menu rail (10 modules)
- State-based routing via Zustand (`activeModule`)
- Framer Motion 300ms fade transitions between modules
- Module overlay placeholders with exact CSS glass classes:
  - Home: Bottom-center time toggle dock
  - Master Plan: Bottom-center layer toggle dock
  - Towers: Left-aligned drill-down panel
  - Gallery: Full-screen blurred masonry grid
  - Apartment 360°: Bottom floating room nav bar
  - Amenities: Right-aligned video playlist panel
  - Location Map: Right-aligned filter panel
  - Const. Updates: Center "Coming Soon" card
  - EMI Calculator: Right-aligned slider panel
  - Enquiry: Right-aligned form panel

## Phase 6 — Module Interactivity (Next)
- Wire Towers module drill-down to floor plan hotspots
- Integrate EMI calculator with Supabase unit prices
- Connect Enquiry form to lead-router Edge Function
- Implement Location Map with real map provider
- Wire Amenities video full-screen playback
- Add Construction Updates photo carousel

## Out of Scope (Explicitly)
- Payment/booking processing (handled by client's separate CRM/finance team)
- Full property management (tenant, maintenance, lease tracking)
