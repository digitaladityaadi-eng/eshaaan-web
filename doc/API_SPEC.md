# API_SPEC.md — Endpoint & Function Contracts

## 1. Edge Function: lead-router
**Trigger:** POST from LeadForm.tsx on unit interest submission

**Request Body**
```json
{
  "unit_id": "uuid",
  "phone_number": "+91XXXXXXXXXX",
  "utm_source": "instagram_ad",
  "emi_budget": 45000
}
```

**Function Steps**
1. Validate phone_number format (E.164)
2. Insert row into `leads` table
3. Fetch client.whatsapp_alert_number and client.pdf_url via unit -> property -> client join
4. Call WhatsApp API (buyer): send `project_pdf_delivery` template with pdf_url
5. Call WhatsApp API (agency): send `new_lead_alert` template with lead details
6. Update `agency_notified = true` on success
7. Return response

**Response**
```json
{ "success": true, "lead_id": "uuid", "agency_notified": true }
```

## 2. Edge Function: whatsapp-webhook
**Trigger:** Meta webhook callback (delivery status, replies)
- Verifies Meta's signature header
- Logs delivery status against the lead record
- No response content required beyond 200 OK

## 3. Route Handler: /api/units
**Method:** GET
**Query params:** property_id, bhk_type (optional), status (optional)
**Returns:** Array of unit objects (id, unit_code, bhk_type, price, status, mesh_id)
Used by useUnitData.ts hook; public read, RLS-limited to non-sensitive fields.

## 4. Route Handler: /api/emi-calculate
**Method:** POST
**Body:** { principal, annual_rate, tenure_months }
**Returns:** { monthly_emi, total_interest, total_payment }
Pure calculation, no DB write; can also run entirely client-side if preferred.
