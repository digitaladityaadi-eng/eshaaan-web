/**
 * run-migration.ts
 * Executes the Drizzle-generated migration against Supabase
 * using the Supabase Management API over HTTPS (port 443).
 *
 * This bypasses the TCP postgres connection (port 5432/6543)
 * which may be blocked by some networks.
 *
 * Run: npx tsx src/run-migration.ts
 *
 * Requires:
 *   SUPABASE_PROJECT_REF   — the project ref (e.g. rtbvefokmyqkwtcqxvcr)
 *   SUPABASE_ACCESS_TOKEN  — personal access token from supabase.com/dashboard/account/tokens
 */
import * as dotenv from 'dotenv';
dotenv.config({ path: new URL('../.env', import.meta.url).pathname });

import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const PROJECT_REF = process.env.SUPABASE_PROJECT_REF;
const ACCESS_TOKEN = process.env.SUPABASE_ACCESS_TOKEN;

if (!PROJECT_REF || !ACCESS_TOKEN) {
  console.error(`
❌ Missing environment variables in packages/db/.env:

  SUPABASE_PROJECT_REF=rtbvefokmyqkwtcqxvcr

  SUPABASE_ACCESS_TOKEN=<your personal access token>
  → Get it at: https://supabase.com/dashboard/account/tokens
  → Click "Generate new token" → copy the token

`);
  process.exit(1);
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const sqlPath = resolve(__dirname, '../../../supabase/migrations/0000_exotic_mach_iv.sql');
const rawSql = readFileSync(sqlPath, 'utf-8');

// Combine all statements (the management API accepts multi-statement SQL)
const sql = rawSql.replace(/--> statement-breakpoint/g, '');

console.log(`🚀 Running migration via Supabase Management API...\n`);

const res = await fetch(
  `https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ACCESS_TOKEN}`,
    },
    body: JSON.stringify({ query: sql }),
  }
);

if (!res.ok) {
  const err = await res.text();
  console.error(`❌ Migration failed (HTTP ${res.status}):\n${err}`);
  process.exit(1);
}

const result = await res.json();
console.log('✅ Migration applied successfully!');
console.log('   Tables created: clients, properties, units, leads\n');
console.log('Response:', JSON.stringify(result, null, 2));
