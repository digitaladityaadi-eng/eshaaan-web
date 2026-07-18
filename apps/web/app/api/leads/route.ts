/**
 * Route Handler: POST /api/leads
 * Captures lead enquiries from the 3D viewer overlay.
 * Per AGENTS.md rule 6: WhatsApp API calls happen server-side only.
 */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export interface LeadPayload {
  unit_id: string;
  phone_number: string;
  utm_source?: string;
  emi_budget?: number;
}

export async function POST(request: NextRequest) {
  let body: LeadPayload;

  try {
    body = await request.json() as LeadPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { unit_id, phone_number, utm_source, emi_budget } = body;

  // Validate E.164 phone number format
  const phoneRegex = /^\+[1-9]\d{7,14}$/;
  if (!phone_number || !phoneRegex.test(phone_number)) {
    return NextResponse.json(
      { error: 'Invalid phone number. Use E.164 format: +919876543210' },
      { status: 400 }
    );
  }

  if (!unit_id) {
    return NextResponse.json({ error: 'unit_id is required' }, { status: 400 });
  }

  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from('leads')
    .insert({
      unit_id,
      phone_number,
      utm_source: utm_source ?? '',
      emi_budget: emi_budget ?? null,
      agency_notified: false,
    })
    .select('id, agency_notified')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // TODO Phase 5: trigger Supabase Edge Function 'lead-router' for WhatsApp delivery
  // await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/lead-router`, { ... })

  return NextResponse.json({
    success: true,
    lead_id: data.id,
    agency_notified: data.agency_notified,
  });
}
