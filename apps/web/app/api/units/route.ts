/**
 * Route Handler: GET /api/units
 * Returns live unit data from Supabase.
 * Query params: property_id (required), bhk_type (optional), status (optional), mesh_id (optional)
 *
 * Per AGENTS.md rule 6: only public-safe fields returned — no lead data.
 * RLS on Supabase limits reads to non-sensitive unit fields.
 */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const propertyId = searchParams.get('property_id');
  const bhkType    = searchParams.get('bhk_type');
  const status     = searchParams.get('status');
  const meshId     = searchParams.get('mesh_id');

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  let query = supabase
    .from('units')
    .select(
      'id, unit_code, mesh_id, bhk_type, tower_id, floor, price, status, ' +
      'carpet_area_sqft, balcony_area_sqft, bua_sqft, terrace_area_sqft, cam_area_sqft, ' +
      'facing_pond, facing_river, facing_angular_river, facing_south, description'
    )
    .order('floor', { ascending: true })
    .order('unit_code', { ascending: true });

  if (propertyId) query = query.eq('property_id', propertyId);
  if (bhkType)    query = query.eq('bhk_type', bhkType);
  if (status)     query = query.eq('status', status);
  if (meshId)     query = query.eq('mesh_id', meshId);

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, {
    headers: {
      // Cache for 30s on CDN, serve stale for up to 60s while revalidating
      'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  });
}
