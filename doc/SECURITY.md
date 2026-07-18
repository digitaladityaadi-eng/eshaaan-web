# SECURITY.md

## 1. Secret Management
- All API keys (Supabase service role, WhatsApp access token) live only in
  server-side environment variables (Vercel dashboard / Supabase secrets)
- Never commit .env files; .env.example only, with placeholder values
- Client-side code only ever uses NEXT_PUBLIC_SUPABASE_ANON_KEY

## 2. Row Level Security (RLS) Policies
| Table | Public Read | Public Write | Notes |
|---|---|---|---|
| properties | Yes (name, model_url) | No | Admin-only write via service role |
| units | Yes (price, status, bhk_type) | No | Admin-only write |
| leads | No | Insert-only | No read access from client at all |
| clients | No | No | Internal use only, service role access |

## 3. WhatsApp API Security
- All WhatsApp API calls happen inside Edge Functions, never client-side
- Webhook signature verification required on every incoming Meta callback
- Rate-limit lead-router endpoint to prevent spam submissions (e.g., 5
  requests per phone number per hour)

## 4. Data Privacy
- Phone numbers stored in leads table are never exposed via any public API
- Admin dashboard access requires authenticated session (Supabase Auth)
- Consider data retention policy: auto-archive leads older than 12 months
