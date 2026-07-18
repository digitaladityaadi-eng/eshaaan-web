/**
 * schema.ts — Drizzle ORM schema for the Eshaaan Real Estate Platform
 *
 * Tables:
 *   clients         → Agency/client owning a property portfolio
 *   properties      → One per tower (e.g. Tower A, Tower B)
 *   units           → Individual flats — extended with all towers_data.json fields
 *   leads           → Buyer enquiries captured via the 3D viewer
 *   unit_embeddings → pgvector embeddings for AI semantic search (Phase 5)
 *
 * Per AGENTS.md rule 3: all DB access goes through this Drizzle client.
 * Per AGENTS.md rule 5: schema changes require a migration file in supabase/migrations/.
 */

import {
  pgTable,
  uuid,
  text,
  numeric,
  boolean,
  integer,
  timestamp,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// ─────────────────────────────────────────────────────────────────────────────
// clients
// ─────────────────────────────────────────────────────────────────────────────
export const clients = pgTable('clients', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),

  /** Agency or developer name — e.g. "Eshaaan Properties" */
  name: text('name').notNull(),

  /**
   * WhatsApp number for the sales team — receives new_lead_alert messages.
   * Format: E.164, e.g. "+919876543210"
   *
   * HOW TO FIND: Get this from your WhatsApp Business account or BSP dashboard.
   * Store in: process.env.AGENCY_ALERT_NUMBER (never hardcode here).
   */
  whatsappAlertNumber: text('whatsapp_alert_number').notNull().default(''),

  /**
   * Public URL to the project PDF brochure — sent to buyers on lead submission.
   * Upload to Cloudflare R2 or Supabase Storage and paste the public URL here.
   */
  pdfUrl: text('pdf_url').notNull().default(''),

  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

// ─────────────────────────────────────────────────────────────────────────────
// properties
// One row per tower. towerId ("A", "B", …) is stored for lookup from the viewer.
// ─────────────────────────────────────────────────────────────────────────────
export const properties = pgTable('properties', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),

  clientId: uuid('client_id')
    .notNull()
    .references(() => clients.id, { onDelete: 'cascade' }),

  /** Human-readable name — e.g. "Tower A", "Tower B" */
  name: text('name').notNull(),

  /**
   * Short identifier matching towerId in towers_data.json — "A", "B", "C" etc.
   * Used by the viewer to resolve which property a clicked mesh belongs to.
   */
  towerId: text('tower_id').notNull(),

  /**
   * URL to the .glb 3D model for this tower.
   * Upload to Cloudflare R2 / Vercel Blob and paste the CDN URL here.
   * Example: "https://cdn.example.com/models/tower-a.glb"
   */
  modelUrl: text('model_url').notNull().default(''),

  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

// ─────────────────────────────────────────────────────────────────────────────
// units
// Extended beyond DESIGN.md baseline to capture all towers_data.json fields.
// ─────────────────────────────────────────────────────────────────────────────
export const units = pgTable('units', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),

  propertyId: uuid('property_id')
    .notNull()
    .references(() => properties.id, { onDelete: 'cascade' }),

  // ── Core identifiers ───────────────────────────────────────────────────────

  /**
   * Flat number as it appears in towers_data.json — e.g. "A202", "B305".
   * This is also the mesh name in the .glb model (confirmed: flatNo = mesh_id).
   */
  unitCode: text('unit_code').notNull(),

  /**
   * Maps to the mesh name in the .glb file loaded by React Three Fiber.
   * Convention: identical to unitCode — "A202" in JSON = "A202" mesh in GLB.
   */
  meshId: text('mesh_id').notNull(),

  // ── Classification ─────────────────────────────────────────────────────────

  /** BHK type — "2BHK" or "3BHK" (from unitType in JSON) */
  bhkType: text('bhk_type').notNull(),

  /** Tower identifier — "A", "B", "C" … Denormalized for fast viewer queries. */
  towerId: text('tower_id').notNull(),

  /** Floor number — integer, e.g. 2, 3, … 11 */
  floor: integer('floor').notNull(),

  // ── Area measurements (sq ft) ──────────────────────────────────────────────

  /** Carpet area in sq ft */
  carpetAreaSqft: numeric('carpet_area_sqft', { precision: 10, scale: 2 }).notNull(),

  /** Balcony area in sq ft */
  balconyAreaSqft: numeric('balcony_area_sqft', { precision: 10, scale: 2 }).notNull(),

  /** Built-up area (BUA) in sq ft */
  buaSqft: numeric('bua_sqft', { precision: 10, scale: 2 }).notNull(),

  /** Terrace area in sq ft — 0 if no terrace */
  terraceAreaSqft: numeric('terrace_area_sqft', { precision: 10, scale: 2 }).notNull().default('0'),

  /** Common Area Maintenance (CAM) area in sq ft */
  camAreaSqft: numeric('cam_area_sqft', { precision: 10, scale: 2 }).notNull(),

  // ── Pricing ────────────────────────────────────────────────────────────────

  /**
   * Base price in INR (parsed from "Rs 7,500,357.32" → 7500357.32).
   * Stored as numeric for precision — no floating-point rounding errors.
   */
  price: numeric('price', { precision: 14, scale: 2 }).notNull(),

  // ── Facing / orientation flags ─────────────────────────────────────────────

  /** Unit faces the pond */
  facingPond: boolean('facing_pond').notNull().default(false),

  /** Unit faces the river directly */
  facingRiver: boolean('facing_river').notNull().default(false),

  /** Unit faces the river at an angle */
  facingAngularRiver: boolean('facing_angular_river').notNull().default(false),

  /** Unit faces south */
  facingSouth: boolean('facing_south').notNull().default(false),

  // ── Inventory status ───────────────────────────────────────────────────────

  /**
   * Availability status — drives 3D mesh colour and UI badge.
   * Values: 'available' | 'sold' | 'fast_selling'
   * Seeded as 'available' for all units; update via Supabase dashboard or admin app.
   */
  status: text('status').notNull().default('available'),

  // ── Metadata ───────────────────────────────────────────────────────────────

  /** Auto-generated description from JSON — e.g. "3BHK flat A202 on floor 2." */
  description: text('description').notNull().default(''),

  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .default(sql`now()`),

  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

// ─────────────────────────────────────────────────────────────────────────────
// leads
// Write-only from client side; read only via server-side / Edge Functions.
// Per AGENTS.md rule 6: all writes happen server-side only.
// ─────────────────────────────────────────────────────────────────────────────
export const leads = pgTable('leads', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),

  unitId: uuid('unit_id')
    .notNull()
    .references(() => units.id, { onDelete: 'restrict' }),

  /**
   * Buyer's WhatsApp number in E.164 format — e.g. "+919876543210".
   * RLS: public INSERT allowed, SELECT blocked (server/service_role only).
   */
  phoneNumber: text('phone_number').notNull(),

  /** UTM campaign source tag — e.g. "instagram_reel_july" */
  utmSource: text('utm_source').notNull().default(''),

  /** EMI amount (INR/month) as calculated at form submission */
  emiBudget: numeric('emi_budget', { precision: 12, scale: 2 }),

  /** Set to true once the Edge Function has sent the agency WhatsApp alert */
  agencyNotified: boolean('agency_notified').notNull().default(false),

  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

// ─────────────────────────────────────────────────────────────────────────────
// unit_embeddings  (Phase 5 — AI semantic search)
// Requires pgvector extension: Dashboard → Database → Extensions → vector
// Migration for this table is intentionally deferred until pgvector is confirmed enabled.
// ─────────────────────────────────────────────────────────────────────────────
// NOTE: pgvector's `vector` column type requires the pgvector drizzle extension.
// Uncomment and install `drizzle-orm/pg-core` vector support when ready.
//
// export const unitEmbeddings = pgTable('unit_embeddings', {
//   unitId: uuid('unit_id')
//     .primaryKey()
//     .references(() => units.id, { onDelete: 'cascade' }),
//   embedding: vector('embedding', { dimensions: 1536 }).notNull(),
// });

// ─────────────────────────────────────────────────────────────────────────────
// Type exports — used by apps/web Route Handlers and Edge Functions
// ─────────────────────────────────────────────────────────────────────────────
export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;

export type Property = typeof properties.$inferSelect;
export type NewProperty = typeof properties.$inferInsert;

export type Unit = typeof units.$inferSelect;
export type NewUnit = typeof units.$inferInsert;

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
