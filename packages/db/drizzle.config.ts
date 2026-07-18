import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

// Load environment variables from packages/db/.env
dotenv.config({ path: '.env' });

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO SET DATABASE_URL
// ─────────────────────────────────────────────────────────────────────────────
// 1. Open your Supabase project dashboard → https://supabase.com/dashboard
// 2. Go to: Project Settings → Database
// 3. Under "Connection string" select "URI" mode
// 4. Copy the URI — it looks like:
//    postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
// 5. Paste it as DATABASE_URL in packages/db/.env
// ─────────────────────────────────────────────────────────────────────────────

if (!process.env.DATABASE_URL) {
  throw new Error(
    'DATABASE_URL is not set. Add it to packages/db/.env — see drizzle.config.ts for instructions.'
  );
}

export default defineConfig({
  schema: './src/schema.ts',
  out: '../../supabase/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
  verbose: true,
  strict: true,
});
