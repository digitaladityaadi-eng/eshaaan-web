/**
 * client.ts — Drizzle database client
 *
 * Per AGENTS.md rule 3: all DB access in the platform must go through this module.
 *
 * Uses the `postgres` driver (not @supabase/supabase-js) so that Drizzle ORM
 * can use typed queries, transactions, and prepared statements.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO ADD YOUR SUPABASE KEYS
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Open https://supabase.com/dashboard → select your project
 * 2. Go to: Project Settings → Database
 * 3. Scroll to "Connection string" → choose "URI" mode
 * 4. Copy the connection string:
 *      postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
 * 5. Add to packages/db/.env:
 *      DATABASE_URL="postgresql://postgres:..."
 *
 * For apps/web (frontend Supabase client), also add to apps/web/.env.local:
 *      NEXT_PUBLIC_SUPABASE_URL="https://[PROJECT-REF].supabase.co"
 *      NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGci..."  (anon / public key)
 *      SUPABASE_SERVICE_ROLE_KEY="eyJhbGci..."       (service role — server only!)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as dotenv from 'dotenv';
dotenv.config({ path: new URL('../.env', import.meta.url).pathname });

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.js';

if (!process.env.DATABASE_URL) {
  throw new Error(
    '[packages/db/src/client.ts] DATABASE_URL is not set.\n' +
    'Add it to packages/db/.env — see client.ts for instructions.'
  );
}

// Connection pool — max 10 connections.
// For Edge Functions use a single connection (max: 1).
const queryClient = postgres(process.env.DATABASE_URL, { max: 10 });

export const db = drizzle(queryClient, { schema });

export type DB = typeof db;
