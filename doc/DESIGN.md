# Design & Architecture Document

## 1. Objective
Replace a Unity-based real estate sales viewer with a browser-native, full-screen
interactive application that supports unit selection, EMI calculation, live
inventory status, 360° panoramic walkthroughs, and automated WhatsApp PDF
delivery to both the buyer and the client's sales team.

The layout must feel like a **premium mobile/tablet app deployed on the web**
(`h-screen w-screen overflow-hidden`) — no scrolling, no traditional website
navigation.

## 2. Visual Design System (Dark Navy & Champagne Gold Glassmorphism)

- **Palette**: Dark Navy base (`#0A1128`), Deep Blue mid (`#132247`),
  Champagne Gold accent (`#D4AF37`), Pure White text (`#F8FAFC`)
- **Typography**: Plus Jakarta Sans (clean geometric sans-serif) and
  Cormorant Garamond (luxury accent serif).
  Uppercase headers use `tracking-[0.15em]`.
- **UI Style**: Premium frosted dark glassmorphism panels
  (`bg-[#0A1128]/80 backdrop-blur-2xl border border-[#D4AF37]/30 shadow-2xl`).
  **No solid grey or white boxes allowed.**
- **Motion**: Smooth 300ms fade transitions between modules via Framer Motion
  `<AnimatePresence>`, CSS crossfade for background images, subtle hover
  micro-animations on interactive elements.
- **Icons**: `lucide-react` for all navigation and UI icons. No emoji.

> Full token reference: see [`doc/THEME.md`](./THEME.md)

## 3. Full-Screen App-Shell Layout (3-Layer Architecture)

```
┌────┬─────────────────────────────────────────┐
│    │  [ESHAANA LOGO]                         │  z-[55] Branding badge
│    │                                         │
│ L  │                                         │
│ E  │    (Layer 0: Dynamic Background)        │  z-0  Canvas renders/videos
│ F  │                                         │
│ T  │  ┌──────────────┐   ┌─────────────────┐│
│    │  │ Left Panel   │   │  Right Panel    ││  z-40 Dynamic glass panels
│ M  │  │ (Towers)     │   │  (EMI/Enquiry)  ││
│ E  │  └──────────────┘   └─────────────────┘│
│ N  │                                         │
│ U  │        ╭──────────────────────╮         │
│    │        │  Bottom Dock (Home)  │         │  z-40 Glass dock
│    │        ╰──────────────────────╯         │
│    │                                         │
└────┴─────────────────────────────────────────┘
 z-50
```

### Strict Z-Index Layer System

| Layer | Z-Index | Element | CSS Classes |
|---|---|---|---|
| Layer 0 | `z-0` | Dynamic Background | `fixed inset-0 z-0 w-full h-full object-cover` |
| Layer 1 | `z-50` | Left Menu Rail | `fixed top-0 left-0 h-full w-24 z-50 bg-[#0A1128]/90 backdrop-blur-3xl border-r border-[#D4AF37]/20` |
| Layer 2 | `z-40` | Dynamic Panels | `z-40 bg-[#0A1128]/80 backdrop-blur-2xl border border-[#D4AF37]/30 shadow-2xl text-white` |
| Branding | `z-[55]` | Eshaana Logo Badge | Top-left floating badge |
| Accent | `z-[60]` | Top Gold Line | Decorative gradient border |

### 10-Module State Router

| Module | Component | Panel Type | Position |
|---|---|---|---|
| Home | `HomeModule` | Bottom-center dock | Time toggle: Morning / Afternoon / Evening |
| Master Plan | `MasterPlanModule` | Bottom-center dock | Layer toggle: Ground / Podium / Terrace |
| Towers | `TowersModule` | Left-aligned panel | Drill-down: Tower → Floor → Unit |
| Gallery | `GalleryModule` | Full-screen overlay | Filter pills: All / Exterior / Interior |
| Apartment 360 | `Apartment360Module` | Bottom floating bar | Room nav: Living / Kitchen / Beds |
| Amenities | `AmenitiesModule` | Right-aligned panel | Video playlist with full-screen playback |
| Location Map | `LocationMapModule` | Right-aligned panel | Category toggles: Schools / Hospitals / Metro |
| Const. Updates | `ConstUpdatesModule` | Center card | Static: "Coming Soon" |
| EMI Calculator | `EmiModule` | Right-aligned panel | Sliders: Amount / Rate / Tenure |
| Enquiry | `EnquiryModule` | Right-aligned panel | Contact form + document picker |

## 4. Component Architecture

```
src/components/
├── shell/                    ← App shell (3-layer manager)
│   ├── DashboardLayout.tsx   ← Master layout + AnimatePresence router
│   ├── LeftMenu.tsx          ← Layer 1 vertical nav rail (10 items)
│   └── index.ts
├── modules/                  ← Per-module UI overlays
│   ├── HomeModule.tsx
│   ├── MasterPlanModule.tsx
│   ├── TowersModule.tsx
│   ├── GalleryModule.tsx
│   ├── Apartment360Module.tsx
│   ├── AmenitiesModule.tsx
│   ├── LocationMapModule.tsx
│   ├── ConstUpdatesModule.tsx
│   ├── EmiModule.tsx
│   ├── EnquiryModule.tsx
│   └── index.ts
├── ui/                       ← Shared UI primitives
│   ├── DynamicBackground.tsx ← Module-aware background layer
│   ├── FilterPanel.tsx
│   ├── UnitCard.tsx
│   ├── LeadForm.tsx
│   └── ...
├── views/                    ← Legacy view components (preserved)
│   ├── TowerExplorer.tsx
│   ├── Walkthrough360.tsx
│   ├── LayoutViewer.tsx
│   └── ...
└── viewer/                   ← R3F 3D viewer components
    ├── ViewerCanvas.tsx
    └── ...
```

## 5. Asset Directory Map

| Path                    | Contents                                         |
| ----------------------- | ------------------------------------------------ |
| `/render/`              | `morning_render.png`, `afternoon_render.png`, `evening_render.png`, tower exploration renders |
| `/building/t1/`         | Tower 1 floor plans (`T1_N_floor.png`), unit details (`T1_NF_XX.png`), highlights (`T1_N_XX_HL.png`) |
| `/building/t2/`         | Tower 2 — same naming pattern                    |
| `/building/t3/`         | Tower 3 — same naming pattern                    |
| `/panorama/apartment/`  | Interior room 360° PNGs                          |
| `/panorama/ground/`     | Ground-level amenity 360° PNGs                   |
| `/panorama/podium/`     | Podium amenity 360° PNGs                         |
| `/panorama/terrace/`    | Terrace 360° PNGs                                |
| `/type of layout/`      | `TypeA.png`, `TypeB.png`, `TypeC.png`, `TypeD.png` |
| `/videos/`              | Amenity MP4 showcases                            |
| `/main/`                | Cinematic build videos (`ground_to_podium.mp4`, `podium_to_terrace.mp4`) |
| `/ExGallery/`           | Exterior gallery images (12 renders)             |
| `/Interior/`            | Interior gallery images (4 renders)              |
| `/sachiva-logo.png`     | Global brand logo                                |

## 6. Data & Render Flow
1. Browser loads the full-screen app shell with dynamic background images.
2. User navigates via the **left menu rail** (10 modules).
3. "Towers" module: user selects tower → floor → unit from floor plan.
4. Frontend fetches live unit data (price, status) from Supabase.
5. EMI calculator overlay renders using selectedUnit.price.
6. User submits phone number in lead form.
7. POST request → Supabase Edge Function `lead-router`.
8. Edge Function:
   a. Inserts row into `leads` table
   b. Sends WhatsApp PDF template to buyer's number
   c. Sends WhatsApp alert template to client's `AGENCY_ALERT_NUMBER`
   d. Updates `agency_notified` flag

## 7. Database Schema (Supabase / PostgreSQL)

### clients
| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| name | text | Agency/client name |
| whatsapp_alert_number | text | Sales team number |
| pdf_url | text | Project brochure link |

### properties
| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| client_id | uuid | FK → clients |
| name | text | Project name |
| model_url | text | .glb asset URL |

### units
| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| property_id | uuid | FK → properties |
| unit_code | text | e.g. "T2-1503" |
| bhk_type | text | "2BHK", "3BHK" |
| price | numeric | Base price INR |
| status | text | available / sold / fast_selling |
| mesh_id | text | Maps to GLB mesh name |

### leads
| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| unit_id | uuid | FK → units |
| phone_number | text | Buyer's WhatsApp number |
| utm_source | text | Campaign attribution |
| emi_budget | numeric | Calculated at submission |
| agency_notified | boolean | Internal alert status |
| created_at | timestamp | Default now() |

## 8. AI Agent Roles (CrewAI/LangGraph)
- Asset Agent: Watches for new .glb uploads, validates file size/optimization
- Database Agent: Monitors inventory sync, flags stale statuses
- Marketing Agent: Analyzes UTM performance, suggests ad budget shifts

## 9. Security Notes
- All WhatsApp/Supabase keys live server-side only (Edge Functions), never exposed to client bundle
- Row Level Security (RLS) enabled on all Supabase tables; public read limited to `properties` and `units` (status/price only)
- Lead phone numbers are write-only from client, never publicly readable
