# Eshaaan Immersive Real Estate Platform - Features Overview

This document outlines the core features, modules, and architecture of the Eshaaan Real Estate interactive web platform.

## 🏛️ Architecture & UI/UX Design
- **3-Layer Glassmorphism SPA**: 
  - **Layer 0 (`z-0`)**: Dynamic, immersive backgrounds (aerial renders, videos, maps).
  - **Layer 1 (`z-50`)**: Fixed vertical left menu rail for global navigation.
  - **Layer 2 (`z-40`)**: Module-specific glassmorphism overlay panels.
- **Luxury Aesthetic**: Dark Navy (`#0A1128`) and Gold (`#D4AF37`) visual theme.
- **Typography**: Premium typography utilizing *Plus Jakarta Sans* and *Cormorant Garamond*.
- **State Management**: Zustand-powered global state (`unitStore.ts`) enabling fast, seamless transitions between modules without page reloads.

## 🏙️ The 5-Stage Tower Explorer (Towers Module)
A comprehensive, highly interactive property selection tool that allows users to drill down from a bird's-eye view to individual rooms.

1. **Stage 1 - Master Overview**: Interactive aerial master plan with pulsing hotspots over available towers.
2. **Stage 2 - Tower Elevation**: Side-profile elevation of the selected tower. Hovering highlights individual floors.
3. **Stage 3 - 2D Floor Plate**: Top-down floor map showing unit positions. Includes dynamic floor selection, and interactive unit pins.
4. **Stage 4 - Unit Details Panel**: Detailed data panel for a specific unit (e.g., A202). 
   - Displays Carpet Area, Balcony, Terrace, BUA, and CAM Area.
   - Shows Unit Attributes (Pond View, River View, etc.).
   - Includes a mini key-plan locator.
5. **Stage 5 - Immersive Lightbox**: Full-screen exploration mode featuring:
   - **3D Layout View**: Top-down 3D rendered layout of the unit.
   - **360° Virtual Tour**: Interactive room-by-room panoramic walkthrough using React Three Fiber (R3F).

## 🧩 Core Modules
- **Home**: Landing experience with dynamic background and quick access to modules.
- **Amenities**: Interactive showcase of project amenities (Clubhouse, Pool, etc.) with glassmorphic cards.
- **Location**: Map integration showcasing neighborhood context, landmarks, and connectivity.
- **Gallery**: Media grid for high-resolution renders and construction updates.
- **Apartment 360 / Walkthroughs**: Standalone panoramic virtual tours of various apartment configurations and project grounds.
- **EMI Calculator**: 
  - Real-time mortgage calculator allowing users to estimate monthly payments.
  - Deeply integrated with the lead generation flow (submits data to Supabase).

## ⚙️ Backend & Lead Routing Integration
- **Database**: Supabase integration via Drizzle ORM.
- **Lead Generation**: When a user calculates their EMI and submits an inquiry, their details (including WhatsApp number) are captured.
- **Instant WhatsApp Alerts**: Automatically triggers internal WhatsApp notifications to the client's sales team via Next.js Route Handlers / Edge Functions (Lead Router).
- **Brochure Delivery**: Generates and sends project PDFs to the buyer's submitted WhatsApp number.

## 🛠️ Technology Stack
- **Framework**: Next.js 15 (App Router) + React
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D / Interactive**: React Three Fiber (R3F), Drei
- **State Management**: Zustand
- **Database / ORM**: Supabase, Drizzle
- **Animations**: Framer Motion
