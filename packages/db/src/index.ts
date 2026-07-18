/**
 * index.ts — Public API for @eshaaan/db
 * Re-exports the Drizzle client, schema tables, and inferred types.
 * Import from here in Route Handlers and Edge Functions.
 *
 * @example
 *   import { db, units, leads } from '@eshaaan/db';
 */
export { db } from './client.js';
export { clients, properties, units, leads } from './schema.js';
export type {
  Client, NewClient,
  Property, NewProperty,
  Unit, NewUnit,
  Lead, NewLead,
} from './schema.js';
