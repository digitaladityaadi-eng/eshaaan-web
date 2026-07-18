/**
 * seed.ts — Seed the Supabase database from towers_data.json
 *
 * Uses the Supabase JS client over HTTPS (port 443) — works even when
 * direct PostgreSQL TCP ports (5432/6543) are blocked by the network.
 *
 * Run: npm run seed
 *
 * Requires in packages/db/.env:
 *   NEXT_PUBLIC_SUPABASE_URL=https://rtbvefokmyqkwtcqxvcr.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY=<service_role key from Supabase Dashboard → Project Settings → API>
 */

import * as dotenv from 'dotenv';
dotenv.config({ path: new URL('../.env', import.meta.url).pathname });

import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

// ─── Types matching towers_data.json structure ────────────────────────────────

interface RawUnit {
  flatNo: string;
  floor: number;
  unitType: string;
  carpetArea: number;
  balconyArea: number;
  bua: number;
  terraceArea: number;
  camArea: number;
  facingPond: 'Yes' | 'No';
  facingRiver: 'Yes' | 'No';
  facingAngularRiver: 'Yes' | 'No';
  facingSouth: 'Yes' | 'No';
  price: string;
  description: string;
}

interface RawFloor {
  floorNumber: number;
  units: RawUnit[];
}

interface RawTower {
  towerId: string;
  towerName: string;
  floors: RawFloor[];
}

interface TowersData {
  towers: RawTower[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parsePrice(raw: string): number {
  return parseFloat(raw.replace(/^Rs\s+/, '').replace(/,/g, ''));
}

function parseBool(raw: 'Yes' | 'No'): boolean {
  return raw === 'Yes';
}

// ─── Main ─────────────────────────────────────────────────────────────────────

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(`
❌ Missing environment variables in packages/db/.env:

  NEXT_PUBLIC_SUPABASE_URL=https://rtbvefokmyqkwtcqxvcr.supabase.co

  SUPABASE_SERVICE_ROLE_KEY=<service_role key>
  → Find at: Supabase Dashboard → Project Settings → API → service_role (secret)
`);
  process.exit(1);
}

// Service role client — bypasses RLS for seeding
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

// Load raw data
const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = resolve(__dirname, '../../../Assets/towers_data.json');
console.log(`📂 Reading: ${dataPath}`);
const rawData: TowersData = JSON.parse(readFileSync(dataPath, 'utf-8'));
console.log(`🏗️  Towers found: ${rawData.towers.map(t => t.towerId).join(', ')}\n`);

// ── 1. Insert client ──────────────────────────────────────────────────────────
console.log('[1/3] Inserting client row...');
const { data: clientRow, error: clientErr } = await supabase
  .from('clients')
  .insert({
    name: 'Eshaaan Properties',
    whatsapp_alert_number: process.env.AGENCY_ALERT_NUMBER ?? '',
    pdf_url: '',
  })
  .select('id, name')
  .single();

if (clientErr) {
  console.error('❌ Client insert failed:', clientErr.message);
  process.exit(1);
}
console.log(`   ✅ Client: "${clientRow.name}" (${clientRow.id})`);

// ── 2 & 3. Insert properties + units per tower ────────────────────────────────
console.log('\n[2/3] Inserting properties and units...');
let totalUnits = 0;

for (const tower of rawData.towers) {
  // Insert property
  const { data: propRow, error: propErr } = await supabase
    .from('properties')
    .insert({
      client_id: clientRow.id,
      name: tower.towerName,
      tower_id: tower.towerId,
      model_url: '',
    })
    .select('id, name')
    .single();

  if (propErr) {
    console.error(`❌ Property insert failed for ${tower.towerName}:`, propErr.message);
    process.exit(1);
  }
  console.log(`   📦 ${propRow.name} (${propRow.id})`);

  // Build all unit rows for this tower
  const unitRows = tower.floors.flatMap(floor =>
    floor.units.map(unit => ({
      property_id: propRow.id,
      unit_code: unit.flatNo,
      mesh_id: unit.flatNo,
      bhk_type: unit.unitType,
      tower_id: tower.towerId,
      floor: unit.floor,
      carpet_area_sqft: unit.carpetArea,
      balcony_area_sqft: unit.balconyArea,
      bua_sqft: unit.bua,
      terrace_area_sqft: unit.terraceArea,
      cam_area_sqft: unit.camArea,
      price: parsePrice(unit.price),
      facing_pond: parseBool(unit.facingPond),
      facing_river: parseBool(unit.facingRiver),
      facing_angular_river: parseBool(unit.facingAngularRiver),
      facing_south: parseBool(unit.facingSouth),
      status: 'available',
      description: unit.description,
    }))
  );

  // Batch insert in chunks of 100
  const CHUNK = 100;
  for (let i = 0; i < unitRows.length; i += CHUNK) {
    const { error: unitErr } = await supabase
      .from('units')
      .insert(unitRows.slice(i, i + CHUNK));

    if (unitErr) {
      console.error(`❌ Units insert failed for ${tower.towerName}:`, unitErr.message);
      process.exit(1);
    }
  }

  totalUnits += unitRows.length;
  console.log(`       └─ ${unitRows.length} units seeded ✅`);
}

// ── Verify ────────────────────────────────────────────────────────────────────
console.log('\n[3/3] Verifying row counts...');
const [
  { count: cCount },
  { count: pCount },
  { count: uCount },
] = await Promise.all([
  supabase.from('clients').select('*', { count: 'exact', head: true }),
  supabase.from('properties').select('*', { count: 'exact', head: true }),
  supabase.from('units').select('*', { count: 'exact', head: true }),
]);

console.log(`
┌──────────────────────────────┐
│  ✅  Seed Complete           │
├──────────────────────────────┤
│  clients    : ${String(cCount).padEnd(15)}│
│  properties : ${String(pCount).padEnd(15)}│
│  units      : ${String(uCount).padEnd(15)}│
└──────────────────────────────┘
`);
