/**
 * middleware.ts — Next.js Edge Middleware
 *
 * Runs on every matched request to keep the Supabase session cookie fresh.
 * Per AGENTS.md rule 6: WhatsApp/Supabase auth calls stay server-side only.
 *
 * Matcher intentionally excludes:
 *   - _next/static  → static assets
 *   - _next/image   → image optimiser
 *   - favicon.ico   → browser favicon
 *   - public folder → any file with an extension
 */
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/middleware";

export async function proxy(request: NextRequest) {
  const { supabase, supabaseResponse } = createClient(request);

  // Refresh the session — MUST call getUser() to trigger cookie refresh
  // Do NOT remove this call, or sessions will expire silently.
  await supabase.auth.getUser();

  return supabaseResponse;
}

export default proxy;

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static  (Next.js static files)
     * - _next/image   (Next.js image optimisation)
     * - favicon.ico
     * - Files with extensions (e.g. .svg, .png, .glb, .jpg)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|glb|gltf|ico)$).*)",
  ],
};
